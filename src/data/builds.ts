// Ausgewählte PC-Builds. Optional `geizhals` ergänzt den Geizhals-Wunschlisten-Link pro Build.
import type { Lang } from '../i18n';

export interface PcBuild {
  id: string;
  image: string;
  when: Record<Lang, string>;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
  alt: Record<Lang, string>;
  geizhals?: string;
}

export interface GeizhalsList {
  id: string;
  url: string;
  label?: Record<Lang, string>;
}

export const geizhalsLists: GeizhalsList[] = [
  {
    id: 'WL-5115775',
    url: 'https://geizhals.at/?cat=WL-5115775&hloc=at&nocookie=1',
    label: { de: 'Wunschkonfiguration (Reddit-User)', en: 'Custom build list (Reddit user)' },
  },
  {
    id: 'WL-5137171',
    url: 'https://geizhals.at/?cat=WL-5137171&hloc=at&nocookie=1',
    label: { de: 'Wunschkonfiguration', en: 'Custom build list' },
  },
];

export const pcBuilds: PcBuild[] = [
  {
    id: 'clemens-neu',
    image: '/images/pc/clemens-neu.webp',
    when: { de: 'Juli 2026', en: 'July 2026' },
    title: { de: 'Eigener PC (Neubau)', en: 'Own PC (rebuild)' },
    detail: {
      de: 'Upgrade-Basis möglichst günstig erweitert, einzelne Teile geflippt (z. B. RTX 4070 SUPER). Lian-Li-Gehäuse, Arctic-AIO-Wasserkühlung.',
      en: 'Budget-minded upgrade of existing hardware with flipped parts (e.g. RTX 4070 SUPER). Lian Li case, Arctic AIO liquid cooling.',
    },
    alt: {
      de: 'Schwarzer PC in einem Lian-Li-Gehäuse mit Arctic-AIO-Wasserkühlung und roter Beleuchtung.',
      en: 'Black PC in a Lian Li case with Arctic AIO liquid cooling and red lighting.',
    },
    geizhals: 'https://geizhals.at/?cat=WL-4522060&hloc=at&nocookie=1',
  },
  {
    id: 'leon',
    image: '/images/pc/leon.webp',
    when: { de: 'Freundes-Build', en: 'Build for a friend' },
    title: { de: 'Build für Leon', en: 'Build for Leon' },
    detail: {
      de: 'Weißes Setup mit Corsair-AIO-Wasserkühlung, weißer MSI GeForce RTX und gesleevten Kabeln.',
      en: 'All-white setup with Corsair AIO liquid cooling, white MSI GeForce RTX and sleeved cables.',
    },
    alt: {
      de: 'Weißer PC mit Corsair-Wasserkühlung, weißer MSI-GeForce-RTX-Grafikkarte und gesleevten Kabeln.',
      en: 'White PC with Corsair liquid cooling, white MSI GeForce RTX graphics card and sleeved cables.',
    },
  },
  {
    id: 'pati',
    image: '/images/pc/pati.webp',
    when: { de: 'August 2026', en: 'August 2026' },
    title: { de: 'Build für Patrick', en: 'Build for Patrick' },
    detail: {
      de: 'Mesh-Gehäuse mit Arctic-Luftkühler, drei Frontlüftern und RGB-RAM.',
      en: 'Mesh case with Arctic air cooler, three front fans and RGB RAM.',
    },
    alt: {
      de: 'Schwarzer Mesh-PC mit drei beleuchteten Frontlüftern, Arctic-Luftkühler und RGB-Arbeitsspeicher.',
      en: 'Black mesh PC with three lit front fans, Arctic air cooler and RGB memory.',
    },
    geizhals: 'https://geizhals.at/?cat=WL-5075700&hloc=at&nocookie=1',
  },
  {
    id: 'clemens-alt',
    image: '/images/pc/clemens-alt.webp',
    when: { de: 'Vorheriger Build', en: 'Previous build' },
    title: { de: 'Eigener PC (alt)', en: 'Own PC (previous)' },
    detail: {
      de: 'Erste Ausbaustufe im Lian-Li-Gehäuse mit Luftkühlung und Radeon-GPU.',
      en: 'Earlier configuration in the Lian Li case with air cooling and a Radeon GPU.',
    },
    alt: {
      de: 'Schwarzer Lian-Li-PC mit weißen Frontlüftern, Luftkühler und Radeon-Grafikkarte.',
      en: 'Black Lian Li PC with white front fans, air cooler and Radeon graphics card.',
    },
    geizhals: 'https://geizhals.at/?cat=WL-5119066&hloc=at&nocookie=1',
  },
];
