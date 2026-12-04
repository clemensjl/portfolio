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

The core is written in Rust. It downloads any vanilla version, launches Fabric, Quilt, Forge and NeoForge, and installs Modrinth modpacks (.mrpack) including updates. There is now a desktop app with instances, a live log, settings and a manager for mods and modpacks. Signing in with a Microsoft account is built, but it only works once Mojang approves the app.

The current focus is performance: the launcher sets memory and the garbage collector on its own, along with process priority and GPU choice. `hengst bench` and a small companion mod measure how many FPS that actually gains.

Status: pre-alpha, Windows only, licensed under GPL-3.0. Not an official Minecraft product.
