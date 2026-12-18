---
title: Agent Deck
summary: "Windows-Cockpit für Coding-Agenten: Claude Code, Codex, Gemini CLI, Grok, Antigravity und OpenCode parallel in Sessions, jede in ihrem eigenen Terminal und mit eigenem Account."
stack: ["Electron", "React", "TypeScript", "node-pty"]
role: Co-Creator, Produkt und Releases (Agent-Labs-Team)
download: https://github.com/clemensjl/agent-deck-releases/releases
image: /images/projects/agent-deck.jpg
imageAlt: "Agent Deck: eine Session stellt eine Zwischenfrage als klickbaren Dialog, links die Seitenleiste mit Demo-Projekten und Profilen."
category: agent-labs
order: 3
featured: true
flagship: 0
variant: stage
preview: agent-deck
facts:
  - { value: "5.1.2", label: "aktuelle Version" }
  - { value: "6", label: "Coding-Agenten" }
story:
  - title: "Ein Cockpit für alle Sessions"
    text: "Claude Code, Codex, Gemini CLI, Grok, Antigravity und OpenCode laufen nebeneinander, jede Session in einem echten Terminal und nach Projekt sortiert."
  - title: "Alle arbeiten gleichzeitig"
    text: "Jede Session hat ihr eigenes Account-Profil. Der Status zeigt auf einen Blick, wer arbeitet, wer fertig ist und wer wartet."
  - title: "Rückfragen gehen nicht mehr unter"
    text: "Braucht ein Agent eine Entscheidung, erscheint sie als klickbarer Dialog direkt im Fenster der Session. Fragt gerade eine andere, zeigt ein Hinweis oben rechts, wohin man springen muss."
  - title: "Ein Klick, und es geht weiter"
    text: "Die Antwort landet im Terminal, der Agent arbeitet weiter, und alle Sessions laufen wieder."
---

Wer mit mehreren Coding-Agenten gleichzeitig arbeitet, jongliert sonst ein Dutzend Terminalfenster und verliert den Faden, welcher Agent gerade worauf wartet. Agent Deck fasst das zusammen: jede Session in einem eigenen Pane, sortiert nach Projekt, alle gleichzeitig im Blick.

Jede Session läuft in einem echten PTY über node-pty und xterm.js: kein nachgebautes Terminal, sondern die CLI so, wie sie im Terminal auch laufen würde. Sessions bekommen getrennte Account-Profile, sodass mehrere Zugänge parallel nutzbar sind, ohne sich gegenseitig auszuloggen. Neben Claude Code laufen auch Codex, Gemini CLI, Grok, Antigravity und OpenCode als Agenten.

Dazu kommt, was im reinen Terminal fehlt: Rückfragen eines Agenten erscheinen inline im Terminal-Pane als klickbarer Dialog statt im Textstrom unterzugehen, Schritt-für-Schritt-Anleitungen landen in einer eigenen Ansicht, Projekte lassen sich über den GitHub-Device-Flow direkt anbinden, und ein Graph-Tab visualisiert den Wissensgraph der verknüpften Memory-Vault-Notizen zum aktiven Projekt. Updates kommen automatisch über einen getrennten Alpha- und Stable-Kanal.

Seit Version 3.4 gibt es den Master-Modus: Eine Session bekommt die Rolle Master und kann andere Sessions auflisten, in ihre Bildschirme sehen, ihnen Aufträge geben, neue starten und nicht mehr gebrauchte schließen. Ein Mensch vergibt die Rolle und nimmt sie wieder weg, alles dazwischen steht im Protokoll, und die Aufsicht hat einen Not-Aus. Dazu kommen eine Kontingent-Anzeige pro Profil mit dem gleitenden 5-Stunden-Fenster und dem 7-Tage-Fenster, ein Ideen-Tab, der Einfälle in den passenden Ordner des Memory-Vaults einsortiert, und eine geführte Einführung beim ersten Start.

Mit Version 4.4 wählt man Modell und Denkaufwand direkt beim Start, live aus dem, was die jeweilige CLI gerade anbietet. Veraltete Agent-CLIs aktualisiert Agent Deck beim Start selbst.

Seit Version 4.4.4 gibt es das Board: Aufgaben stehen als Zettel in den Spalten To do, Als Nächstes, Arbeitet, Offen und Fertig. Ein Master verteilt die Zettel selbst an freie Sessions oder startet neue, und die Phase wandert mit, sobald eine Session loslegt, nachfragt oder fertig ist. Die Kontingent-Anzeige zeigt alle Konten, auch ohne laufende Session.

Mit Version 4.5 kam Senden dazu: Ein Auftrag geht an eine oder mehrere Sessions, über agentcall auch an Sessions im Team, und zu jedem Versand zeigt ein Popup den Stand je Ziel. Version 5.0 vom 12. Dezember bringt ein neues Design mit Reitern oben statt der Seitenleiste, einem Startmenü und neuem Logo. Außerdem legen sich unbenutzte, verdeckte Claude-Sessions nach einer einstellbaren Zeit schlafen und geben ihren Speicher frei, ihr Verlauf bleibt erhalten.

Der Quellcode ist privat; der Installer und die Update-Metadaten liegen in einem öffentlichen Release-Repo. Aktuell bei Version 5.1.2.
