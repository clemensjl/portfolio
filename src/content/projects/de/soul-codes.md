---
title: Soul Codes App
summary: "Bezahlte Kundenarbeit (Engineering-Case-Study) für Ilse Grabner / Elite Leaders: Node.js/SQLite/Docker-Web-App mit Magic-Link-Auth, automatischem Digistore24-Provisioning, Double-Opt-in, cookie-freier Analytics, 5-Sprachen-i18n und KI-Kostenlimit."
stack: ["JavaScript", "Node.js", "SQLite", "Docker"]
role: Bezahltes Kundenprojekt (IT-Techniker im Team)
live: https://soulcodes.app
image: /images/projects/soul-codes.jpg
imageAlt: "Soul Codes App: Oberfläche einer produktiven Web-App mit Mehrsprachigkeit und automatisiertem Zugang."
category: client
order: 2
featured: false
preview: soul-codes
facts:
  - { value: "5", label: "Sprachen (i18n)" }
  - { value: "0", label: "npm-Abhängigkeiten im Server" }
story:
  - title: "Vier Angaben, acht Systeme"
    text: "Name, Geburtsdatum, Uhrzeit und Ort genügen. Daraus rechnet die App Human Design, Numerologie, Astrologie, Astrocartographie, chinesische Metaphysik, Kabbala, Maya und das keltische Baumhoroskop."
  - title: "Acht Systeme in einer App"
    text: "Numerologie, chinesische Metaphysik, Astrologie, Human Design, Kabbala, Nine Star Ki, Maya und Astrocartographie stehen nebeneinander, jedes mit eigenem Bereich in der Auswertung."
  - title: "Die eigenen Linien auf der Weltkarte"
    text: "Die Astrocartographie legt für jeden Planeten MC, IC, AC und DC über die Karte, markiert den Geburtsort und zeigt, wo sich mehrere Linien kreuzen."
  - title: "Auswertung, Planer und Business-Ansicht"
    text: "Neben dem Bericht gibt es eine Tagesansicht, einen Planer mit Monatschart, eine Business-Ansicht und das PDF zum Mitnehmen. Berechnet wird im Browser, die Oberfläche gibt es in fünf Sprachen."
---

Die Soul Codes App ist ein bezahltes Kundenprojekt für Ilse Grabner (School of motivation & happiness / Elite Leaders), live seit dem 15. September 2026 auf soulcodes.app. Für mich steht hier die technische Umsetzung einer produktiven Web-App im Vordergrund, nicht das inhaltliche Produktkonzept.

Vor einem browserseitigen Frontend steht ein schlanker Node.js-Server ohne npm-Abhängigkeiten mit SQLite für Konten und Pakete, betrieben in Docker hinter Caddy. Der Zugang wird in Paketen über Digistore24 verkauft.

Mein Schwerpunkt im Team lag auf Betrieb, Sicherheit, Internationalisierung und Auslieferung: passwortlose Anmeldung per Magic-Link, automatische Kontenerstellung nach dem Kauf via Digistore24-Webhooks, Double-Opt-in-Fluss, Zugangsmails über Brevo und Resend, cookie-freie Besucheranalyse sowie Promocodes für Partnerinnen. Dazu kamen die spanische, portugiesische und französische Fassung, Korrekturen an der Kartenansicht, strukturierte Daten/Sitemap/IndexNow für die Suche und ein tägliches Kostenlimit pro Konto für den integrierten KI-Chat.

Ende Oktober wurde die Oberfläche in fünf Runden überarbeitet, inklusive mehrseitigem PDF-Export und neuem App-Icon.
