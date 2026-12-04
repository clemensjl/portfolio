// Session-Board im Hero: jedes Projekt eine "Session" mit Status und den letzten Log-Zeilen.
// href: Anker auf der Startseite (#slug) oder relativ zur Sprachseite (projects/slug/).
// Bei jeder Aenderung `nowUpdated` mitziehen. Nur eintragen, was wirklich laeuft oder fertig ist.
import type { Lang } from '../i18n';

// working = baue gerade, waiting = wartet auf etwas (Freigabe, Umzug, Pruefung), done = zuletzt fertig
export type SessionState = 'working' | 'waiting' | 'done';

export const nowUpdated = '2026-12-04';

export interface Session {
  title: string;
  href: string;
  state: SessionState;
  log: Record<Lang, string[]>;
}

export const sessions: Session[] = [
  {
    title: 'MX Royale',
    href: '#mx-royale',
    state: 'working',
    log: {
      de: ['Motocross im Browser, jetzt auch auf CrazyGames', 'Neues Logo mit Krone', 'Rangliste direkt im Menü'],
      en: ['Motocross in the browser, now on CrazyGames too', 'New logo with a crown', 'Leaderboard right in the menu'],
    },
  },
  {
    title: 'Agent Deck',
    href: '#agent-deck',
    state: 'working',
    log: {
      de: ['Version 4.4.4 ist da', 'Neu: ein Board, auf dem Aufgaben von selbst zu den Sessions wandern', 'Die nächste Version ist in Arbeit'],
      en: ['Version 4.4.4 is out', 'New: a board that hands tasks to sessions on its own', 'The next version is in the works'],
    },
  },
  {
    title: 'Hengst Client',
    href: 'projects/hengst-client/',
    state: 'working',
    log: {
      de: ['Ein eigener Minecraft-Launcher', 'Desktop-App mit Mods und Modpacks steht', 'Jetzt geht es um mehr FPS'],
      en: ['My own Minecraft launcher', 'Desktop app with mods and modpacks is in place', 'Now it is all about more FPS'],
    },
  },
  {
    title: 'Soul Codes App',
    href: '#soul-codes',
    state: 'done',
    log: {
      de: ['Sophia beantwortet Fragen zur eigenen Auswertung', 'Neu: Planer mit Monatschart und Namensgeber'],
      en: ['Sophia answers questions about your own reading', 'New: a planner with a monthly chart and a name finder'],
    },
  },
  {
    title: 'Anthropic Academy',
    href: 'about/#zertifikate',
    state: 'done',
    log: {
      de: ['Fünf Kurse bestanden', 'Zuletzt: AI Fluency'],
      en: ['Passed five courses', 'Latest: AI Fluency'],
    },
  },
];
