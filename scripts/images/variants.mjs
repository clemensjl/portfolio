// Erzeugt aus 0-3.webp jedes Ordners die kleineren Varianten <i>-640.webp und <i>-960.webp
// (Phone-Layout: -240 und -420) und ueberschreibt vorhandene. Hohe Qualitaet, damit UI-Schrift scharf bleibt.
//   node scripts/images/variants.mjs
import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = 'public/images/shots';
const widths = { desktop: [640, 960], phone: [240, 420] };

for (const slug of readdirSync(root)) {
  const dir = join(root, slug);
  if (!statSync(dir).isDirectory()) continue;
  for (let i = 0; i < 4; i++) {
    const src = join(dir, `${i}.webp`);
    const { width, height } = await sharp(src).metadata();
    const kind = height > width ? 'phone' : 'desktop';
    for (const w of widths[kind]) {
      await sharp(src).resize({ width: w }).webp({ quality: 90, effort: 6 }).toFile(join(dir, `${i}-${w}.webp`));
    }
  }
  console.log(slug, 'ok');
}
