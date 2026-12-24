---
title: Hengst Client
summary: "An open-source launcher for Minecraft: Java Edition with a clean interface, maximum FPS on any version and mods from Modrinth and CurseForge."
stack: ["Rust"]
repo: https://github.com/clemensjl/hengst-client
image: /images/projects/hengst-client.png
category: apps
order: 13
---

Hengst Client is a launcher for Minecraft: Java Edition. The goal is to start any game version at the highest possible FPS and to pull in mods and modpacks straight from Modrinth and CurseForge, without the ads and detours that come with many launchers.

The core is written in Rust. It downloads any vanilla version, launches Fabric, Quilt, Legacy Fabric, Forge and NeoForge, and installs Modrinth modpacks (.mrpack) including updates. There is a desktop app (version 0.3.0) with instances, a live log, settings and a manager for mods and modpacks. Signing in with a Microsoft account is built, but it only works once Mojang approves the app.

On performance, the launcher sets memory and the garbage collector on its own, along with process priority. Instances with a mod loader get three profiles (Vanilla, Balanced, Max FPS) that show up front which mods they will install. With `hengst bench` and a small companion mod I measured on one PC: the profiles cost no FPS and gain some, on Fabric 1.21.11 from 914 to 1061 in a small window with a light scene. What they gain in a heavy scene has not been measured.

Status: pre-alpha, Windows only, licensed under GPL-3.0. Not an official Minecraft product.
