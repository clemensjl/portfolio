---
title: Soul Codes App
summary: "Web-App für Elite Leaders: aus Name, Geburtsdatum, Uhrzeit und Ort entsteht eine Auswertung über acht Systeme, von Human Design bis Astrocartographie, in fünf Sprachen."
stack: ["JavaScript", "Node.js", "SQLite", "Docker"]
role: Kundenprojekt, Entwicklung im Team
live: https://soulcodes.app
image: /images/projects/soul-codes.jpg
imageAlt: "Soul Codes App: Auswertung einer Demo-Person mit den Bereichen Human Design, Numerologie, Astrologie, Astrocartographie, chinesische Metaphysik, Kabbala, Maya und keltisches Baumhoroskop."
category: client
order: 2
featured: true
flagship: 3
variant: stage
preview: soul-codes
facts:
  - { value: "8", label: "Systeme" }
  - { value: "5", label: "Sprachen" }
story:
  - title: "Vier Angaben, acht Systeme"
    text: "Name, Geburtsdatum, Uhrzeit und Ort genügen. Daraus rechnet die App Human Design, Numerologie, Astrologie, Astrocartographie, chinesische Metaphysik, Kabbala, Maya und das keltische Baumhoroskop."
  - title: "Acht Systeme in einer App"
    text: "Numerologie, chinesische Metaphysik, Astrologie, Human Design, Kabbala, Nine Star Ki, Maya und Astrocartographie stehen nebeneinander, jedes mit eigenem Bereich in der Auswertung."
  - title: "Die eigenen Linien auf der Weltkarte"
    text: "Die Astrocartographie legt für jeden Planeten MC, IC, AC und DC über die Karte, markiert den Geburtsort und zeigt, wo sich mehrere Linien kreuzen."
  - title: "Ein Bauplan fürs eigene Business"
    text: "Aus der Auswertung werden konkrete Hinweise: wie man am besten arbeitet, wann ein Launch passt, welche Tage Rückenwind haben und wo auf der Welt die eigenen Linien verlaufen. Gerechnet wird im Browser, die Geburtsdaten bleiben auf dem Gerät, in fünf Sprachen."
---

Die Soul Codes App ist das Produkt von Elite Leaders: eine Beratungs-App, die aus wenigen Geburtsangaben einen ausführlichen Report über acht Systeme erstellt. Seit dem Start am 15. September 2026 läuft sie auf soulcodes.app, der Zugang wird in Paketen über Digistore24 verkauft.

Die Auswertung selbst ist eine einzige, sehr große Web-Datei, die alles im Browser berechnet. Planetenpositionen kommen aus astronomy-engine, die Deutungstexte liegen als Textbanken in der App. Davor steht ein schlanker Node.js-Server ohne npm-Abhängigkeiten, mit SQLite für Konten und Pakete, betrieben in Docker hinter Caddy.

Ich arbeite im Team mit an der App und am Server. Von mir stammen unter anderem die spanische, portugiesische und französische Fassung mit allen Deutungsbanken, Korrekturen an der Astrocartographie-Karte und die Suchmaschinen-Anbindung der Startseite mit strukturierten Daten, Sitemap und IndexNow.

Ende Oktober habe ich die Oberfläche der App in fünf Runden neu gestaltet: Eingabeformular, Bericht, Sprachwahl und Zusatzmodule, dazu ein PDF-Report im Kapitel-Stil mit Deckblatt und einer Trennseite pro System sowie ein neues App-Icon.

Im November ist die App weiter gewachsen: Sophia, eine KI-Assistentin, beantwortet Fragen zur eigenen Auswertung in jeder der fünf Sprachen, mit einer festen Kostengrenze pro Konto und Tag. Dazu kamen ein täglicher Numerologie-Bereich, ein Planer mit Monatschart, ein Namensgeber, ein Partner-Vergleich und eine Business Suite für Kursteilnehmer.
