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

Der Kern ist in Rust geschrieben. Er lädt jede Vanilla-Version herunter, startet Fabric, Quilt, Legacy Fabric, Forge und NeoForge und spielt Modrinth-Modpacks (.mrpack) samt Updates ein. Dazu gibt es eine Desktop-App (Version 0.3.0) mit Instanzen, Live-Log, Einstellungen und einer Verwaltung für Mods und Modpacks. Die Anmeldung mit dem Microsoft-Konto ist gebaut, funktioniert aber erst, wenn Mojang die App freigibt.

Bei der Performance stellt der Launcher Speicher und Garbage Collector automatisch ein, dazu die Prozess-Priorität. Für Instanzen mit Mod-Loader gibt es drei Profile (Vanilla, Balanced, Max FPS), die vorab zeigen, welche Mods sie installieren. Mit `hengst bench` und einem eigenen Begleit-Mod habe ich auf einem PC gemessen: Die Profile kosten keine FPS und bringen etwas, auf Fabric 1.21.11 von 914 auf 1061 im kleinen Fenster mit leichter Szene. Was das in einer schweren Szene bringt, ist nicht gemessen.

Status: pre-alpha, nur Windows, lizenziert unter GPL-3.0. Kein offizielles Minecraft-Produkt.
