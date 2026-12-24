---
title: agent-voice
summary: "Dictation into any Windows program: hold a shortcut, speak, let go, and the text lands in the active window. Recognition runs locally on your own graphics card and learns your words."
stack: ["Tauri", "Rust", "React", "TypeScript"]
role: Development in a team with Philipp, built on the open-source Handy
category: agent-labs
order: 17
featured: false
---
agent-voice is the dictation program in Agent Labs, the toolset I build with Philipp and Raphael. You hold a shortcut, speak, let go, and the text lands in whatever window you are working in: a terminal, a chat, a mail or an editor. Recognition runs on your own machine with Qwen3-ASR on the graphics card. Text only leaves it when you trigger that yourself.

The program knows where its text is going. A small chip shows the target, for example a terminal, Claude Code or WhatsApp. Say "and send" at the end and it presses Enter, but only in terminals, never in chats or mail. Your own words and the vocabulary of the app you are dictating into go to the model as hints, and every correction you make becomes a rule, as long as a test on real recordings shows it does not raise the error rate. If you like, Claude polishes the text, limited to recognition errors and with a cap on how much it may change.

There is also a guided calibration: read about ten minutes of text aloud, and agent-voice shows the error rate before and after learning and keeps only what measurably helps. Since version 1.5 the program pulls recognition and language models from a signed model catalog and can compare up to four recognition models on your own recordings.

It is built with Tauri, which means Rust in the background and a React interface. It is a fork of Handy, an open-source dictation program by CJ Pais under the MIT license, which provides the recording and the text insertion. Everything else was added by us. My parts include the model catalog with the page for comparing models, extending the calibration over several rounds and the December redesign, which ships with the next version. A large share of the rest comes from Philipp.

Status: version 1.5.0, a beta for friends. The installer is not signed yet, so Windows SmartScreen asks once. Audio, history and corrections stay on your own machine, and there is no telemetry. The source code is private.
