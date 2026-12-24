// Erzeugt public/cv/clemens-jele-lebenslauf.pdf und clemens-jele-cv.pdf (A4) aus den Daten der Website.
// Aufruf: node scripts/cv/build.mjs   (Node >= 22.18, Playwright mit Chromium)
// Bewusst ohne Telefon, Wohnadresse und Foto.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { parse as parseYaml } from 'yaml';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const load = (p) => import(pathToFileURL(path.join(root, p)).href);
const { timeline } = await load('src/data/timeline.ts');
const { awards } = await load('src/data/awards.ts');
const { press } = await load('src/data/press.ts');
const { certificates } = await load('src/data/certificates.ts');
const { coding, withAi } = await load('src/data/skills.ts');

const i18n = readFileSync(path.join(root, 'src/i18n/index.ts'), 'utf8');
const pick = (name) => i18n.match(new RegExp(`${name}\\s*=\\s*'([^']+)'`))[1];
const linkedin = pick('LINKEDIN_URL');
const github = pick('GITHUB_URL');
const site = 'jele.at';
const email = pick('EMAIL_HREF').replace('mailto:', '');
const short = (u) => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const fontB64 = (pkg, file) =>
  readFileSync(path.join(root, 'node_modules/@fontsource-variable', pkg, 'files', file)).toString('base64');
const fonts = `
@font-face{font-family:'Bricolage';font-weight:200 800;src:url(data:font/woff2;base64,${fontB64('bricolage-grotesque', 'bricolage-grotesque-latin-wght-normal.woff2')}) format('woff2')}
@font-face{font-family:'Instrument';font-weight:400 700;src:url(data:font/woff2;base64,${fontB64('instrument-sans', 'instrument-sans-latin-wght-normal.woff2')}) format('woff2')}
@font-face{font-family:'Mono';font-weight:100 800;src:url(data:font/woff2;base64,${fontB64('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2')}) format('woff2')}`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function project(lang, slug) {
  const raw = readFileSync(path.join(root, `src/content/projects/${lang}/${slug}.md`), 'utf8');
  return parseYaml(raw.split(/^---\s*$/m)[1]);
}
const cvProjectSlugs = ['agent-deck', 'agentfenster', 'mx-royale', 'soul-codes'];
const flagships = ['de', 'en'].reduce((acc, lang) => {
  acc[lang] = cvProjectSlugs.map((slug) => project(lang, slug));
  return acc;
}, {});

const tl = (start) => timeline.find((e) => e.title.de.startsWith(start));
const entries = {
  edu: tl('HTL'),
  jobs: [
    { e: tl('IT-Techniker'), text: { de: 'Befristete Stelle, hybrid in Kärnten. Betreuung der Soul Codes App: Anmeldung per Mail-Link, automatisches Konto nach dem Kauf, Zugangsmails, Besucheranalyse ohne Cookies, Promocodes, neu gestaltete Startseite.', en: 'Fixed-term job, hybrid, in Carinthia. Looking after the Soul Codes App: sign-in by email link, automatic account after purchase, access emails, cookie-free visitor analytics, promo codes, redesigned landing page.' } },
    { e: tl('Praktikum bei der Informatik') },
    { e: tl('Racep Labs') },
    { e: tl('Erste Nebenjobs') },
    { e: tl('Praktikum bei Comm') },
  ],
};

const L = {
  de: {
    file: 'clemens-jele-lebenslauf.pdf', lang: 'de', title: 'Lebenslauf Clemens Jele',
    role: 'Schüler, Elektronik und IT. Baut Software und KI-Werkzeuge.',
    born: 'Jahrgang 2010',
    profile: 'Ich gehe an die HTL Mössingerstraße in Klagenfurt (Biber-der-Informatik-Schulsieger 2025/26, 4× Technicus-Preisträger) und baue nebenher Software und KI-Werkzeuge. Selbst programmiere ich Java (Schule seit 2024), Python, JavaScript, HTML-Grundlagen und arbeite täglich mit Git/GitHub. Größeren Produktionscode setze ich mit Coding-Agenten um; ich verantworte Problemwahl, Produktdesign, Spezifikation, Sicherheitspriorisierung, echtes Testen und Release-Entscheidungen.',
    h: { profile: 'Profil', edu: 'Ausbildung', awards: 'Auszeichnungen', press: 'Presse & Beiträge', exp: 'Erfahrung', proj: 'Ausgewählte Projekte', skills: 'Kenntnisse', certs: 'Zertifikate' },
    code: 'Selbst programmiert', ai: 'Mit KI-Agenten',
    eduNow: 'seit Herbst 2024',
    page: 'Seite',
  },
  en: {
    file: 'clemens-jele-cv.pdf', lang: 'en', title: 'CV Clemens Jele',
    role: 'Student, electronics and IT. Builds software and AI tooling.',
    born: 'Born 2010',
    profile: 'I attend HTL Mössingerstraße in Klagenfurt, Austria (Bebras school winner 2025/26, 4× Technicus Award podium) and build software and AI tooling on the side. By hand, I write Java (school curriculum since 2024), Python, JavaScript, basic HTML and use Git/GitHub daily. Larger production codebases are built with coding agents; I own problem selection, product design, specs, security trade-offs, real-world testing and shipping.',
    h: { profile: 'Profile', edu: 'Education', awards: 'Awards', press: 'Press & Writing', exp: 'Experience', proj: 'Selected projects', skills: 'Skills', certs: 'Certificates' },
    code: 'Written by hand', ai: 'With AI agents',
    eduNow: 'since autumn 2024',
    page: 'Page',
  },
};

function html(lang) {
  const c = L[lang];
  const row = (when, title, text, extra = '') =>
    `<div class="row"><div class="when">${esc(when).replace(/\n/g, '<br>')}</div><div><h3>${esc(title)}</h3>${text ? `<p>${esc(text)}</p>` : ''}${extra}</div></div>`;
  const edu = row(entries.edu.when[lang].replace(/^Herbst 2024$/, c.eduNow).replace(/^Autumn 2024$/, c.eduNow), entries.edu.title[lang], lang === 'de' ? 'Abteilung Elektronik und IT. Unterrichtet wird u. a. Java.' : 'Electronics and IT department. Java is taught there, among other things.');
  const awardRows = awards.map((a) => row(`${a.when[lang]}\n${a.result[lang].replace(/ €/g, '\u00A0€')}`, a.title[lang], a.detail[lang])).join('');
  const pressRows = press.map((p) => `<div class="cert"><span>${esc(p.when[lang])}</span><span><a href="${esc(p.url)}">${esc(p.title)}</a> <span class="outlet">(${esc(p.outlet)})</span></span></div>`).join('');
  const jobs = entries.jobs.map(({ e, text }) => row(e.when[lang], e.title[lang], (text ?? e.text)[lang])).join('');
  const proj = flagships[lang].map((d) => row(short(d.live ?? d.repo ?? '') || `Windows · v${d.facts[0].value}`, d.title, d.summary, `<p class="meta">${esc(d.role ?? '')}${d.role ? ' · ' : ''}${esc(d.stack.join(', '))}</p>`)).join('');
  const done = certificates.filter((x) => x.status === 'done');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(c.title)}</title><style>
${fonts}
@page{size:A4;margin:15mm 17mm 15mm 17mm}
*{box-sizing:border-box}
body{margin:0;font:9.4pt/1.42 'Instrument',sans-serif;color:#1b2029;-webkit-print-color-adjust:exact}
h1{font:700 30pt/1 'Bricolage',sans-serif;letter-spacing:-.045em;margin:0}
h2{font:700 9pt/1 'Mono',monospace;text-transform:none;letter-spacing:0;color:#5b6573;margin:0 0 3.2mm;padding-bottom:1.6mm;border-bottom:.3mm solid #cfd5dd}
h3{font:600 10.2pt/1.25 'Bricolage',sans-serif;margin:0 0 .6mm}
p{margin:0}
header{display:grid;grid-template-columns:1fr auto;align-items:end;gap:8mm;padding-bottom:5mm;border-bottom:.6mm solid #1b2029;margin-bottom:6mm}
.role{margin-top:2.5mm;color:#46505e;font-size:10pt}
.contact{font:400 8pt/1.55 'Mono',monospace;text-align:right;color:#2c3440}
section{margin-bottom:5.2mm}
section.proj{break-inside:avoid}
.row{display:grid;grid-template-columns:30mm 1fr;gap:5mm;margin-bottom:2.8mm;break-inside:avoid}
.when{font:400 8pt/1.5 'Mono',monospace;color:#5b6573;padding-top:.5mm;overflow-wrap:anywhere}
.row p{color:#333b47}
.meta{font:400 7.8pt/1.45 'Mono',monospace;color:#6a7482!important;margin-top:.8mm!important}
.profile{max-width:150mm}
.skills{display:grid;grid-template-columns:30mm 1fr;gap:5mm}
.skills b{font:400 8pt/1.5 'Mono',monospace;color:#5b6573}
.skills p+p{margin-top:1mm}
.certs{columns:1}
.cert{display:grid;grid-template-columns:30mm 1fr;gap:5mm;margin-bottom:1.5mm}
.cert span:first-child{font:400 8pt/1.5 'Mono',monospace;color:#5b6573}
.cert a{color:#1b2029;text-decoration:none;border-bottom:.25mm solid #b9c1cc}
.outlet{color:#5b6573;font-size:8.6pt}
</style></head><body>
<header><div><h1>Clemens Jele</h1><p class="role">${esc(c.role)} ${esc(c.born)}</p></div>
<div class="contact">${esc(email)}<br>${site}<br>${esc(short(linkedin))}<br>${esc(short(github))}</div></header>
<section><h2>${c.h.profile}</h2><p class="profile">${esc(c.profile)}</p></section>
<section><h2>${c.h.edu}</h2>${edu}</section>
<section><h2>${c.h.awards}</h2>${awardRows}</section>
<section><h2>${c.h.exp}</h2>${jobs}</section>
<section class="proj"><h2>${c.h.proj}</h2>${proj}</section>
<section><h2>${c.h.skills}</h2>
<div class="skills"><b>${c.code}</b><p>${coding[lang].map((i) => `${esc(i.name)} (${esc(i.detail)})`).join(', ')}</p>
<b>${c.ai}</b><p>${withAi[lang].map((i) => esc(i.title)).join('; ')}</p></div></section>
<section><h2>${c.h.certs}</h2>${done.map((x) => `<div class="cert"><span>${esc(x.issuer.replace('Anthropic Academy', 'Anthropic'))}</span><span>${esc(x.name)}</span></div>`).join('')}</section>
<section><h2>${c.h.press}</h2>${pressRows}</section>
</body></html>`;
}

mkdirSync(path.join(root, 'public/cv'), { recursive: true });
const browser = await chromium.launch();
try {
  for (const lang of ['de', 'en']) {
    const page = await browser.newPage();
    const out = process.env.CV_OUT ?? path.join(root, 'public/cv');
    const h = html(lang);
    if (process.env.CV_DEBUG_HTML) writeFileSync(path.join(process.env.CV_DEBUG_HTML, `${lang}.html`), h);
    await page.setContent(h, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: path.join(out, L[lang].file), format: 'A4', printBackground: true, preferCSSPageSize: true });
    await page.close();
  }
} finally {
  await browser.close();
}
console.log('CV fertig');
