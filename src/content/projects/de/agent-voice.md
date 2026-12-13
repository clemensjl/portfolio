---
title: agent-voice
summary: "Diktieren in jedes Windows-Programm: Strg+Leertaste halten, sprechen, loslassen, und der Text steht im aktiven Fenster. Die Erkennung läuft lokal auf der eigenen Grafikkarte und lernt die eigenen Wörter."
stack: ["Tauri", "Rust", "React", "TypeScript"]
role: Entwicklung im Team mit Philipp, aufbauend auf dem quelloffenen Handy
category: agent-labs
order: 17
featured: false
---
agent-voice ist das Diktier-Programm von Agent Labs, dem Werkzeug-Set, das ich mit Philipp und Raphael baue. Man hält Strg+Leertaste, spricht, lässt los, und der Text landet in dem Fenster, in dem man gerade arbeitet: Terminal, Chat, Mail oder Editor. Erkannt wird auf dem eigenen Rechner mit Qwen3-ASR auf der Grafikkarte. Nach außen geht Text nur, wenn man es selbst anstößt.

Das Programm kennt seine Ziele. Eine kleine Markierung zeigt, wohin der Text geht, etwa Terminal, Claude Code oder WhatsApp. Sagt man am Ende „und abschicken", drückt es Enter, aber nur in Terminals und nie in Chats oder Mails. Die eigenen Wörter und die Fachbegriffe der jeweiligen App gehen als Vokabular an das Modell, und jede Korrektur, die man macht, wird zur Regel, sofern sie bei einer Messung an echten Aufnahmen die Fehlerquote nicht verschlechtert. Mit einer zweiten Tastenkombination lässt sich der Text von Claude nachbessern, begrenzt auf Erkennungsfehler und mit einem Limit, wie viel sich ändern darf.

Dazu gibt es eine geführte Kalibrierung: etwa zehn Minuten Text vorlesen, danach zeigt agent-voice die Fehlerquote vor und nach dem Lernen und behält nur, was messbar hilft. Seit Version 1.5 holt sich das Programm Erkennungs- und Sprachmodelle aus einem signierten Modellkatalog und kann bis zu vier Erkennungsmodelle an den eigenen Aufnahmen vergleichen.

Gebaut ist es mit Tauri, also Rust im Hintergrund und eine Oberfläche in React. Es ist ein Fork von Handy, einem quelloffenen Diktier-Programm von CJ Pais unter MIT-Lizenz, das die Aufnahme und das Einfügen liefert. Alles Weitere ist von uns dazugekommen. Von mir stammen unter anderem der Modellkatalog mit der Seite zum Vergleichen von Modellen, die Erweiterung der Kalibrierung in mehreren Runden und das Redesign im Dezember. Ein Großteil der übrigen Arbeit kommt von Philipp.

Stand: Version 1.5.0, eine Beta für Freunde. Der Installer ist noch nicht signiert, deshalb fragt Windows SmartScreen einmal nach. Audio, Verläufe und Korrekturen bleiben auf dem eigenen Rechner, Telemetrie gibt es keine. Der Quellcode ist privat.
