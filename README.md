# Firefly

**Chapter 1: The Human Element** is an offline-first, single-player 3D cybersecurity serious game built for Windows desktop as a **solo Final Year Project** (BS Information Technology). *(Original development name: Firefly: Day Zero.)*

The player steps into the role of a recent graduate searching for employment and starting work at **Orion Stack**, a fictional technology company. Through 10 connected missions set across Home and Office 3D environments, the game teaches practical defensive habits around everyday digital and physical decisions: **investigate, verify, and decide before acting.**

## Key Features
- **Two Explorable 3D Environments:** First-person Home and Orion Stack Office scenes built with Three.js (combining procedural geometry and imported `.glb` models), collision handling, and contextual interaction prompts.
- **10 Connected Missions:** JSON-driven narrative scenarios (`src/data/missions/`) integrated with JavaScript mission, evidence, and consequence systems.
- **Virtual Personal & Workplace Desktops:** Simulated Mail, Messages, Browser, Job Portal, Files, Internal Chat, Secure Send, and generated personal documents (no real external accounts, payments, or network access).
- **Concept B HUD & Integrated Comms:** Dark cyan-accented HUD displaying mission objectives, Evidence & Tasks, Case Archive, day/time (`~2 real seconds = 1 in-game minute`), vitals (`Money` starting at `$500`, `Focus`, `Stress`, `Energy`, `Hunger`, `Hydration`), and a rolling 15-entry Comms panel featuring 5 character portraits (`Afaq`, `Haseeb`, `Uzma`, `Bilal`, `Imran`).
- **Cybersecurity Library & Self-Tests:** 10 technical topics, each with 4 structured learning sections (40 total) and 3 multiple-choice questions (30 total), awarding `+5` confidence per completed topic and `+10` per passed self-test (up to `150` confidence points).
- **Consequences & Final Skill Report:** Immediate and delayed simulated consequences (`consequenceQueue.js`), conditional NPC reputation reactions, and an end-of-chapter report summarizing performance across 8 defensive categories.
- **Local Save/Load & Developer Tools:** IndexedDB persistence (`saveManager.js`), 3 difficulty modes (`Guided`, `Standard`, `Realistic`), and a hidden 4-tab Developer Debug Console (`Overview`, `Player`, `Missions`, `Testing`) for testing and examiner demonstrations.

## Chapter 1 Mission Register
| # | Mission Title | Setting |
| :--- | :--- | :--- |
| 01 | Your Application | Home |
| 02 | A Message from Recruitment | Home |
| 03 | One More Requirement | Home |
| 04 | First Day Inbox | Office |
| 05 | A Request from Upstairs | Office |
| 06 | By the Printer | Office |
| 07 | Bilal's File | Office |
| 08 | Updated Payment Details | Office |
| 09 | An Incoming Call | Office |
| 10 | At the Entrance | Office |

## Tech Stack
- **Desktop Runtime:** Electron (`^30.0.0`), `electron-builder` (`^26.15.3`)
- **3D Rendering:** Three.js (`^0.164.0`)
- **Frontend & State:** HTML, CSS, Vanilla JavaScript (ES Modules), JSON mission definitions, IndexedDB
- **Constraints:** Completely offline-first; no backend server, cloud auth, live email/SMS/banking, or real malware execution.

## Project Structure
```text
firefly/
|-- assets/              # Audio, 3D models, portraits, and textures
|-- docs/                # AGENTS.md and Game Design Document (GDD)
|-- src/
|   |-- audio/           # Audio helpers
|   |-- core/            # gameState, missionManager, consequenceQueue, saveManager, timeManager, finalReportManager
|   |-- data/            # missions/ (01-10 JSON) and libraryTopics.js
|   |-- player/          # First-person controller
|   |-- scenes/          # Home and Office 3D scenes
|   |-- ui/              # Concept B HUD, simulated apps, Library UI, Debug Console
|   `-- renderer.js
|-- styles/              # Stylesheets
|-- CREDITS.md           # Asset credits and attribution register
|-- index.html
|-- main.js              # Electron main process
`-- package.json