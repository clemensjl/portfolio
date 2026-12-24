---
title: Agent Deck
summary: "A Windows cockpit for coding agents: run Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor and Copilot side by side, each session in its own terminal with its own account."
stack: ["Electron", "React", "TypeScript", "node-pty"]
role: Co-creator, product and releases (Agent Labs team)
download: https://github.com/agentlabs-at/agent-deck-releases/releases
image: /images/projects/agent-deck.jpg
imageAlt: "Agent Deck: a session asks a question through a clickable dialog, with the sidebar of demo projects and profiles on the left."
category: agent-labs
order: 3
featured: true
flagship: 0
variant: stage
preview: agent-deck
facts:
  - { value: "5.3.1", label: "current version" }
  - { value: "7", label: "coding agents" }
story:
  - title: "One cockpit for every session"
    text: "Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor and Copilot run side by side, each session in a real terminal and grouped by project."
  - title: "All of them work at once"
    text: "Every session has its own account profile. The status shows at a glance which ones are working, done or waiting."
  - title: "Questions stop getting buried"
    text: "When an agent needs a decision, it pops up as a clickable dialog inside that session. If a different session is asking, a notice in the top right tells you where to go."
  - title: "One click and it keeps going"
    text: "Your answer goes to the terminal, the agent carries on, and every session is running again."
---

Running several coding agents at once usually means juggling a dozen terminal windows and losing track of which agent is waiting for what. Agent Deck brings it all into one place: every session in its own pane, grouped by project, all visible at the same time.

Each session runs in a real PTY through node-pty and xterm.js, so the CLI behaves exactly as it would in a shell. Separate account profiles keep several logins open in parallel without signing each other out, and a usage display shows how much of its limit each account has left. Agent Deck supports Claude Code, Codex, Antigravity, Grok, OpenCode, Cursor and Copilot.

When an agent asks a question, it appears right in that session's window and takes one click to answer. The board holds tasks as cards, which Agent Deck hands to free sessions by itself. Send delivers one task to several sessions at once, including those of teammates. And if you make a session the master, it can start other sessions, give them tasks and close them, with a log, a time limit and an emergency stop.

Version 5.0 brought a new design in December 2026, a new logo and idle sessions that go to sleep and free their memory. Since 5.1, every Claude session has its own browser next to the terminal: the agent clicks and types, you watch and can take over at any time. Version 5.2 previews the 3D models and games a session is working on right beside it.

Version 5.3 added Agentic OS. You enter a goal, Agent Deck splits it into tasks, picks Claude or Codex with a suitable model for each one and has the other check the result. You get a branch, and nothing is ever merged automatically. You can also pick up sessions from your own second device here.

The source code is private. The installer is in the public release repository, and the app updates itself from there. The current version is 5.3.1.
