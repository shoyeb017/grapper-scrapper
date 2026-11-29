import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chromium } from 'playwright';
const base=process.env.UI_BASE_URL || 'http://127.0.0.1:3100';
const out='artifacts/design-review';await fs.mkdir(out,{recursive:true});
const browser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage']});
const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});
const page=await context.newPage();
const errors=[],overflows=[],visited=[];let empty=false,fail=false,slow=false;
page.on('pageerror',error=>errors.push({page:page.url(),message:error.message}));
const businesses=Array.from({length:25},(_,i)=>({id:`biz-${i}`,name:i===0?'Northbridge International Business Services and Research Group - Dhaka Regional Office':`Business ${i+1}`,primaryCategory:'Business services',city:'Dhaka',country:'Bangladesh',formattedAddress:'123 Research Avenue, Dhaka, Bangladesh',website:'https://example.com',phones:['+8801700000000'],emails:['hello@example.com'],socialLinks:[{platform:'linkedin',url:'https://linkedin.com/company/example'}],sourceProvider:'google_places',providers:['google_places'],completenessScore:82,enrichmentStatus:'enriched',latitude:23.81+i*.001,longitude:90.41,mapsUrl:'https://maps.google.com',createdAt:'2026-10-01T10:00:00Z',updatedAt:'2026-10-01T10:00:00Z'}));
const jobs=[0,1,2].map(i=>({id:`job-${i}`,keyword:i===0?'Business services':'Restaurants',locationText:'Dhaka, Bangladesh',status:'completed',totalDiscovered:25,totalSaved:25,totalDuplicates:0,totalFailed:0,discoveryProvider:'google_places',primaryProvider:'google_places',providerAttempts:[],createdAt:'2026-10-01T10:00:00Z'}));
const health=Object.fromEntries(['google_places','browser_discovery','website_enrichment','supabase'].map(provider=>[provider,{provider,status:'healthy',message:'Connected'}]));
const requests=[];
await context.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(!url.href.startsWith(base) && !['data:','blob:'].includes(url.protocol))return route.abort();
 if(!url.pathname.startsWith('/api/'))return route.continue();
 const method=route.request().method();requests.push({path:url.pathname,method});
 if(slow)await new Promise(r=>setTimeout(r,800));
 if(fail && url.pathname==='/api/businesses')return route.fulfill({status:503,json:{error:'Storage unavailable. Check your connection.'}});
 let data={};
 if(url.pathname==='/api/businesses')data={businesses:empty?[]:businesses};
 else if(/^\/api\/businesses\/[^/]+\/contacts$/.test(url.pathname))data={contacts:[{id:'phone-1',type:'phone',value:'+8801700000000',isPrimary:true}]};
 else if(/^\/api\/businesses\/[^/]+$/.test(url.pathname))data={business:businesses[0]};
 else if(url.pathname==='/api/jobs')data={jobs:empty?[]:jobs,total:empty?0:jobs.length};
 else if(/^\/api\/jobs\/[^/]+$/.test(url.pathname))data={job:jobs[0],businesses:empty?[]:businesses};
 else if(url.pathname==='/api/health')data=health;
 else if(url.pathname==='/api/saved-searches')data={items:empty?[]:jobs.map((j,i)=>({id:`saved-${i}`,name:`Dhaka research ${i+1}`,keyword:'Business services',locationText:'Dhaka, Bangladesh',discoveryProvider:'google_places',requestedLimit:20}))};
 else if(url.pathname==='/api/settings/export-columns')data={columns:['Business Name','Website','Email','Phone']};
 else if(url.pathname==='/api/audit')data={logs:empty?[]:[{action:'SEARCH_COMPLETED',entity:'search',result:'25 businesses saved',at:'2026-10-01T10:00:00Z'}]};
 else if(url.pathname==='/api/admin/reset')data={areas:[{id:'businesses',label:'Businesses',rows:25,description:'Saved business records'},{id:'packs',label:'Lead packs',rows:3,description:'Search results'}]};
 else if(url.pathname==='/api/map-session')data={alive:false,resultCount:0,error:'Browser controls are unavailable in this isolated UI review.'};
 return route.fulfill({status:method==='GET'?200:403,json:data});
});
const routes=['/','/dashboard','/search','/saved-searches','/businesses','/businesses/biz-0','/jobs','/jobs/job-0','/exports','/settings','/providers','/logs','/map','/map-search'];
for(const theme of ['light','dark']){
 await context.addInitScript(theme=>{try{localStorage.setItem('grapper.theme',theme)}catch{}},theme);
 for(const width of [360,390,768,1024,1280,1536]){
  console.log(`Reviewing ${theme} / ${width}px`);
  await page.setViewportSize({width,height:900});
  for(const pathname of routes){
   await page.goto(base+pathname,{waitUntil:'domcontentloaded'});
   await page.locator('h1').first().waitFor({timeout:15000}).catch(()=>{});
   await page.waitForTimeout(180);
   const amount=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
   visited.push({theme,width,path:pathname});
   if(amount>2)overflows.push({theme,width,path:pathname,pixels:amount});
   if((width===1280 || width===390)&&['/','/dashboard','/businesses','/search','/settings','/saved-searches'].includes(pathname))await page.screenshot({path:`${out}/${theme}-${width}-${pathname==='/'?'landing':pathname.slice(1)}.png`,fullPage:true,animations:'disabled'});
  }
 }
}
// All requests are intercepted; no scraping, exports, or destructive actions run on real data.
await page.setViewportSize({width:1280,height:900});
await page.goto(base+'/businesses');
const deleteButton=page.getByRole('button',{name: /^Delete Northbridge/}).first();
if(await deleteButton.isEnabled()) {
 await deleteButton.click();
 await page.getByRole('button',{name: /^Confirm delete northbridge/}).first().waitFor();
} else {
 assert((await deleteButton.getAttribute('title')).includes('disabled in this demo'));
}
assert.equal(requests.filter(request=>request.method==='DELETE').length,0,'First delete click must only request confirmation');
await page.goto(base+'/settings');
await page.getByRole('tab',{name:'General',exact:true}).focus();await page.keyboard.press('ArrowRight');
await assert.equal(await page.getByRole('tab',{name:'Connections',exact:true}).getAttribute('aria-selected'),'true');
await page.screenshot({path:`${out}/settings-connections.png`,fullPage:true,animations:'disabled'});
await page.getByRole('tab',{name:'General',exact:true}).click();await page.getByRole('button',{name:'Dark',exact:true}).click();
await page.getByRole('button',{name:'Switch to light mode'}).waitFor();
await page.getByRole('button',{name:'Switch to light mode'}).click();await page.getByRole('button',{name:'Light',exact:true}).getAttribute('aria-pressed').then(v=>assert.equal(v,'true'));
await page.getByRole('button',{name:'System',exact:true}).first().click();
await page.emulateMedia({colorScheme:'dark'});await page.waitForFunction(()=>document.documentElement.classList.contains('dark'));
await page.emulateMedia({colorScheme:'light'});await page.waitForFunction(()=>!document.documentElement.classList.contains('dark'));
await page.goto(base+'/jobs');await page.getByRole('checkbox').first().waitFor();await page.getByRole('checkbox').first().check();
const exportTrigger=page.getByRole('button',{name:/^Export 1 pack$/}).first();await exportTrigger.click();
await page.getByRole('dialog',{name:'Export selected packs'}).waitFor();await page.screenshot({path:`${out}/export-dialog.png`,animations:'disabled'});await page.keyboard.press('Tab');
assert(await page.evaluate(()=>!!document.activeElement.closest('dialog')));await page.keyboard.press('Escape');await page.getByRole('dialog').waitFor({state:'hidden'});
assert((await page.evaluate(()=>document.activeElement.textContent)).includes('Export'));
await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Open navigation'}).click();await page.getByRole('dialog',{name:'Workspace navigation'}).waitFor();await page.keyboard.press('Escape');
assert.equal(await page.getByRole('button',{name:'Open navigation'}).evaluate(el=>el===document.activeElement),true);
fail=true;await page.goto(base+'/businesses');await page.getByRole('alert').filter({hasText:'Storage unavailable'}).waitFor();fail=false;
empty=true;await page.goto(base+'/businesses');await page.getByText('No leads found',{exact:true}).waitFor();empty=false;
slow=true;await page.goto(base+'/businesses');await page.getByRole('status',{name:'Loading results'}).waitFor();slow=false;
await fs.writeFile(`${out}/results.json`,JSON.stringify({visited:visited.length,errors,overflows,requests:requests.length,checks:['deletion confirmation or read-only restriction without mutation','settings keyboard tabs','system preference updates','theme synchronization','export dialog focus and Escape','mobile drawer focus restoration','read error notice','empty state','loading state']},null,2));
console.log(JSON.stringify({screens:visited.length,errors,overflows},null,2));
await browser.close();
assert.equal(errors.length,0,'Browser runtime errors');assert.equal(overflows.length,0,'Page-level horizontal overflow');
