# jele.at

Persönliche Website und Portfolio von Clemens Jele, zweisprachig (de/en) mit Astro gebaut: <https://jele.at>

Seit dem Redesign 2026 ist [jele.at](https://jele.at) selbst das Portfolio (Repo-Root, Astro 5, statisch, de/en). `portfolio.jele.at` und `www.jele.at` leiten per `vercel.json` mit 301 dorthin um, Pfade bleiben erhalten.

## Portfolio

- Content Collections (`src/content/projects`, `src/content/ventures`): neues Projekt = zwei Markdown-Dateien (de/en), sonst nichts
- Die Startseite ist das Portfolio: Hero mit Agenten-Ablauf (`HeroAgent.astro`), danach je Hauptprojekt eine eigene Inszenierung (`AgentDeckDemo`, `AgentfensterStage`, `MxStack`, `SoulCodesFrame`). Reihenfolge und Fakt-Zahlen kommen aus `flagship` und `facts` im Content, die Zuordnung Slug zu Komponente steht in `src/pages/[lang]/index.astro`. Alle übrigen Projekte landen in der Liste (`ProjectRegister.astro`) mit Punkt-Ikone nach Slug (`DotIcon.astro`, unbekannte Slugs bekommen eine neutrale Ikone)
- Vorschauen sind handgebaute Mini-UIs der echten Produkte in `src/components/previews/`; der Vertrag (cqw-Einheiten, `data-step` 0 bis 3, `.is-live`, Reduced Motion) steht in `src/components/previews/README.md`, neue Komponenten werden in `src/components/PreviewSlot.astro` registriert
- Labor-Seiten unter `/lab/<name>/` zeigen jede Vorschau in drei Breiten mit Schritt-Schaltern (noindex, nicht in der Sitemap)
- Bewegung ohne Bibliothek, nur transform und opacity, kein scroll-Listener: `src/scripts/motion.ts` (Einblenden, Vorschauen) und je Inszenierung ein Modul (`hero-agent.ts`, `cockpit.ts`, `mx-stack.ts`, `agentfenster.ts`)
- Wichtig: um eine Vorschau (`.pv`, Size-Container) nie ein Grid oder Flex legen, das sie vermisst. Das hat das erste Layout von 1 s auf 11 s getrieben
- i18n über `[lang]`-Routen mit gemeinsamem Dictionary (`src/i18n`)
- SEO: hreflang-Paare, Sitemap, OG-Image pro Seite

## Befehle

```sh
npm install && npm run dev   # Dev-Server
npm run build      # Statischer Build nach dist/
npm run shots      # Playwright-Screenshots aller Seiten (Desktop + Mobile)
npm run og         # OG-Default-Image neu generieren
npm run covers     # Cover-Karten für Projekte ohne Vorschau (OpenPass, Agent Skills)
npm run previews   # Projekt- und OG-Bilder aus den Vorschauen (braucht Dev-Server auf Port 4400)
```

Deploy: Vercel, Projekt `portfolio` mit den Domains `jele.at`, `www.jele.at` und `portfolio.jele.at`.

## Offen

- **Rollenangabe bei OpenPass** (`role: Eigenentwicklung`) ist ungeprüft gesetzt — das lokale Repo hat noch keinen Commit, also gibt es keine Autorenschaft zum Belegen. Bestätigen oder korrigieren.

## License

Der Code steht unter der [MIT License](LICENSE). Texte, Bilder, Logos und Projektdarstellungen unter `src/content` und `public` fallen nicht darunter, alle Rechte bleiben bei Clemens Jele.
