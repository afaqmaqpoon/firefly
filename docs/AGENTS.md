# AGENTS.md

## Project

**Name:** Firefly 
**Chapter:**  The Human Element 
**Type:** Offline-first, single-player, three-dimensional cybersecurity serious game  
**Primary target:** Windows desktop  
**Fictional organization:** Orion Stack

The game teaches defensive cybersecurity awareness through a graduate's progression from job searching to workplace responsibilities.

Chapter 1 contains ten connected cybersecurity missions set in Home and Office environments.

## Technology Stack

Use:

- Electron
- Three.js
- HTML
- CSS
- Vanilla JavaScript
- ES Modules
- IndexedDB for local save data
- Local JSON mission definitions
- Local 3D and media assets

Do not introduce without explicit approval:

- React, Vue, or Angular
- TypeScript
- Backend servers or cloud dependencies
- Mandatory online authentication
- Real email, SMS, telephone, or banking connections
- Real malware execution or offensive security tooling

Preserve the existing Electron and Three.js architecture.

## Current Game Scope

The implemented design includes:

- Main Menu, New Game, Continue, and Pause Menu
- Home and Office 3D scenes
- First-person player movement
- Collision and hotspot interactions
- Ten cybersecurity missions
- Mission evidence and progress tracking
- Immediate and delayed consequences
- Focus and Stress systems
- Money, Energy, Hunger, and Hydration
- In-game time and sleep or recovery activities
- Reputation and character reactions
- Personal and workplace virtual desktops
- Simulated Mail, Messages, Browser, Job Portal, Files, and workplace tools
- Simulated personal documents
- Secure Send decision interface
- Concept B HUD
- Integrated Comms notifications
- Character portraits
- Cybersecurity Library and self-tests
- Final Skill Report
- Four-tab Developer Debug Console
- Local save/load functionality

The project is limited to Chapter 1. Do not add Chapter 2 gameplay unless explicitly requested.

## Missions

Preserve the ten mission identifiers and progression order.

1. Your Application
2. A Message from Recruitment
3. One More Requirement
4. First Day Inbox
5. A Request from Upstairs
6. By the Printer
7. Bilal's File
8. Updated Payment Details
9. An Incoming Call
10. At the Entrance

These are player-facing mission titles.

The related cybersecurity topics may use explicit technical names in the Library and academic documentation.

Do not expose safe or unsafe outcomes through mission titles, objectives, or choice labels before the player makes a decision.

## Scene and UI Preservation

Existing visual arrangements have been manually refined.

Do not change the following unless specifically requested:

- Room geometry
- Furniture positions, rotations, or scaling
- Door positions and opening behavior
- Spawn points
- Player and camera parameters
- Collision boundaries
- Scene lighting and colors
- HUD panel placement and dimensions
- Existing interface spacing, typography, and colors
- Application window sizing and interactions
- Animation or interaction behavior that already works

Apply targeted fixes rather than redesigning unrelated components.

## Player State

Game state includes:

- Player name and rank
- Current location, day, and time
- Money
- Focus and Stress
- Energy, Hunger, and Hydration
- Confidence points
- Active and completed missions
- Mission progress
- Evidence records
- Story flags
- Delayed consequences
- Reputation
- Library completion
- Final skill statistics
- Saved Comms history
- Chapter completion and promotion flags

Use the existing game-state normalization and save mechanisms rather than introducing competing state stores.

## Mission Management

Mission handling combines JSON mission data with JavaScript integration.

The mission manager is responsible for mission actions, evidence, progress, completion, and effects.

Application-specific interactions are connected through the main renderer and relevant UI modules.

Do not bypass progression requirements in normal gameplay.

Developer-only overrides may be exposed through the Debug Console.

Avoid duplicate financial deductions, repeated completion rewards, and unintended consequence processing.

## Educational Library

The Library contains:

- Ten cybersecurity topics
- Four learning sections per topic
- Three self-test questions per topic
- +5 confidence for completing a topic's reading activity
- +10 confidence for passing its self-test

Do not repeatedly award confidence for content that is already marked complete.

Keep the educational lessons technically accurate and preserve relevant terminology.

## Communication System

The integrated Comms panel displays notifications and sender portraits.

The five main portrait characters are:

- Afaq
- Haseeb
- Uzma
- Bilal
- Imran

Other sender categories may use illustrated fallback avatars.

The Mail, Messages, and other simulated applications remain separate from the HUD notification history.

Do not treat a sender's display name or portrait as automatic proof of trustworthiness.

## Privacy and Safety

The game is defensive and educational.

All threats, payment pages, company systems, and communications must remain fictional and simulated.

Do not implement:

- Actual malicious payload execution
- Real phishing infrastructure
- Collection or transmission of real passwords
- Live payment processing
- Real banking integration
- Unauthorized network scanning or attacks

Use fictional or clearly simulated personal information in forms and testing.

The Job Portal may demonstrate why sensitive information such as a CNIC number is unnecessary during an initial application.

## Save and Load

Preserve the existing local IndexedDB save system.

When introducing a new state field:

1. Add a safe initial value.
2. Update state normalization.
3. Include it in the existing persistence mechanism where appropriate.
4. Test New Game, Save, Exit, Continue, and Reset.
5. Avoid breaking older saved states.

Never assume a save operation has been fully verified merely because a confirmation message appears.

## Working Style

- Make only the changes required for the task.
- Preserve working features.
- Identify exact filenames.
- Provide complete replacement source files directly in chat.
- Do not provide incomplete code snippets as replacements.
- Keep file and import path capitalization consistent.
- Prefer short functional comments.
- Avoid decorative comments and unnecessary reformatting.
- Do not remove features merely to shorten a file.
- State whether a change has actually been tested.
- Explain unresolved limitations clearly.

## Testing

Before considering a feature complete, verify the relevant behavior.

Important checks include:

- Application startup
- Home and Office loading
- Player movement and collisions
- Object interactions
- Mission progression
- Safe and unsafe paths
- Resource and financial effects
- Evidence collection
- Comms notifications
- Library assessment and rewards
- Save/Continue
- Final mission and ending
- Final Skill Report
- Debug Console actions

The Debug Console is intended for development and demonstration, not as a normal player-facing progression tool.

## Documentation

Maintain:

- `CREDITS.md` for asset attribution
- `docs/GDD.md` for game design
- `docs/AGENTS.md` for development instructions
- A development Change Log for implementation changes

Keep the final FYP report aligned with the implemented software.

Distinguish proposed features, implemented features, and features verified through testing.

## Project Goal

Deliver a stable, offline-first cybersecurity awareness game that teaches players to investigate suspicious situations, verify information, make responsible decisions, and understand the consequences of social engineering.

The priority during finalization is reliability, consistency, and accurate project documentation rather than adding unnecessary new features.