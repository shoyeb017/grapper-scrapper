/** Render the approved Grapper vector master into the distributable brand kit. */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const source = await fs.readFile(path.join(root, 'lib/logo.ts'), 'utf8');
const constant = (name) => {
  const match = source.match(new RegExp(`export const ${name} = "([^"]+)";`));
  if (!match) throw new Error(`Missing vector constant: ${name}`);
  return match[1];
};
const outline = constant('LOGO_PATH');
const accent = constant('LOGO_ACCENT_PATH');
const transform = constant('LOGO_TRANSFORM');
const wordmark = constant('WORDMARK_PATH');
const wordTransform = constant('WORDMARK_TRANSFORM');
const [, , wordWidth, wordHeight] = constant('WORDMARK_VIEWBOX').split(' ').map(Number);
const colorSource = await fs.readFile(path.join(root, 'lib/brand.ts'), 'utf8');
const color = (name) => colorSource.match(new RegExp(`${name}: "(#[a-f0-9]+)"`))[1];
const green = color('green'), forest = color('forest'), ink = color('ink'), accentColor = color('accent');
const out = path.join(root, 'public/brand');
await fs.mkdir(out, { recursive: true });
const svg = (width, height, content) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none"><title>Grapper</title>${content}</svg>`;
const symbol = (variant) => `<g transform="${transform}"><path d="${outline}" fill="${variant === 'white' ? '#ffffff' : variant === 'black' ? '#000000' : green}"/>${variant === 'green' ? `<path d="${accent}" fill="${accentColor}"/>` : ''}</g>`;
const word = (fill) => `<g transform="${wordTransform}"><path d="${wordmark}" fill="${fill}"/></g>`;
const assets = [];
async function asset(name, contents, pngWidth) {
  await fs.writeFile(path.join(out, `${name}.svg`), contents);
  await sharp(Buffer.from(contents)).resize({ width: pngWidth }).png().toFile(path.join(out, `${name}.png`));
  assets.push(`${name}.svg`, `${name}.png`);
}
for (const variant of ['green', 'flat', 'black', 'white']) {
  await asset(`grapper-symbol-${variant}`, svg(400,400,symbol(variant)), 1024);
  const scale = 920 / wordWidth;
  const y = (400 - wordHeight * scale) / 2;
  await asset(`grapper-logo-${variant}`, svg(1400,400,`${symbol(variant)}<g transform="translate(460 ${y}) scale(${scale})">${word(variant === 'white' ? '#ffffff' : variant === 'black' ? '#000000' : ink)}</g>`), 2800);
}
for (const variant of ['green', 'black', 'white']) {
  await asset(`grapper-wordmark-${variant}`, svg(wordWidth,wordHeight,word(variant === 'green' ? green : variant === 'white' ? '#ffffff' : '#000000')), 1600);
}
const master = svg(400,400,symbol('green'));
await fs.writeFile(path.join(root,'public/grapper-mark.svg'),master);
const adaptive = svg(400,400,`<style>@media(prefers-color-scheme:dark){.g{fill:#ffffff}}</style><g transform="${transform}"><path class="g" d="${outline}" fill="${green}"/></g>`);
await fs.writeFile(path.join(root,'app/icon.svg'),adaptive);
for (const size of [16,32,48]) {
  const icon = svg(400,400,`<rect width="400" height="400" rx="80" fill="white"/>${symbol('flat')}`);
  await sharp(Buffer.from(icon)).resize(size,size).png().toFile(path.join(out,`favicon-${size}.png`));
  assets.push(`favicon-${size}.png`);
}
for (const size of [192,512]) {
  const icon = svg(400,400,`<rect width="400" height="400" rx="76" fill="${forest}"/><g transform="translate(52 52) scale(.74)">${symbol('white')}</g>`);
  const maskable = svg(400,400,`<rect width="400" height="400" fill="${forest}"/><g transform="translate(68 68) scale(.66)">${symbol('white')}</g>`);
  await sharp(Buffer.from(icon)).resize(size,size).png().toFile(path.join(out,`icon-${size}.png`));
  await sharp(Buffer.from(maskable)).resize(size,size).png().toFile(path.join(out,`maskable-${size}.png`));
  assets.push(`icon-${size}.png`,`maskable-${size}.png`);
}
const apple = svg(400,400,`<rect width="400" height="400" fill="${forest}"/><g transform="translate(60 60) scale(.7)">${symbol('white')}</g>`);
await sharp(Buffer.from(apple)).resize(180,180).png().toFile(path.join(out,'apple-touch-icon.png'));
assets.push('apple-touch-icon.png');
// ICO directory with separate 16, 32, and 48 pixel PNG frames.
const sizes=[16,32,48], frames=await Promise.all(sizes.map(size=>fs.readFile(path.join(out,`favicon-${size}.png`))));
const header=Buffer.alloc(6+16*frames.length);header.writeUInt16LE(1,2);header.writeUInt16LE(frames.length,4);
let offset=header.length;
frames.forEach((frame,i)=>{const at=6+i*16;header[at]=sizes[i];header[at+1]=sizes[i];header.writeUInt16LE(1,at+4);header.writeUInt16LE(32,at+6);header.writeUInt32LE(frame.length,at+8);header.writeUInt32LE(offset,at+12);offset+=frame.length;});
const ico=Buffer.concat([header,...frames]);
await fs.writeFile(path.join(root,'app/favicon.ico'),ico);
await fs.writeFile(path.join(out,'favicon.ico'),ico);
assets.push('favicon.ico');
// Preview renders white variants on a dark field; the actual files have alpha.
const previews = ['green','flat','black','white'].map(variant=>`<section class="${variant==='white'?'dark':''}"><h2>${variant}</h2><img src="grapper-logo-${variant}.svg" alt="Grapper ${variant} logo"/><div class="symbols"><img src="grapper-symbol-${variant}.svg" alt="${variant} icon"/><img src="grapper-symbol-${variant}.svg" width="32" alt="32px"/><img src="grapper-symbol-${variant}.svg" width="16" alt="16px"/></div></section>`).join('');
await fs.writeFile(path.join(out,'index.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Grapper Brand Kit</title><style>body{font-family:system-ui,sans-serif;background:#f5faf6;color:${ink};max-width:1080px;margin:48px auto;padding:24px}h1{letter-spacing:-.04em}main{display:grid;grid-template-columns:1fr 1fr;gap:20px}section{background:white;border:1px solid #dce9df;border-radius:16px;padding:28px}section.dark{background:${forest};color:white}h2{text-transform:uppercase;letter-spacing:.12em;font-size:12px}section>img{width:100%;height:128px}.symbols{display:flex;align-items:center;gap:24px;margin-top:24px}.symbols img:first-child{width:64px}a{color:${green}}@media(max-width:700px){main{grid-template-columns:1fr}}</style><h1>Grapper brand kit</h1><p>Approved Concept 03. Business discovery, connected.</p><p><a href="grapper-brand-kit.zip">Download the full brand kit</a></p><main>${previews}</main><h2>Application icons</h2><div class="symbols"><img src="icon-192.png" width="96" alt="App icon"><img src="maskable-192.png" width="96" alt="Maskable icon"><img src="apple-touch-icon.png" width="96" alt="Apple touch icon"></div><p>Primary ${green} / forest ${forest} / accent ${accentColor}. SVG paths are resolution independent; PNG logos are transparent.</p></html>`);
const usage = `GRAPPER BRAND KIT - APPROVED CONCEPT 03

Primary green #107C41 | Forest #185C37 | Accent #21A366 | Ink #10251B

- grapper-logo-*: complete symbol + outlined wordmark, SVG and transparent PNG.
- grapper-symbol-*: icon only, SVG and transparent PNG.
- grapper-wordmark-*: outlined wordmark only, SVG and transparent PNG.
- green: primary two-color identity; flat: one green ink for small applications.
- black / white: true monochrome, no colored accents. White PNGs have transparency.
- favicon.ico: 16, 32 and 48 pixel frames; favicon PNGs are also included.
- icon-192 / icon-512: application icons.
- maskable-192 / maskable-512: safe-area icons for mobile home screens.
- apple-touch-icon: 180 pixel Apple touch icon.

Use the white logo on dark backgrounds. Keep clear space around the logo.
Do not stretch, rotate, recolor, outline or add effects. Use flat marks at tiny sizes.
SVG logos contain outlined lettering and need no installed font.

Browse index.html for previews. Vector masters live in lib/logo.ts.
Regenerate assets in the project with npm run brand:assets.
`;
await fs.writeFile(path.join(out,'README.txt'), usage);
const wmScale=520/wordWidth, wmY=(160-wordHeight*wmScale)/2;
const proof=(variant,x,y)=>`<g transform="translate(${x} ${y})"><rect width="540" height="260" rx="16" fill="${variant==='white'?forest:'#ffffff'}" stroke="#dce9df"/><text x="28" y="38" fill="${variant==='white'?'#c8e7d2':ink}" font-family="Arial,sans-serif" font-size="14">${variant.toUpperCase()}</text><g transform="translate(24 64) scale(.38)">${symbol(variant)}</g><g transform="translate(200 ${64+(152-wordHeight*wmScale*.6)/2}) scale(${wmScale*.6})">${word(variant==='white'?'#ffffff':variant==='black'?'#000000':ink)}</g></g>`;
const preview=svg(1200,800,`<rect width="1200" height="800" fill="#f5faf6"/><text x="48" y="66" fill="${ink}" font-family="Arial,sans-serif" font-weight="bold" font-size="32">Grapper / Approved brand identity</text><text x="48" y="101" fill="#52675b" font-family="Arial,sans-serif" font-size="18">Concept 03 - green, flat and monochrome applications</text>${proof('green',48,142)}${proof('flat',612,142)}${proof('black',48,426)}${proof('white',612,426)}<text x="48" y="746" fill="${ink}" font-family="Arial,sans-serif" font-size="18">Business discovery, connected.</text>`);
await sharp(Buffer.from(preview)).png().toFile(path.join(out,'brand-preview.png'));
// ZIP using the standard stored format; no extra build dependency is needed.
const table=Array.from({length:256},(_,n)=>{let c=n;for(let k=0;k<8;k++)c=(c&1)?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
const crc32=(data)=>{let c=0xffffffff;for(const b of data)c=table[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;};
const locals=[],central=[];let position=0;
const zipFiles=[...assets,'index.html','README.txt','brand-preview.png'];
try { await fs.access(path.join(out,'social-preview.png'));zipFiles.push('social-preview.png'); } catch {}
for(const filename of zipFiles){
  const data=await fs.readFile(path.join(out,filename)),name=Buffer.from(filename),crc=crc32(data);
  const local=Buffer.alloc(30);local.writeUInt32LE(0x04034b50,0);local.writeUInt16LE(20,4);local.writeUInt32LE(crc,14);local.writeUInt32LE(data.length,18);local.writeUInt32LE(data.length,22);local.writeUInt16LE(name.length,26);
  locals.push(local,name,data);
  const dir=Buffer.alloc(46);dir.writeUInt32LE(0x02014b50,0);dir.writeUInt16LE(20,4);dir.writeUInt16LE(20,6);dir.writeUInt32LE(crc,16);dir.writeUInt32LE(data.length,20);dir.writeUInt32LE(data.length,24);dir.writeUInt16LE(name.length,28);dir.writeUInt32LE(position,42);
  central.push(dir,name);position+=local.length+name.length+data.length;
}
const centralSize=central.reduce((n,b)=>n+b.length,0),end=Buffer.alloc(22);
end.writeUInt32LE(0x06054b50,0);end.writeUInt16LE(zipFiles.length,8);end.writeUInt16LE(zipFiles.length,10);end.writeUInt32LE(centralSize,12);end.writeUInt32LE(position,16);
await fs.writeFile(path.join(out,'grapper-brand-kit.zip'),Buffer.concat([...locals,...central,end]));
console.log(`Rendered ${assets.length} brand assets, a preview and the ZIP kit. No browser runtime required.`);
