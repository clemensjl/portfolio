// Wettbewerbe und Auszeichnungen. Einzige Quelle für /about/ und die Lebenslauf-PDFs.
import type { Lang } from '../i18n';

export interface Award {
  when: Record<Lang, string>;
  result: Record<Lang, string>;
  title: Record<Lang, string>;
  detail: Record<Lang, string>;
}

export const awards: Award[] = [
  {
    when: { de: '2025/26', en: '2025/26' },
    result: { de: 'Schulsieger', en: 'School winner' },
    title: {
      de: 'Biber der Informatik, HTL Mössingerstraße',
      en: 'Bebras Computing Challenge (Biber der Informatik), HTL Mössingerstraße',
    },
    detail: {
      de: 'Platz 1 an der Schule in der Altersklasse 1.–3. BHS.',
      en: '1st place at school in the grades 9–11 technical college category.',
    },
  },
  {
    when: { de: '2. Kl. Oberstufe', en: 'Grade 10' },
    result: { de: '2. Platz · 400 €', en: '2nd place · €400' },
    title: { de: 'Technicus Award: Lifemate', en: 'Technicus Award: Lifemate' },
    detail: {
      de: 'Weiterentwicklung des KI-Alltags-Companions, im Team mit Paul.',
      en: 'Next iteration of the AI daily companion, built with Paul.',
    },
  },
  {
    when: { de: '1. Kl. Oberstufe', en: 'Grade 9' },
    result: { de: '1. Platz', en: '1st place' },
    title: { de: 'Technicus Award: Lifemate', en: 'Technicus Award: Lifemate' },
    detail: {
      de: 'Erste Version des KI-Alltags-Companions, alleine eingereicht.',
      en: 'First version of the AI daily companion, submitted solo.',
    },
  },
  {
    when: { de: '4. Kl. Unterstufe', en: 'Grade 8' },
    result: { de: '1. Platz', en: '1st place' },
    title: { de: 'Technicus Award: Energiespeicher', en: 'Technicus Award: Energy storage' },
    detail: {
      de: 'Hardware-Projekt im Team mit Philipp.',
      en: 'Hardware project built with Philipp.',
    },
  },
  {
    when: { de: '3. Kl. Unterstufe', en: 'Grade 7' },
    result: { de: '3. Platz · 200 €', en: '3rd place · €200' },
    title: { de: 'Technicus Award: Garmopol', en: 'Technicus Award: Garmopol' },
    detail: {
      de: 'Minecraft-Server-Projekt, im Team mit Philipp.',
      en: 'Minecraft server project, built with Philipp.',
    },
  },
];
