// Rechtsseiten (Impressum, Datenschutz). Bei leerem WOHNORT werden die Seiten nicht gebaut.
// Clemens muss liefern, dann hier eintragen und Footer-Link freischalten.

// Wohnort, von Clemens am 04.12. freigegeben (nur Ort, keine Strasse). § 5 Abs 1 Z 2 ECG verlangt eigentlich die geografische Anschrift: offene Rechtsfrage.
export const WOHNORT: string = 'Grafenstein';

// Gesetzliche Vertretung (Eltern), falls genannt werden soll, z. B. "Vor- und Nachname der Obsorgeberechtigten". Leer = keine Zeile.
export const VERTRETUNG = '';

export const LEGAL_READY = WOHNORT !== '';

// Stand der Texte, in beiden Seiten angezeigt.
export const LEGAL_STAND = '2026-12-04';
