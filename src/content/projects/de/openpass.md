---
title: OpenPass
summary: Lokaler, ende-zu-ende-verschlüsselter Passwort-Manager mit eigenem Sync-Server, AGPL-lizenziert, selbst gehostet, in früher Alpha.
stack: ["Rust", "SQLite", "TypeScript", "Tauri"]
role: Eigenentwicklung
image: /images/projects/openpass.png
category: apps
order: 6
featured: false
---

Passwort-Manager sind die eine Anwendung, bei der man dem Anbieter am meisten vertrauen muss und am wenigsten nachsehen kann. OpenPass dreht das um: Der Tresor wird auf dem Gerät verschlüsselt, der Server sieht nur Blobs, und der Server ist ein einzelnes Rust-Binary, das man selbst betreibt. Gedacht ist ein Raspberry Pi mit Docker Compose; das habe ich auf einem Pi noch nicht ausprobiert.

Der Kern ist die Kryptografie: Argon2id für die Schlüsselableitung, XChaCha20-Poly1305 für den Tresor, ed25519 für Signaturen, jeweils gegen feste Testvektoren geprüft. Die Synchronisation arbeitet mit Vektor-Uhren und unveränderlichen Revisionen: ein Konflikt überschreibt nichts, sondern behält beide Stände.

Drumherum liegt ein Monorepo: eine PWA als Weboberfläche, eine Desktop-App über Tauri, eine Browser-Erweiterung für Chrome und Firefox, die nur nach ausdrücklichem Befehl und exakter Origin-Prüfung ausfüllt, dazu Generator für Passwörter und Passphrasen sowie ein eingebauter TOTP/HOTP-Authenticator. Backups sind HMAC-signiert, unsignierte werden abgelehnt.

Seit November gibt es einen Android-Client mit Sync und Autofill, einen ersten Passkey-Kern, der auch in der Browser-Erweiterung als experimenteller Passkey-Anbieter läuft, und verschlüsselte Backups mit geprüfter Wiederherstellung.

Das Projekt nennt sich bewusst nicht 1.0 und steht bei 0.1.0-alpha.1. Sharing und ein fertiger Passkey-Anbieter fehlen noch, und ohne unabhängiges Sicherheitsaudit sollte OpenPass nicht die einzige Kopie echter Zugangsdaten sein. Bis dahin bleibt es ein Lernprojekt, das lokal läuft; nichts davon ist bisher veröffentlicht.
