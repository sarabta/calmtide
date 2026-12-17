// Render the social-sharing image (web/public/og.png, 1200×630).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const icon = readFileSync(new URL('../build/icon.svg', import.meta.url), 'utf8').replace('width="1024" height="1024"', 'width="300" height="300"');
const html = `<style>
  html,body{margin:0}
  body{width:1200px;height:630px;background:#10151c;color:#e6ecf2;font-family:'Segoe UI',system-ui,'Helvetica Neue',sans-serif;display:grid;grid-template-columns:1fr 360px;align-items:center;padding:0 80px;box-sizing:border-box}
  h1{font-size:92px;line-height:1;margin:0 0 26px;letter-spacing:-0.02em;font-weight:650}
  p{font-size:34px;line-height:1.35;margin:0;color:#98a6b5;max-width:640px}
  small{display:block;margin-top:38px;font-size:24px;color:#7fd1c7;font-weight:600}
</style>
<div><h1>Calmtide</h1><p>A free tool for easing anxiety: slow left-right exercises, breathing and grounding.</p><small>Free for everyone · No sign-up · Private</small></div>
<div style="justify-self:end">${icon}</div>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: new URL('../web/public/og.png', import.meta.url).pathname });
await browser.close();
