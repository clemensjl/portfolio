---
title: Hengst Client
summary: "Quelloffener Launcher für Minecraft: Java Edition mit aufgeräumter Oberfläche, maximalen FPS auf jeder Version und Mods aus Modrinth und CurseForge."
stack: ["Rust"]
repo: https://github.com/clemensjl/hengst-client
image: /images/projects/hengst-client.png
category: apps
order: 13
---

Hengst Client ist ein Launcher für Minecraft: Java Edition. Er soll jede Spielversion mit möglichst hohen FPS starten und Mods sowie Modpacks direkt aus Modrinth und CurseForge einbinden, ohne die Werbung und Umwege, die viele Launcher mitbringen.

Der Kern ist in Rust geschrieben. Er lädt jede Vanilla-Version herunter, startet Fabric, Quilt, Forge und NeoForge und spielt Modrinth-Modpacks (.mrpack) samt Updates ein. Dazu gibt es inzwischen eine Desktop-App mit Instanzen, Live-Log, Einstellungen und einer Verwaltung für Mods und Modpacks. Die Anmeldung mit dem Microsoft-Konto ist gebaut, funktioniert aber erst, wenn Mojang die App freigibt.

Gerade in Arbeit ist die Performance: Speicher und Garbage Collector stellt der Launcher automatisch ein, dazu Prozess-Priorität und Grafikkarten-Wahl. Mit `hengst bench` und einem eigenen Begleit-Mod lässt sich messen, was das an FPS bringt.

Status: pre-alpha, nur Windows, lizenziert unter GPL-3.0. Kein offizielles Minecraft-Produkt.
