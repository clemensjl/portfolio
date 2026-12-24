---
title: agentfenster
summary: "A control room for agents that click through Windows apps: the agent works on an invisible second desktop that you can watch live and take over at any time."
stack: ["Python", "Win32", "MCP", "ConPTY"]
role: Co-developer in a team of two
repo: https://github.com/agentlabs-at/agentfenster-mcp
live: https://agentfenster.com
image: /images/projects/agentfenster.jpg
imageAlt: "agentfenster: live view of the agent desktop filling in a customer form, with the activity log next to it."
category: agent-labs
order: 5
featured: false
flagship: 1
variant: stage
preview: agentfenster
facts:
  - { value: "2,800", label: "commits" }
  - { value: "14", label: "MCP tools" }
  - { value: "6", label: "parallel desktops, max" }
story:
  - title: "A control room instead of a cloud VM"
    text: "The agent works on a second, invisible Windows desktop inside your own session. Same logins, same cookies, and your screen stays free for you."
  - title: "Watch it click"
    text: "The window shows a live stream of the agent desktop. Every click and every keystroke goes into the activity log."
  - title: "Several agents, one view"
    text: "Each agent gets its own invisible desktop. One overview shows every open run, and your own mouse and windows stay untouched."
  - title: "Every run saved as a film"
    text: "Recordings keeps every run. You can step through it on the timeline, and a successful run replays without a single model call."
---

GUI agents on Windows have left you with two bad options so far. Either the agent takes over your screen and mouse, or it runs in a cloud VM that has none of your logins, cookies, VPN or two-factor codes. agentfenster does neither.

It creates a second Win32 desktop inside your running Windows session: same user, same credentials, same browser cookies. That desktop is never shown on screen, so the agent cannot steal focus from you. You watch it as a live stream in the window and step in whenever you like. Up to six of these desktops run side by side.

The second point is honesty. After every action, agentfenster checks the window state. If nothing changed, the step counts as failed, not as a silent success you only notice three days later.

Once a run has reached its goal, it becomes a skill. Next time, agentfenster replays it without any model at all, which makes it free and reproducible. If a step no longer fits, the model takes over at exactly that point. For websites, the agent has its own signed-in browser, and every action in it is read back from the page. Every run can be played back as a film with a timeline and exported as MP4. Credentials stay in the Windows Credential Manager, and the model only ever sees a placeholder. Buying, signing up, sending, deleting and installing each have their own switch, and buying is off out of the box.

Claude Code and Codex control the desktop through the bundled MCP server with 14 tools. The project has not launched yet. A small group is testing it, and agentfenster.com has a waitlist. The MCP documentation and the product page are public, while the application code stays closed.
