---
title: Soul Codes App
summary: "Paid client work (engineering case study) for Ilse Grabner / Elite Leaders: Node.js/SQLite/Docker web app featuring magic-link auth, automated Digistore24 provisioning, double opt-in, cookie-free analytics, 5-language i18n and LLM cost caps."
stack: ["JavaScript", "Node.js", "SQLite", "Docker"]
role: Paid client project (IT technician in a team)
live: https://soulcodes.app
image: /images/projects/soul-codes.jpg
imageAlt: "Soul Codes App: interface of a production web app with multi-language support and automated access."
category: client
order: 2
featured: false
preview: soul-codes
facts:
  - { value: "5", label: "languages (i18n)" }
  - { value: "0", label: "npm dependencies on server" }
story:
  - title: "Four inputs, eight systems"
    text: "Name, birth date, birth time and birthplace are all it needs. From these the app calculates Human Design, numerology, astrology, astrocartography, Chinese metaphysics, Kabbalah, Maya and the Celtic tree horoscope."
  - title: "Eight systems in one app"
    text: "Numerology, Chinese metaphysics, astrology, Human Design, Kabbalah, Nine Star Ki, Maya and astrocartography sit side by side, each with its own section in the reading."
  - title: "Your own lines on the world map"
    text: "Astrocartography draws the MC, IC, AC and DC lines of every planet on the map, marks the birthplace and shows where several lines cross."
  - title: "Reading, planner and business view"
    text: "Besides the report there is a daily view, a planner with a monthly chart, a business view and a PDF to take along. Everything is calculated in the browser, and the interface comes in five languages."
---

The Soul Codes App is a paid client project for Ilse Grabner (School of motivation & happiness / Elite Leaders), live at soulcodes.app since 15 September 2026. The focus of this entry is the engineering of a production web app rather than the subject matter of the product itself.

In front of a browser-based frontend sits a lean Node.js server with zero npm dependencies, using SQLite for accounts and packages and running in Docker behind Caddy. Access is sold in packages through Digistore24.

My work in the team focused on operations, authentication, internationalisation and delivery: passwordless magic-link sign-in, automatic account provisioning via Digistore24 webhooks, double opt-in flow, transactional email through Brevo and Resend, cookie-free visitor analytics and partner promo codes. I also handled the Spanish, Portuguese and French versions, map rendering fixes, structured data/sitemap/IndexNow SEO setup and a daily per-account cost cap for the integrated AI chat.

In late October the interface was reworked over five rounds, including a multi-page PDF export and a new app icon.
