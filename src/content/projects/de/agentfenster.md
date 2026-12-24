---
title: agentfenster
summary: "Kontrollraum für Klick-Agenten unter Windows: der Agent arbeitet auf einem unsichtbaren zweiten Desktop, live beobachtbar und jederzeit übernehmbar."
stack: ["Python", "Win32", "MCP", "ConPTY"]
role: Mitentwicklung im Zweierteam
repo: https://github.com/agentlabs-at/agentfenster-mcp
live: https://agentfenster.com
image: /images/projects/agentfenster.jpg
imageAlt: "agentfenster: Livestream des Agent-Desktops, der ein Kundenformular ausfüllt, daneben das Aktivitätsprotokoll."
category: agent-labs
order: 5
featured: false
flagship: 1
variant: stage
preview: agentfenster
facts:
  - { value: "2.800", label: "Commits" }
  - { value: "14", label: "MCP-Werkzeuge" }
  - { value: "6", label: "Desktops maximal parallel" }
story:
  - title: "Ein Kontrollraum statt einer Cloud-VM"
    text: "Der Agent arbeitet auf einem zweiten, unsichtbaren Windows-Desktop in der eigenen Sitzung. Gleiche Logins, gleiche Cookies, und der Bildschirm bleibt frei."
  - title: "Zusehen, während er klickt"
    text: "Im Fenster läuft der Livestream des Agent-Desktops. Jeder Klick und jede Eingabe landet im Aktivitätsprotokoll."
  - title: "Mehrere Agenten, ein Blick"
    text: "Jeder Agent bekommt seinen eigenen unsichtbaren Desktop. Eine Übersicht zeigt alle offenen Läufe, die eigene Maus und die eigenen Fenster bleiben unberührt."
  - title: "Jeder Lauf bleibt als Film"
    text: "Recordings hält jeden Lauf fest. Auf der Zeitleiste lässt er sich Schritt für Schritt abspielen, und ein gelungener Lauf läuft ohne Modellaufruf erneut ab."
---

GUI-Agenten unter Windows lassen einem bisher zwei schlechte Optionen: Entweder der Agent übernimmt Bildschirm und Maus, oder er sitzt in einer Cloud-VM, in der keine Logins, Cookies, kein VPN und keine Zwei-Faktor-Codes existieren. agentfenster macht weder das eine noch das andere.

Es legt einen zweiten Win32-Desktop innerhalb der laufenden Windows-Sitzung an: gleicher Benutzer, gleiche Zugangsdaten, gleiche Browser-Cookies. Der Desktop wird nie angezeigt, also kann der Agent den Vordergrund nicht an sich reißen; man sieht ihn als Livestream im Fenster und greift ein, wann man will. Bis zu sechs solcher Desktops laufen nebeneinander.

Der zweite Punkt ist die Ehrlichkeit: Jede Aktion wird danach gegen den Fensterzustand geprüft. Hat sich nichts verändert, gilt der Schritt als fehlgeschlagen, nicht als stiller Erfolg, den man drei Tage später bemerkt.

Hat ein Lauf sein Ziel erreicht, wird daraus ein Skill. agentfenster spielt ihn beim nächsten Mal ohne Modell nach, was ihn kostenlos und reproduzierbar macht. Passt ein Schritt nicht mehr, übernimmt das Modell genau dort. Für Webseiten hat der Agent einen eigenen, angemeldeten Browser, und jede Aktion darin wird aus der Seite zurückgelesen. Jeder Lauf lässt sich als Film mit Zeitleiste abspielen und als MP4 exportieren. Zugangsdaten liegen im Windows Credential Manager, das Modell sieht nur einen Platzhalter; Kaufen, Registrieren, Senden, Löschen und Installieren haben je einen eigenen Schalter, und Kaufen ist ab Werk aus.

Claude Code und Codex steuern den Desktop über den mitgelieferten MCP-Server mit 14 Werkzeugen. Das Projekt steht vor dem Start und wird in einer kleinen Gruppe getestet, auf agentfenster.com gibt es eine Warteliste; öffentlich sind die MCP-Dokumentation und die Produktseite, der Anwendungscode bleibt geschlossen.
