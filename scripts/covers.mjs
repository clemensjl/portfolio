// Cover-Karten für Projekte ohne zeigbaren Screenshot (Desktop-App vor dem Release,
// Skill-Sammlung ohne Oberfläche, Instanz mit privaten Inhalten). Bewusst als Karte
// gestaltet, nicht als Fake-Screenshot. Pro Sprache eine Datei: Die Karte steht auf
// der de- und der en-Seite und ist dort auch das OG-Bild.
// Keine Versionsnummern im Bild — die veralten still, weil nichts die Karten neu baut.
// Agent Deck, KernMind und agentfenster haben inzwischen echte Vorschauen: ihre Bilder
// kommen aus scripts/preview-shots.mjs, nicht mehr von hier.
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';

const font = (pkg, name) =>
  readFileSync(`node_modules/@fontsource-variable/${pkg}/files/${name}-latin-wght-normal.woff2`).toString('base64');
const fontCss = `
  @font-face { font-family: 'Funnel Display'; font-weight: 300 800;
    src: url(data:font/woff2;base64,${font('funnel-display', 'funnel-display')}) format('woff2'); }
  @font-face { font-family: 'Funnel Sans'; font-weight: 300 800;
    src: url(data:font/woff2;base64,${font('funnel-sans', 'funnel-sans')}) format('woff2'); }`;

const covers = [
  {
    slug: 'openpass',
    de: {
      kicker: 'Self-hosted · AGPL-3.0',
      title: 'OpenPass',
      line: 'Passwort-Tresor, der auf dem Gerät verschlüsselt wird, der eigene Server sieht nur Blobs.',
      foot: 'Pre-Audit-Alpha · noch nicht veröffentlicht',
    },
    en: {
      kicker: 'Self-hosted · AGPL-3.0',
      title: 'OpenPass',
      line: 'A password vault encrypted on the device, your own server only ever sees blobs.',
      foot: 'Pre-audit alpha · not released yet',
    },
    chips: ['Rust', 'SQLite', 'Argon2id', 'XChaCha20', 'Tauri'],
  },
  {
    slug: 'claude-skills',
    de: {
      kicker: 'Agent Skills · MIT',
      title: 'Claude Skills',
      line: 'Rechtstexte je Rechtsordnung, Compliance in der Umsetzung, Prüfungen für UX und Design.',
      foot: 'npx skills@latest add clemensjl/claude-skills',
    },
    en: {
      kicker: 'Agent skills · MIT',
      title: 'Claude Skills',
      line: 'Legal texts per jurisdiction, compliance in the code, checks for UX and design.',
      foot: 'npx skills@latest add clemensjl/claude-skills',
    },
    chips: ['GDPR', 'AI Act', 'Compliance', 'UX', 'Design', 'i18n'],
  },
];

const css = `
  ${fontCss}
  :root {
    --bg: #F3F4F6; --surface: #FFFFFF; --border: #D5D8DD;
    --text: #14161A; --muted: #4a4f57; --accent: #1F4DFF;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 675px; color: var(--text);
    background-color: var(--bg);
    background-image: radial-gradient(circle, rgba(20,22,26,0.14) 1.5px, transparent 1.6px);
    background-size: 32px 32px; background-position: 16px 16px;
    font-family: 'Funnel Sans', sans-serif; line-height: 1.5;
    display: flex; flex-direction: column; justify-content: center; padding: 0 84px;
  }
  .rule { width: 72px; height: 6px; background: var(--accent); margin-bottom: 40px; }
  .kicker {
    font-family: Consolas, monospace; font-size: 20px; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--accent); margin-bottom: 22px;
  }
  h1 { font-family: 'Funnel Display', sans-serif; font-size: 80px; font-weight: 700;
       letter-spacing: -0.03em; line-height: 1.05; margin: 0 0 18px; }
  p { font-size: 28px; color: var(--muted); margin: 0; max-width: 900px; }
  .chips { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 40px; }
  .chip {
    font-family: Consolas, monospace; font-size: 19px; color: var(--text);
    border: 1px solid var(--border); background: var(--surface);
    border-radius: 999px; padding: 7px 17px;
  }
  .foot {
    font-family: Consolas, monospace; font-size: 19px; color: var(--muted);
    margin-top: 46px; padding-top: 22px; border-top: 1px solid var(--border);
  }
`;

const browser = await chromium.launch();
try {
  for (const c of covers) {
    for (const lang of ['de', 'en']) {
      const t = c[lang];
      const out = `public/images/projects/${c.slug}${lang === 'en' ? '-en' : ''}.png`;
      const page = await browser.newPage({ viewport: { width: 1200, height: 675 } });
      await page.setContent(`<!doctype html><meta charset="utf-8"><style>${css}</style>
        <body>
          <div class="rule"></div>
          <div class="kicker">${t.kicker}</div>
          <h1>${t.title}</h1>
          <p>${t.line}</p>
          <div class="chips">${c.chips.map((s) => `<span class="chip">${s}</span>`).join('')}</div>
          <div class="foot">${t.foot}</div>
        </body>`);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: out });
      await page.close();
      console.log(out, 'geschrieben');
    }
  }
} finally {
  await browser.close();
}
