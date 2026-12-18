// Draws every icon from the one logo definition in src/lib/logo.json:
//   build/icon.svg + icon.png        the desktop app icon (electron-builder derives .ico / .icns from the PNG)
//   web/public/icons/*               browser tab, phone home screen and install icons
// Run with: npm run icon   (then `node scripts/make-og.mjs` for the sharing image)
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const logo = JSON.parse(readFileSync(new URL('../src/lib/logo.json', import.meta.url), 'utf8'));
const out = (p) => new URL(`../${p}`, import.meta.url).pathname;

const INK = '#e6ecf2';
const ACCENT = '#7fd1c7';

/** The mark on its dark tile, in a 1024 box. `inset` leaves room around the tile; `scale` sizes the mark inside it. */
function tile({ inset, radius, scale, weight = 8.5 }) {
  const side = 1024 - inset * 2;
  const k = (side * scale) / 100;
  const at = (1024 - 100 * k) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1b2632"/>
      <stop offset="1" stop-color="#0d1218"/>
    </linearGradient>
  </defs>
  <rect x="${inset}" y="${inset}" width="${side}" height="${side}" rx="${radius}" fill="url(#bg)"/>
  <g transform="translate(${at} ${at}) scale(${k})">
    <path d="${logo.moon}" fill="${ACCENT}"/>
    <g fill="none" stroke="${INK}" stroke-width="${weight}" stroke-linecap="round">
      <path d="${logo.wave}"/>
      <path d="${logo.wave2}" opacity="0.42"/>
    </g>
  </g>
</svg>
`;
}

const app = tile({ inset: 64, radius: 208, scale: 0.66 }); // rounded tile with breathing room, like other desktop icons
const tab = tile({ inset: 0, radius: 232, scale: 0.78, weight: 10 }); // tiny sizes: bigger and bolder
const full = tile({ inset: 0, radius: 0, scale: 0.62 }); // the phone rounds the corners itself
const safe = tile({ inset: 0, radius: 0, scale: 0.5 }); // "maskable": anything outside the middle may be cut off

writeFileSync(out('build/icon.svg'), app);
writeFileSync(out('web/public/icons/icon.svg'), tab);

const browser = await chromium.launch();
async function png(svg, size, path) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${svg}`);
  await page.screenshot({ path: out(path), omitBackground: true });
  await page.close();
}
await png(app, 1024, 'build/icon.png');
await png(tab, 32, 'web/public/icons/favicon-32.png');
await png(app, 192, 'web/public/icons/icon-192.png');
await png(app, 512, 'web/public/icons/icon-512.png');
await png(full, 180, 'web/public/icons/apple-touch-icon.png');
await png(safe, 512, 'web/public/icons/maskable-512.png');
await browser.close();
console.log('icons written');
