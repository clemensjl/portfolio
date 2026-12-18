// Zeitungs- und Schulbeiträge mit Beteiligung oder Nennung von Clemens Jele.
import type { Lang } from '../i18n';

export interface PressItem {
  when: Record<Lang, string>;
  outlet: string;
  title: string;
  detail: Record<Lang, string>;
  url: string;
}

export const press: PressItem[] = [
  {
    when: { de: 'Dezember 2025', en: 'December 2025' },
    outlet: 'HTL Mössingerstraße',
    title: 'Exkursion der 2AHEL zum FLiP der Kärntner Sparkasse',
    detail: {
      de: 'Eigener Exkursionsbericht, gemeinsam verfasst mit Tamino Dumpelnik-Guggenberger (2AHEL).',
      en: 'Published excursion report, co-authored with Tamino Dumpelnik-Guggenberger (2AHEL).',
    },
    url: 'https://www.htl-klu.at/details?tx_news_pi1%5Bnews%5D=398&cHash=cbd79ef370b1de7520930d223a0b10f7',
  },
  {
    when: { de: '11. Juni 2025', en: '11 June 2025' },
    outlet: 'Kleine Zeitung',
    title: 'Kärntner Schüler nach dem Amok: „Bei lauten Geräuschen zucke ich zusammen“',
    detail: {
      de: 'Beitrag über die Stimmung und Ängste von Kärntner Schülerinnen und Schülern nach dem Amoklauf in Graz.',
      en: 'Article on how Carinthian students coped and felt after the school shooting in Graz.',
    },
    url: 'https://www.kleinezeitung.at/artikel/19785019/bei-lauten-geraeuschen-zucke-ich-zusammen',
  },
  {
    when: { de: '28. März 2025', en: '28 March 2025' },
    outlet: 'Kronen Zeitung',
    title: '„Er soll bleiben!“ – Wie diese Schüler für ihren Lehrer kämpfen',
    detail: {
      de: 'Bericht über die mitinitiierte Online-Petition und Unterschriftenaktion für Lehrer Dominik Sagmeister.',
      en: 'Coverage of the co-initiated online petition and signature drive to keep teacher Dominik Sagmeister.',
    },
    url: 'https://www.krone.at/3739862',
  },
  {
    when: { de: '12. März 2025', en: '12 March 2025' },
    outlet: 'Kleine Zeitung',
    title: 'Kärntner HTL-Schüler sammeln Unterschriften gegen Abgang von Lehrer',
    detail: {
      de: 'Erstbericht zur Schüler-Petition und Instagram-Initiative an der HTL Mössingerstraße.',
      en: 'Initial report on the student petition and social media campaign at HTL Mössingerstraße.',
    },
    url: 'https://www.kleinezeitung.at/artikel/19456374/kaerntner-htl-schueler-sammeln-unterschriften-gegen-abgang-von-lehrer',
  },
];
