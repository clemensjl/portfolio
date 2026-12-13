import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

// Eine Screenshot-Vorschau gilt erst, wenn alle vier Schritte als Bild vorliegen.
// Fehlt eins, zeigt die Seite das Projekt ohne Vorschau statt mit leerem Rahmen.
export const hasShots = (slug?: string) =>
  !!slug && [0, 1, 2, 3].every((i) => existsSync(`public/images/shots/${slug}/${i}.webp`));

// Bilder werden eine Woche gecacht: ein Inhalts-Hash in der URL sorgt dafuer,
// dass neue Screenshots unter gleichem Dateinamen sofort ankommen.
const versioned = (file: string) =>
  `${file}?v=${createHash('md5').update(readFileSync(`public${file}`)).digest('hex').slice(0, 8)}`;

// Bildattribute fuer eine Desktop-Aufnahme (1600x1000) mit allen vorhandenen Breiten.
// `src` ist die schaerfste Datei, die es gibt: aeltere Browser ohne srcset bekommen so kein unscharfes Bild.
export function shot(slug: string, i: number) {
  const base = `/images/shots/${slug}/${i}`;
  const has = (suffix: string) => existsSync(`public${base}${suffix}.webp`);
  const set = [
    ...[640, 960].filter((w) => has(`-${w}`)).map((w) => `${versioned(`${base}-${w}.webp`)} ${w}w`),
    `${versioned(`${base}.webp`)} 1600w`,
    ...(has('@2x') ? [`${versioned(`${base}@2x.webp`)} 2560w`] : []),
  ];
  return {
    src: versioned(`${base}${has('@2x') ? '@2x' : ''}.webp`),
    srcset: set.join(', '),
    width: 1600,
    height: 1000,
  };
}
