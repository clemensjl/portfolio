// Aufnahmen von MX Royale aus dem Live-Spiel (Gast, kein Login): Menue, Rennen, Garage, Streckeneditor.
// Viewport 1280x800 bei Geraetefaktor 2, also 2560x1600 grosse PNGs nach _tmp/shots/raw/mx-royale/.
// Vom Rennen entsteht eine Bildfolge (rennen-NN.png): die beste von Hand als 1.png waehlen.
// Danach: node scripts/images/variants.mjs mx-royale _tmp/shots/raw/mx-royale
//   node scripts/mx-shots.mjs [menue] [rennen] [garage] [editor]
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright';

const OUT = '_tmp/shots/raw/mx-royale';
const GAME = 'https://play.mxroyale.com/';
const only = process.argv.slice(2);
const want = (name) => only.length === 0 || only.includes(name);
mkdirSync(OUT, { recursive: true });

// Headless braucht die echte Grafikkarte, sonst rendert WebGL in Software und ruckelt
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });

// Jede Aufnahme bekommt ein frisches Profil (Gast ohne Spielstand). Die Einladung zum
// laufenden Online-Rennen und das Tester-Schild gehoeren nicht ins Bild.
async function open(url = GAME) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, locale: 'en-US' });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    addEventListener('DOMContentLoaded', () => {
      const s = document.createElement('style');
      s.textContent = '.mx-lr-decke, .mx-testerschild { display: none !important; }';
      document.head.appendChild(s);
    });
  });
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('[data-a=start]', { timeout: 60000 });
  await page.waitForTimeout(8000);
  return page;
}
const snap = (page, name) => page.screenshot({ path: `${OUT}/${name}.png` });

if (want('menue')) {
  const page = await open();
  await snap(page, '0');
  await page.context().close();
}

if (want('rennen')) {
  const page = await open();
  await page.click('button.mxf-tafel:has-text("Race")');
  await page.waitForTimeout(1000);
  await page.click('[data-a=start]');
  await page.waitForTimeout(1500);
  await page.click('.mx-th-zu').catch(() => {});
  await page.waitForSelector('text=GO!', { timeout: 30000 });
  // Kurz warten, damit das Feld vorbeizieht und im Bild ist, dann Gas
  await page.waitForTimeout(Number(process.env.MX_DELAY ?? 900));
  await page.keyboard.down('KeyW');
  for (let i = 0; i < 18; i++) {
    await page.waitForTimeout(200);
    await snap(page, `rennen-${String(i).padStart(2, '0')}`);
  }
  await page.keyboard.up('KeyW');
  await page.context().close();
}

if (want('garage')) {
  const page = await open();
  await page.click('[data-a=garage]');
  await page.waitForTimeout(3000);
  await page.locator('button', { hasText: /^\s*Bike\s*$/ }).click();
  await page.waitForTimeout(2500);
  await snap(page, '2');
  await page.context().close();
}

if (want('editor')) {
  // Der Streckenbau ist im Spiel noch hinter dem Tester-Schalter
  const page = await open(`${GAME}?dev=1`);
  await page.click('[data-a=editor]');
  await page.waitForSelector('.tb7-neben', { timeout: 60000 });
  // Eine offizielle Strecke als Vorlage oeffnen, damit der Editor nicht leer ist
  await page.click('.tb7-neben:has-text("Glutwald MX")');
  await page.waitForTimeout(15000);
  await snap(page, '3');
  if (process.env.MX_DUMP) console.log(await page.evaluate(() => [...document.querySelectorAll('button,[data-a]')].filter((e) => e.offsetParent).map((e) => `a=${e.dataset.a ?? ''} cls=${e.className} :: ${e.textContent.trim().replace(/\s+/g, ' ').slice(0, 40)}`).join('\n')));
  await page.context().close();
}

await browser.close();
