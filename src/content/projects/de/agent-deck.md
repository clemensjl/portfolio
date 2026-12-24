---
title: Agent Deck
summary: "Windows-Cockpit für Coding-Agenten: Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor und Copilot parallel in Sessions, jede in ihrem eigenen Terminal und mit eigenem Account."
stack: ["Electron", "React", "TypeScript", "node-pty"]
role: Co-Creator, Produkt und Releases (Agent-Labs-Team)
download: https://github.com/agentlabs-at/agent-deck-releases/releases
image: /images/projects/agent-deck.jpg
imageAlt: "Agent Deck: eine Session stellt eine Zwischenfrage als klickbaren Dialog, links die Seitenleiste mit Demo-Projekten und Profilen."
category: agent-labs
order: 3
featured: true
flagship: 0
variant: stage
preview: agent-deck
facts:
  - { value: "5.3.1", label: "aktuelle Version" }
  - { value: "7", label: "Coding-Agenten" }
story:
  - title: "Ein Cockpit für alle Sessions"
    text: "Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor und Copilot laufen nebeneinander, jede Session in einem echten Terminal und nach Projekt sortiert."
  - title: "Alle arbeiten gleichzeitig"
    text: "Jede Session hat ihr eigenes Account-Profil. Der Status zeigt auf einen Blick, wer arbeitet, wer fertig ist und wer wartet."
  - title: "Rückfragen gehen nicht mehr unter"
    text: "Braucht ein Agent eine Entscheidung, erscheint sie als klickbarer Dialog direkt im Fenster der Session. Fragt gerade eine andere, zeigt ein Hinweis oben rechts, wohin man springen muss."
  - title: "Ein Klick, und es geht weiter"
    text: "Die Antwort landet im Terminal, der Agent arbeitet weiter, und alle Sessions laufen wieder."
---

Wer mit mehreren Coding-Agenten gleichzeitig arbeitet, jongliert sonst ein Dutzend Terminalfenster und verliert den Faden, welcher Agent gerade worauf wartet. Agent Deck fasst das zusammen: jede Session in einem eigenen Pane, sortiert nach Projekt, alle gleichzeitig im Blick.

Jede Session läuft in einem echten PTY über node-pty und xterm.js, also genau so, wie die CLI auch im Terminal laufen würde. Getrennte Account-Profile halten mehrere Zugänge parallel offen, ohne sich gegenseitig auszuloggen, und eine Anzeige zeigt je Konto, wie viel Kontingent noch da ist. Unterstützt werden Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor und Copilot.

Stellt ein Agent eine Rückfrage, erscheint sie direkt in seinem Fenster und lässt sich mit einem Klick beantworten. Auf dem Board stehen Aufgaben als Zettel, die Agent Deck selbst an freie Sessions verteilt. Über Senden geht ein Auftrag an mehrere Sessions auf einmal, auch an die von Teamkollegen. Und wer eine Session zum Master macht, lässt sie andere Sessions starten, beauftragen und schließen, mit Protokoll, Ablaufzeit und Not-Aus.

Version 5.0 brachte im Dezember 2026 ein neues Design, ein neues Logo und Sessions, die sich bei Leerlauf schlafen legen und ihren Speicher freigeben. Seit 5.1 hat jede Claude-Session einen eigenen Browser neben dem Terminal: Der Agent klickt und tippt, du siehst zu und kannst jederzeit übernehmen. Version 5.2 zeigt 3D-Modelle und Spiele, an denen eine Session arbeitet, direkt daneben als Vorschau.

Mit Version 5.3 kam Agentic OS dazu. Du gibst ein Ziel ein, Agent Deck zerlegt es in Aufgaben, wählt für jede Claude oder Codex mit passendem Modell und lässt das Ergebnis vom jeweils anderen prüfen. Heraus kommt ein Branch, gemergt wird nie automatisch. Außerdem lassen sich Sessions vom eigenen zweiten Gerät hier weiterführen.

Der Quellcode ist privat. Den Installer gibt es im öffentlichen Release-Repo, Updates holt sich die App danach selbst. Aktuell ist Version 5.3.1.
