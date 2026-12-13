import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const font = (pkg, name) =>
  readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${name}-latin-wght-normal.woff2`).toString('base64');
const fontCss = `
  @font-face { font-family: 'Funnel Display'; font-weight: 300 800;
    src: url(data:font/woff2;base64,${font('funnel-display', 'funnel-display')}) format('woff2'); }
  @font-face { font-family: 'Funnel Sans'; font-weight: 300 800;
    src: url(data:font/woff2;base64,${font('funnel-sans', 'funnel-sans')}) format('woff2'); }`;

const tile = readFileSync('public/favicon.svg', 'utf8');

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  ${fontCss}
  body {
    margin: 0; width: 1200px; height: 630px;
    background-color: #F3F4F6;
    background-image: radial-gradient(circle, rgba(20,22,26,0.16) 1.5px, transparent 1.6px);
    background-size: 32px 32px; background-position: 16px 16px;
    color: #14161A; font-family: 'Funnel Sans', sans-serif;
    display: flex; flex-direction: column; justify-content: center;
    padding: 0 90px; box-sizing: border-box;
  }
  .mark { width: 96px; height: 96px; margin-bottom: 44px; }
  .mark svg { width: 100%; height: 100%; display: block; }
  h1 { font-family: 'Funnel Display', sans-serif; font-weight: 700; font-size: 128px;
       line-height: 1; margin: 0 0 28px; letter-spacing: -0.035em; }
  p { font-size: 34px; line-height: 1.35; margin: 0; max-width: 940px; color: #4a4f57; }
  .bar { width: 72px; height: 6px; background: #1F4DFF; margin-top: 44px; }
</style></head>
<body>
  <div class="mark">${tile}</div>
  <h1>Clemens Jele</h1>
  <p>Ich baue praktische Tools: Desktop-Utilities, Web-Apps und Automatisierung rund um echte Workflows.</p>
  <div class="bar"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og-default.png' });
await browser.close();
console.log('public/og-default.png geschrieben');
