// Erzeugt aus 0-3.webp jedes Ordners die kleineren Varianten <i>-640.webp und <i>-960.webp
// (Phone-Layout: -240 und -420) und ueberschreibt vorhandene. Hohe Qualitaet, damit UI-Schrift scharf bleibt.
//   node scripts/images/variants.mjs
// Mit Rohaufnahmen (PNG, 2560x1600 bei Geraetefaktor 2) entstehen zuerst <i>@2x.webp (2560) und <i>.webp (1600),
// danach die Varianten nur fuer dieses Projekt. Fehlt ein <i>.png, bleibt das vorhandene Bild stehen.
//   node scripts/images/variants.mjs <slug> <ordner-mit-0.png-bis-3.png>
import sharp from 'sharp';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'public/images/shots';
const widths = { desktop: [640, 960], phone: [240, 420] };
const [onlySlug, rawDir] = process.argv.slice(2);

if (rawDir) {
  for (let i = 0; i < 4; i++) {
    const raw = join(rawDir, `${i}.png`);
    if (!existsSync(raw)) continue;
    const dir = join(root, onlySlug);
    await sharp(raw).resize({ width: 2560 }).webp({ quality: 82, effort: 6 }).toFile(join(dir, `${i}@2x.webp`));
    await sharp(raw).resize({ width: 1600 }).webp({ quality: 86, effort: 6 }).toFile(join(dir, `${i}.webp`));
  }
}

for (const slug of readdirSync(root)) {
  if (onlySlug && slug !== onlySlug) continue;
  const dir = join(root, slug);
  if (!statSync(dir).isDirectory()) continue;
  for (let i = 0; i < 4; i++) {
    const src = join(dir, `${i}.webp`);
    // Kleine Varianten aus der schaerfsten Quelle rechnen, die es gibt
    const big = existsSync(join(dir, `${i}@2x.webp`)) ? join(dir, `${i}@2x.webp`) : src;
    const { width, height } = await sharp(src).metadata();
    const kind = height > width ? 'phone' : 'desktop';
    for (const w of widths[kind]) {
      await sharp(big).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(join(dir, `${i}-${w}.webp`));
    }
  }
  console.log(slug, 'ok');
}
