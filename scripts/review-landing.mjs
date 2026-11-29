import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
const browser=await chromium.launch({headless:true});
const results=[],errors=[];await fs.mkdir('artifacts/design-review',{recursive:true});
for(const theme of ['light','dark']){
 const context=await browser.newContext({colorScheme:theme,reducedMotion:'reduce'});
 await context.addInitScript(theme=>{try{localStorage.setItem('grapper.theme',theme)}catch{}},theme);
 let api=0;
 await context.route('**/api/**',r=>{api++;const health=Object.fromEntries(['google_places','browser_discovery','website_enrichment','supabase'].map(provider=>[provider,{provider,status:'not_configured'}]));return r.fulfill({json:r.request().url().includes('/api/health')?health:{businesses:[],jobs:[],items:[],total:0}})});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 for(const width of [360,390,768,1024,1280,1536]){
  await page.setViewportSize({width,height:900});const initial=api;
  await page.goto('http://127.0.0.1:3100/',{waitUntil:'networkidle'});
  await page.getByRole('heading',{level:1}).waitFor();
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
  const sidebar=await page.getByRole('complementary',{name:'Workspace sidebar'}).count();
  results.push({theme,width,overflow,sidebar,apiRequests:api-initial});
  if(width===1280||width===390)await page.screenshot({path:`artifacts/design-review/landing-${theme}-${width}.png`,fullPage:true,animations:'disabled'});
 }
 await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:3100/');
 await page.getByRole('button',{name:'Open site navigation'}).click();await page.getByRole('dialog',{name:'Site navigation'}).waitFor();await page.keyboard.press('Escape');
 assert(await page.getByRole('button',{name:'Open site navigation'}).evaluate(e=>e===document.activeElement));
 await page.locator('main a[href="/dashboard"]').first().click();await page.getByRole('heading',{name:'Workspace overview'}).waitFor();
 await page.setViewportSize({width:1280,height:900});assert.equal(await page.getByRole('link',{name:'Overview',exact:true}).getAttribute('href'),'/dashboard');
 await page.goto('http://127.0.0.1:3100/');await page.getByText('What can I do in the hosted demo?',{exact:true}).click();assert(await page.locator('.landing-faq details').first().getAttribute('open')!==null);
 await page.setViewportSize({width:1280,height:900});
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('http://127.0.0.1:3100/');
 await page.waitForFunction(()=>document.querySelector('.landing')?.classList.contains('reveal-ready'));
 await page.locator('#features [data-reveal]').first().evaluate(element=>element.scrollIntoView({block:'center',behavior:'instant'}));
 await page.waitForFunction(()=>document.querySelector('#features [data-reveal]')?.classList.contains('is-visible'));
 assert((await page.locator('.preview-window').evaluate(element=>getComputedStyle(element).animationName)).includes('landing-float'));
 await page.emulateMedia({reducedMotion:'reduce'});
 assert(parseFloat(await page.locator('.preview-window').evaluate(element=>getComputedStyle(element).animationDuration))<.01);
 await context.close();
}
await browser.close();await fs.writeFile('artifacts/design-review/landing-results.json',JSON.stringify({results,errors},null,2));console.log(JSON.stringify({results,errors},null,2));
assert.equal(errors.length,0);assert(results.every(r=>r.overflow<=2&&r.sidebar===0&&r.apiRequests===0));
