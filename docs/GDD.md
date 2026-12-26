# Firefly
## Final Game Design Document

**Chapter 1:** The Human Element  
**Project type:** Single-player 3D cybersecurity serious game  
**Primary platform:** Windows desktop  
**Technology stack:** Electron, Three.js, JavaScript, HTML, CSS, ES Modules, IndexedDB  
**Game setting:** Home and Orion Stack workplace  
**Current scope:** Chapter 1, comprising ten cybersecurity missions  
**Document status:** Updated implementation-aligned design  
**Revision date:** October 2026

---

## 1. Project Overview

*Firefly* is an offline-first cybersecurity serious game designed to teach practical defensive behavior through realistic everyday situations.

The player assumes the role of a recent graduate entering professional life. Beginning at home, the player applies for employment, encounters suspicious recruitment communications, and eventually enters the workplace of Orion Stack, a fictional technology company.

Across ten missions, the player faces simulated forms of social engineering, phishing, payment fraud, unsafe file handling, and physical security threats.

Rather than treating cybersecurity solely as a collection of lessons or multiple-choice questions, the game places learning inside interactive situations. Players explore environments, inspect information, interact with simulated applications, make decisions, and observe consequences.

The game includes an educational Cybersecurity Library that complements the scenarios with structured reading material and self-assessment.

The project's main objective is to demonstrate that everyday human decisions play an important role in organizational and personal cybersecurity.

### Project identity

The game is presented to players as **Firefly**.

The original development name, *Firefly: Day Zero*, remains relevant as the Chapter 1 identity and may still appear in technical directory names and package identifiers. The final academic report should consistently use the current player-facing project title.

## 2. Core Concept

The central concept is learning cybersecurity through ordinary digital and physical interactions.

Instead of entering a separate technical laboratory, the player encounters suspicious situations while performing familiar activities, including:

- Applying for employment.
- Reading recruitment emails.
- Responding to text messages.
- Opening workplace email.
- Handling requests attributed to company management.
- Investigating an unknown USB device.
- Sharing confidential files.
- Reviewing supplier payment instructions.
- Responding to telephone requests.
- Controlling access to a secure office.

The player must consider what information is available and decide how to respond.

The game emphasizes the principle:

**Investigate, verify, and decide before acting.**

Correct decisions reinforce responsible security behavior. Unsafe decisions lead to simulated feedback and consequences that demonstrate why verification is important.

## 3. Project Aim and Objectives

### 3.1 Aim

To develop an interactive desktop serious game that promotes awareness of social engineering and defensive cybersecurity practices through realistic simulation.

### 3.2 Objectives

The project aims to:

1. Create two explorable 3D environments representing Home and Office.
2. Implement ten connected cybersecurity scenarios.
3. Provide simulated desktop, email, messaging, browser, and workplace applications.
4. Encourage users to recognize suspicious details and investigate before responding.
5. Demonstrate immediate and delayed consequences of security decisions.
6. Track player resources, mission progress, evidence, and relevant performance indicators.
7. Provide structured cybersecurity lessons and self-tests.
8. Generate a final assessment summarizing the player's simulated cybersecurity performance.
9. Support local game progress through a save and continue mechanism.
10. Operate without requiring real external communication or banking services.

## 4. Design Philosophy

### 4.1 Embedded Learning

Cybersecurity situations are introduced through normal gameplay activities rather than through an isolated training mode.

The educational Library provides explicit explanations, but practical missions are intended to make the player apply those concepts.

### 4.2 Investigation Before Decision

Mission titles and objectives should not reveal the correct answer.

The player is encouraged to inspect emails, sender information, documents, URLs, policies, messages, and environmental details.

### 4.3 Consequence-Based Learning

Safe and unsafe decisions have different simulated outcomes.

Consequences may include resource changes, financial losses, reputation effects, warnings, recovery tasks, or later feedback.

The purpose is educational feedback rather than punishment for its own sake.

### 4.4 Narrative Progression

The player's experience develops from personal cybersecurity decisions to workplace responsibilities.

The risks become more organizational as the player joins Orion Stack.

### 4.5 Offline and Controlled Simulation

All cybersecurity incidents occur inside a fictional local game environment.

The application does not require real malicious software, live phishing infrastructure, actual money transfers, or real corporate accounts.

### 4.6 Manageable Project Scope

The project focuses on one chapter containing ten missions.

Future chapters may be designed later, but they are not required for the current academic deliverable.

## 5. Project Scope

### 5.1 Included Systems

The current game design includes:

- Home and Office 3D environments.
- First-person navigation and collision handling.
- Interactive objects and contextual prompts.
- Main Menu and Pause Menu.
- Personal and workplace desktop interfaces.
- Simulated email, text messaging, browser, and job applications.
- Generated personal documents.
- Workplace file handling and Secure Send.
- Ten cybersecurity missions.
- Evidence and task tracking.
- Player resources and in-game time.
- Immediate and delayed consequences.
- Character communication and reputation reactions.
- Concept B HUD and Comms.
- Cybersecurity Library and self-tests.
- Final Skill Report.
- Local save/load.
- Developer Debug Console.

### 5.2 Excluded Systems

The chapter does not include:

- Multiplayer gameplay.
- Real-world payments.
- Real email or SMS delivery.
- Live banking integrations.
- Real malicious software execution.
- Offensive hacking functionality.
- Public online accounts.
- A complete open-world city.
- A full financial economy.
- Functional Chapter 2 gameplay.

### 5.3 Platform Scope

The primary implementation and demonstration environment is Windows desktop.

Electron and Three.js support broader desktop development, but functionality on other operating systems should not be described as verified unless those builds have been created and tested.

## 6. Narrative and Setting

The story begins with a recent graduate seeking employment.

At home, the player uses a personal computer to prepare application material, search for opportunities, and communicate with recruiters and friends.

These early activities introduce risks associated with personal information, deceptive job offers, and fraudulent registration fees.

After the introductory missions, the story moves to Orion Stack.

At the office, the player's responsibilities involve confidential information, management instructions, technical support, supplier communications, and physical access control.

The narrative concludes with an entrance-security scenario and a final evaluation of the player's decisions.

The subtitle **Day Zero : Stepping into the Unknown** reflects the player's movement into an unfamiliar professional and cybersecurity environment.

## 7. Main Characters

### 7.1 Player Character

The player is a recent graduate whose name can be used by simulated applications and documents.

The character's identity is intentionally flexible, allowing players to participate in the story without requiring a fixed personal background.

Performance is represented through mission decisions, resources, reputation, confidence, and the final assessment.

### 7.2 Afaq

Afaq is the player's friend and mentor.

He provides contextual communication and educational feedback through simulated messages.

His visual representation uses a male portrait with glasses.

### 7.3 Haseeb

Haseeb is the player's friend and contributes to the personal side of the game's cybersecurity narrative.

His involvement connects digital threats to experiences outside the workplace.

### 7.4 Uzma

Uzma represents Human Resources at Orion Stack.

She is associated with onboarding, workplace policies, and employee communication.

Her portrait represents the female HR character.

### 7.5 Bilal

Bilal is a development colleague at Orion Stack.

He is associated with internal communication and the confidential document-sharing scenario.

### 7.6 Imran

Imran represents senior management and the CEO role at Orion Stack.

His position is relevant to executive impersonation and authority-based social engineering.

His portrait depicts a mature male executive with a gray beard.

### 7.7 Other Contacts

The story may also contain recruitment contacts, unknown message senders, company security personnel, and automated system notifications.

An apparent sender's identity is not proof that a message is trustworthy.

## 8. Game Environments

### 8.1 Home Environment

Home is the starting location.

It provides a personal space in which the player can explore and interact with everyday objects.

The environment includes:

- Bed.
- Personal computer workstation.
- Desk and chair.
- Bookshelf.
- Refrigerator.
- Doors and lighting.
- Other decorative and interactive objects.

The Home environment supports job-searching missions, personal communication, the Cybersecurity Library, and daily-life interactions.

Selected objects affect player resources. For example, food-related interaction can reduce hunger, while rest can help recover energy.

The workstation connects the physical room to the virtual personal desktop.

### 8.2 Office Environment

The Office represents Orion Stack.

It contains workplace areas such as:

- Reception.
- Employee workstations.
- Printer area.
- CEO office.
- Office seating.
- Storage and decorative objects.
- Water dispenser.
- Entrance and internal doors.

The environment supports workplace cybersecurity scenarios involving email, documents, physical media, calls, and access control.

The scene combines Three.js-generated geometry with imported 3D assets.

### 8.3 Scene Transitions

The game uses scene-management functionality to move between Home and Office.

Transitions must preserve the appropriate story and player state.

A scene change should not reset completed missions or previously recorded decisions.

## 9. Player Movement and Interaction

The game uses a first-person camera and player controller.

The player can navigate the environment, look around, approach objects, and interact with supported hotspots.

Movement and collision handling are implemented through the player and scene systems.

### Interaction prompts

When an interactive object is available, the interface presents a contextual prompt.

One example is:

**E : USE COMPUTER**

The player presses the relevant interaction key to open the associated interface.

The interaction system connects physical scene objects with gameplay functions, including opening applications, inspecting objects, or triggering mission-related events.

The player must remain able to return from application overlays to the 3D environment.

## 10. Core Gameplay Loop

The intended gameplay flow is:

1. Start a new game or continue an existing session.
2. Enter the current 3D environment.
3. Review the mission objective and available information.
4. Navigate to a relevant object or application.
5. Inspect a message, document, or physical item.
6. Record appropriate actions or evidence.
7. Make a decision.
8. Apply the simulated outcome and resource effects.
9. Receive feedback or later consequences.
10. Progress toward the next mission.
11. Complete the chapter and review the final assessment.

The player may also interact with non-mission systems such as the Cybersecurity Library and resource-management objects.

The normal gameplay interface does not expose the developer's safe/unsafe completion controls.

## 11. Cybersecurity Mission Register

The final game uses narrative titles that avoid identifying the threat too early.

| Mission | Player-facing title | Educational concept | Main setting |
|---|---|---|---|
| 01 | Your Application | Personal Data Oversharing | Home |
| 02 | A Message from Recruitment | Fake Job Offers | Home |
| 03 | One More Requirement | Payment Verification Fees | Home |
| 04 | First Day Inbox | HR Portal Phishing | Office |
| 05 | A Request from Upstairs | CEO Fraud | Office |
| 06 | By the Printer | USB Baiting | Office |
| 07 | Bilal's File | Secure File Sharing | Office |
| 08 | Updated Payment Details | Vendor Bank Detail Changes | Office |
| 09 | An Incoming Call | Vishing Calls | Office |
| 10 | At the Entrance | Tailgating | Office |

These titles are used for mission presentation.

The Cybersecurity Library uses explicit technical subject titles because its purpose is direct education.

### 11.1 Mission 1 : Your Application

**Concept:** Personal Data Oversharing  
**Location:** Home

The player begins searching for employment through a simulated Job Portal.

The application collects ordinary professional information and includes fields that may request unnecessary sensitive details.

The updated application reflects a Pakistani context, using terms such as Father's Name and Computerized National Identity Card (CNIC) Number.

The player's task is to distinguish information needed for an initial job application from information that should not be disclosed unnecessarily.

**Safe behavior:** Provide the professional details required for the application while limiting unnecessary personal disclosure.

**Unsafe behavior:** Provide excessive sensitive information without adequate justification.

**Learning objective:** Understand data minimization and recognize that a professional-looking form does not automatically justify every requested field.

### 11.2 Mission 2 : A Message from Recruitment

**Concept:** Fake Job Offers  
**Location:** Home

The player receives a recruitment-related email containing an attractive employment offer.

The communication uses a company-related identity and an attachment that should be examined carefully.

The player can consider the sender's address, unusually generous offer, urgent wording, and attachment type.

**Safe behavior:** Verify the recruitment communication through an appropriate independent method.

**Unsafe behavior:** Trust and execute the suspicious attachment without verification.

**Simulated consequences:** The unsafe path can trigger a malware-related warning and a financial effect. The revised financial system includes a $200 penalty associated with the unsafe outcome.

A follow-up communication may explain why the attachment was dangerous and allow a retry.

**Learning objective:** Identify deceptive recruitment messages and avoid unsafe attachments.

### 11.3 Mission 3 : One More Requirement

**Concept:** Payment Verification Fees  
**Location:** Home

The player receives a message claiming that a registration or verification payment is necessary to proceed with employment.

The message contains a payment link and applies time pressure.

The simulated request involves **$50**.

**Safe behavior:** Refuse the suspicious payment request and use an independent verification method.

**Unsafe behavior:** Follow the fraudulent payment instructions.

**Simulated consequence:** The player's money decreases by $50 after the unsafe payment action.

With the initial balance of $500, this creates a balance of $450, assuming no other transactions have changed the player's money.

**Learning objective:** Recognize advance-fee fraud and avoid paying suspicious employment charges.

### 11.4 Mission 4 : First Day Inbox

**Concept:** HR Portal Phishing  
**Location:** Office

After joining Orion Stack, the player encounters a message appearing to concern an HR or account-related issue.

The sender may appear authoritative, but the requested login or password action should be examined carefully.

**Safe behavior:** Verify the request through trusted organizational procedures and report suspicious activity.

**Unsafe behavior:** Disclose credentials or use an unverified login portal.

**Learning objective:** Recognize HR impersonation and understand the importance of trusted authentication channels.

### 11.5 Mission 5 : A Request from Upstairs

**Concept:** CEO Fraud  
**Location:** Office

The player receives a request apparently connected to senior management.

The request concerns a financial or invoice-related action and uses authority or urgency to encourage compliance.

**Safe behavior:** Independently verify the request through established organizational contacts and procedures.

**Partial behavior:** Take an intermediate action that does not fully resolve the verification requirement.

**Unsafe behavior:** Process the suspicious instruction without appropriate checks.

**Learning objective:** Recognize Business Email Compromise and follow financial authorization procedures.

### 11.6 Mission 6 : By the Printer

**Concept:** USB Baiting  
**Location:** Office

The player encounters an unfamiliar USB device in the shared printer area.

The device appears in a location where an employee may naturally become curious.

**Safe behavior:** Avoid connecting the device and follow the organization's reporting procedure.

**Unsafe behavior:** Insert or use the unknown device.

**Learning objective:** Understand that physical devices can introduce security threats into a workplace.

The incident remains a simulation and does not require executing actual malicious software.

### 11.7 Mission 7 : Bilal's File

**Concept:** Secure File Sharing  
**Location:** Office

Bilal requests a confidential client document through internal communication.

The player uses the Secure Send interface to choose how the document should be delivered.

The simulated application includes a file delivery method and a password delivery method.

**Safe behavior:** Use an appropriate protected method for the document and provide the password through a separate verified channel.

**Unsafe behavior:** Share the document and its password together in a way that exposes both to the same compromised communication.

**Learning objective:** Understand file protection, recipient verification, and password-channel separation.

The Secure Send system simulates security choices; it should not be described as performing a real external transfer unless such functionality is specifically implemented and verified.

### 11.8 Mission 8 : Updated Payment Details

**Concept:** Vendor Bank Detail Changes  
**Location:** Office

A supplier-related message requests a change to existing payment information.

The player must determine whether the request has been independently verified.

**Safe behavior:** Confirm the requested change using trusted supplier records and approved procedures.

**Unsafe behavior:** Change payment information based only on the suspicious communication.

**Learning objective:** Recognize payment redirection fraud and understand callback verification.

### 11.9 Mission 9 : An Incoming Call

**Concept:** Vishing Calls  
**Location:** Office

The player receives a telephone call from someone claiming to have a legitimate organizational reason for requesting sensitive information.

The caller may apply urgency or claim an IT-related problem.

**Safe behavior:** Refuse to share secrets and verify the caller through an established official contact method.

**Unsafe behavior:** Reveal credentials or other authentication information.

**Learning objective:** Recognize voice phishing and practice independent callback verification.

### 11.10 Mission 10 : At the Entrance

**Concept:** Tailgating  
**Location:** Office Entrance

The player encounters a person requesting access to a protected workplace area.

The scenario relies on social pressure and politeness.

**Safe behavior:** Direct the visitor to the approved identity verification or reception procedure.

**Unsafe behavior:** Permit entry without proper authorization.

**Learning objective:** Understand the human responsibility involved in physical access security.

The safe outcome is connected to the positive promotion-related progression flag.

## 12. Mission Engine Architecture

The mission system combines local JSON definitions with JavaScript gameplay handling.

### 12.1 Mission Definitions

Mission data is stored in ten JSON files under:

`src/data/missions/`

These files describe scenario-related information such as mission content, options, outcomes, and other mission-specific data.

### 12.2 Mission Manager

`src/core/missionManager.js` provides the common mission-management functions.

Its responsibilities include:

- Starting missions.
- Checking relevant progress and prerequisites.
- Recording actions.
- Collecting evidence.
- Completing missions.
- Applying supported consequences.
- Maintaining completed mission records.
- Supporting developer testing and mission resets.

### 12.3 Gameplay Integration

The main renderer and application modules connect actual player interactions to mission actions.

For example, selecting an option in Mail, Messages, or Secure Send can lead to a mission-specific decision.

This means the system is **data-driven but not entirely configuration-only**. Some scenario-specific integration remains in JavaScript.

### 12.4 Mission Lifecycle

Conceptually, a mission progresses through:

**Not Started → Available → Active → Action or Investigation → Decision → Consequence → Completed**

These labels describe the logical gameplay sequence. They should not be presented as literal internal enumeration values unless confirmed in the source code.

Some missions also support retrying or resetting through developer-controlled functionality.

## 13. Evidence and Task Tracking

The player can discover information relevant to a mission through interactions with messages, applications, documents, and the environment.

Examples include:

- Sender addresses.
- Attachment details.
- Suspicious wording.
- Payment information.
- File confidentiality.
- Workplace policies.
- Unknown hardware.
- Verification requirements.

The Concept B HUD contains an **Evidence & Tasks** panel.

It displays recorded actions and discoveries instead of listing all hidden clues in advance.

This helps preserve the investigative nature of the game.

### Case archive

Completed mission records can be reviewed through the Case Archive functionality.

The objective is to support reflection on past decisions without revealing future mission solutions.

## 14. Consequence System

Consequences explain how the player's decisions affect the simulation.

### 14.1 Immediate Consequences

Immediate effects may include:

- Money deductions.
- Changes in Focus or Stress.
- Updated reputation values.
- Mission completion feedback.
- Warning messages.
- Progression flags.

### 14.2 Delayed Consequences

Some mission actions can add events to a delayed consequence queue.

These events are designed to activate when appropriate in-game conditions are met.

Examples include a later warning, follow-up communication, or simulated account-related problem.

### 14.3 Consequence Processing

The consequence system is implemented through the game state, mission management, and the consequence queue.

A delayed event must not be applied repeatedly once it has been processed.

### 14.4 Recovery and Retry

Selected incidents present educational feedback and may provide a retry option.

A retry should preserve consistency by avoiding repeated rewards, duplicate financial effects, or incompatible mission flags.

End-to-end behavior across every retry scenario remains a required verification activity.

## 15. Player Resources and Statistics

The game includes the following player-related values.

| Resource | Purpose | Interpretation |
|---|---|---|
| Money | Tracks selected financial gameplay events | Lower balance means money has been spent or lost |
| Focus | Represents mental clarity | Higher is generally better |
| Stress | Represents pressure | Higher indicates greater stress |
| Energy | Represents physical stamina | Higher is generally better |
| Hunger | Represents need for food | Higher means greater hunger |
| Hydration | Represents hydration level | Higher is generally better |
| Confidence | Rewards educational progress | Increases through supported learning activities |

### 15.1 Starting Money

The revised game uses an initial balance of **$500**.

This balance supports minor resource-related interactions and financial consequences.

The game does not attempt to simulate a complete personal or corporate accounting system.

### 15.2 Focus and Stress

Focus and Stress are used to represent the player's mental condition.

Different mission outcomes or the passage of time may affect these statistics.

### 15.3 Energy, Hunger, and Hydration

Energy and Hydration decrease as gameplay time passes.

Hunger increases with time.

Food, rest, and other supported activities can influence the relevant resources.

The system encourages the player to consider ordinary wellbeing while progressing through the story.

### 15.4 Resource Presentation

The Concept B HUD presents these values using compact indicators.

The player can see changes without opening the Debug Console.

## 16. Time and Daily Progression

The game uses a simulated clock.

The revised time system is configured around the rate:

**Two real seconds = approximately one in-game minute.**

Time progression supports daily routines, resource changes, and some consequence handling.

The game clock is intended to advance only during an active gameplay session.

The HUD displays the current day and time.

The game's sleep and recovery interactions provide a way to progress through daily-life activities.

## 17. Reputation and Character Reactions

The game includes reputation-related values and story flags.

These represent how selected characters or organizational contacts respond to the player's decisions.

Relevant character categories include:

- Mentor.
- HR.
- Development colleague.
- Management.
- IT or Security.

Reputation is connected to selected mission outcomes and narrative feedback.

### Conditional reactions

NPC or communication responses may depend on previous choices.

For example, successfully verifying a suspicious request can lead to more positive feedback than ignoring a security procedure.

The system uses predefined conditions and game state rather than live generative AI.

Not every dialogue needs to change dynamically for the reputation system to be meaningful.

## 18. Virtual Desktop and Applications

The game includes simulated personal and workplace computer interfaces.

These applications operate locally within the game.

### 18.1 Virtual Desktop

The desktop interface presents application icons and windows.

It connects the player's physical workstation to the game's simulated digital environment.

A short initialization sequence is available for the first personal-computer experience.

### 18.2 Mail Application

The Mail system displays simulated emails with sender details, subjects, body text, and relevant actions.

Certain emails provide choices related to missions.

These may include verifying a sender, investigating an attachment, ignoring a request, or taking another context-specific action.

### 18.3 Messages Application

The Messages interface provides simulated message threads.

It supports scenarios involving job-related communications, suspicious links, and decisions such as blocking or reporting a sender.

### 18.4 Browser Application

The Browser provides local simulated pages relevant to cybersecurity scenarios.

It does not need to connect to genuine external websites or payment providers.

### 18.5 Job Portal

The Job Portal supports the introductory employment scenario.

It contains a simulated application form, including professional fields and optional sensitive information.

The updated form uses Pakistani terminology such as CNIC and Father's Name.

### 18.6 Generated Documents

The document template system creates simulated personal documents using the player's available details.

Document types include:

- Resume.
- Cover Letter.
- Career Profile.
- Monthly Budget.

These are local representations inside the virtual application environment.

A displayed filename such as `Resume.pdf` does not necessarily mean an external PDF file has been generated on the physical computer.

### 18.7 Files Interface

The Files application presents simulated documents and game-related file content.

This supports workplace activities and makes the virtual computer more believable.

### 18.8 Internal Chat

Internal Chat is used for simulated workplace communication.

It supports narrative interactions such as Bilal's confidential document request.

### 18.9 Secure Send

Secure Send provides an interactive confidential-file delivery scenario.

The player chooses a file delivery method and how to communicate the password.

The simulation teaches password separation, recipient verification, and secure handling of sensitive documents.

## 19. Integrated Communications System

The redesigned HUD contains a **Comms** panel.

This system presents selected in-game notifications without requiring separate legacy-style toast windows for normal message alerts.

Comms may display:

- Sender name.
- Sender portrait or fallback illustration.
- Sender role.
- Message preview.
- Time.
- Unread indicator.

### 19.1 Character Portraits

Photographic-style portraits are available for Afaq, Haseeb, Uzma, Bilal, and Imran.

Other sender types can use illustrated avatars.

### 19.2 Communication History

The implementation maintains a rolling Comms history of up to fifteen entries.

The player can expand the recent-message view and review recorded notifications.

### 19.3 Relationship to Applications

Comms is a notification layer.

The complete email or message can remain available within its corresponding simulated application.

It is important to distinguish notification history from the underlying Mail and Messages data.

### 19.4 Identity and Trust

A visible sender name or image is not sufficient evidence that a message is legitimate.

The game should continue to encourage independent verification of suspicious requests.

## 20. Concept B Heads-Up Display

The current interface uses the approved **Concept B** visual design.

It employs futuristic cyan accents, dark panels, and screen-edge positioning.

### 20.1 HUD Components

The HUD contains:

1. Firefly branding.
2. Current mission and objective.
3. Evidence & Tasks.
4. Day, time, location, and progression information.
5. Vitals & Resources.
6. Comms.
7. Contextual interaction prompts.

### 20.2 Mission Panel

Displays the current mission title and a short objective.

Objectives are intended to guide investigation without revealing the correct security decision.

### 20.3 Evidence Panel

Displays actions and clues collected during gameplay.

The panel supports collapse and review functionality.

### 20.4 Resource Panel

Shows Money, Focus, Stress, Energy, Hunger, and Hydration.

### 20.5 Comms Panel

Displays selected messages, portraits, and unread indicators.

### 20.6 Visual Behavior

Panels use transparency and interaction effects to remain readable without completely hiding the 3D environment.

The interface is designed to remain consistent with the visual style of the desktop and pause-menu systems.

## 21. Cybersecurity Library

The Cybersecurity Library provides structured educational content alongside the missions.

The revised version includes **ten topics**.

Each topic contains four learning sections:

1. Overview and Definition.
2. Mechanism of the Attack.
3. Impact and Consequences.
4. Detection and Defensive Strategies.

The Library therefore contains **40 learning sections**.

### 21.1 Topics

| Topic | Subject |
|---|---|
| 01 | Personal Data Oversharing |
| 02 | Fake Job Offers |
| 03 | Payment Verification Fees |
| 04 | HR Portal Phishing |
| 05 | CEO Fraud |
| 06 | USB Baiting |
| 07 | Secure File Sharing |
| 08 | Vendor Bank Detail Changes |
| 09 | Vishing Calls |
| 10 | Tailgating |

### 21.2 Reading Interface

The Library interface contains a topic list and a reading area.

Players can select a topic and navigate its four sections.

The reading area supports scrolling through longer content.

### 21.3 Self-Tests

Each topic includes three multiple-choice questions.

Across ten topics, the Library contains **30 questions**.

These questions test understanding of the cybersecurity practices described in the lessons.

### 21.4 Confidence Rewards

The Library supports:

- **+5 confidence** for marking a topic as read.
- **+10 confidence** for correctly completing the topic's self-test.

The maximum available confidence reward is **150 points** across all topics.

Rewards should not be repeatedly awarded for the same completed reading or assessment.

### 21.5 Educational References

The Library lessons contain academic reference markers.

The final FYP bibliography must be checked to ensure those markers correspond to accurate and appropriate sources.

## 22. Main Menu, Pause Menu, and Navigation

### 22.1 Main Menu

The Main Menu provides the starting point for the game.

The player can start a new session or continue saved progress when available.

### 22.2 Pause Menu

The Pause Menu uses the game's futuristic interface style.

It provides actions such as:

- Resume.
- Controls.
- Save Game.
- Main Menu.

The interface can also display save confirmation feedback.

### 22.3 Navigation Between Overlays

The player must be able to exit virtual applications and return to the game environment.

Application overlays should not unintentionally leave movement inputs active.

Interface close and Escape-key behavior should remain consistent.

## 23. Save and Load System

The game uses local browser storage through IndexedDB.

The project includes `src/core/saveManager.js`.

The existing save mechanism is designed around storing and restoring a game-state snapshot.

### 23.1 State to Preserve

Relevant state includes:

- Player name.
- Current location.
- Day and time.
- Resource statistics.
- Money and confidence.
- Mission progress and completion.
- Evidence.
- Story flags.
- Reputation.
- Delayed consequences.
- Library completion.
- Final performance data.
- Communication history where supported.

The save system also contains support for exported Mail and Messages application state.

### 23.2 Save Actions

Saving may be invoked from the Pause Menu or developer testing functions.

### 23.3 Continue

Continuing a saved game is intended to restore the player to a consistent gameplay state.

### 23.4 Verification Requirement

A save confirmation alone does not prove that every element has persisted correctly.

Final verification must include:

**Save → Exit Game → Relaunch → Continue → Compare Restored State**

The test should include mission progress, resources, evidence, Library completion, and simulated communication state.

## 24. Final Skill Report

At the end of Chapter 1, the game provides a final assessment.

The report summarizes relevant cybersecurity performance areas drawn from mission outcomes.

Skill categories include:

- Privacy.
- Verification.
- Phishing awareness.
- Payment safety.
- Data protection.
- Physical security.
- Vishing awareness.
- Communication and professional judgment.

The final assessment is intended to reinforce the player's learning experience and provide a concluding view of performance.

The report should be described as a game-generated assessment, not as a formally validated measure of real-world cybersecurity competence.

## 25. Developer Debug Console

The game contains a developer-only Debug Console.

The final design uses four tabs:

| Tab | Purpose |
|---|---|
| Overview | Live game and mission status |
| Player | Resource controls and player conditions |
| Missions | Start, complete, and reset mission scenarios |
| Testing | Save/load, evidence, consequences, NPC reactions, and ending tests |

### 25.1 Debug Features

The console supports:

- Live display of relevant game-state values.
- Resource adjustments.
- Time controls.
- Mission-specific test actions.
- Safe and unsafe outcome testing.
- Partial outcome testing where supported.
- Save and load testing.
- Delayed consequence testing.
- NPC reaction testing.
- Final report testing.

### 25.2 Interface

The console uses a dark futuristic design consistent with the Concept B HUD.

It includes a draggable and minimizable window.

### 25.3 Intended Audience

The console is intended for developers, testers, and examiner demonstrations.

It is hidden during normal gameplay until activated through the developer controls.

It must not be confused with a normal player-facing mission selection interface.

## 26. Difficulty Settings

The project includes difficulty-related functionality with modes such as:

- Guided.
- Standard.
- Realistic.

The intended purpose is to adjust assistance or challenge without creating a separate set of missions.

Possible distinctions include guidance level, visibility of suspicious details, and consequence intensity.

The actual effect of each mode must be verified in the final implementation before presenting a detailed feature-by-feature comparison as an achieved result.

## 27. Graphics, Models, and Audio

### 27.1 Three.js Rendering

The game renders environments using Three.js.

Scenes contain both programmatically generated objects and imported `.glb` models.

### 27.2 Imported Assets

The asset library includes furniture, doors, workstation objects, artwork, office decorations, and interaction-related items.

The game also uses custom textures, branding, and character portraits.

### 27.3 Graphics Quality

The project includes graphics-related settings and asset-management support.

The current project's low- and high-quality behavior should be described according to the actual available assets and tested settings.

The existence of a graphics setting does not, by itself, establish that every object has separate high- and low-quality model variants.

### 27.4 Audio

The project includes audio-management functionality and locally stored audio files.

Some files in the original development archive may be silent placeholders produced by `generate-audio.js`.

Only audible, tested effects should be described as completed sound-design features in the final report.

### 27.5 Asset Attribution

Imported assets and generated artwork must be recorded in `CREDITS.md`.

Original creators and licensing conditions should be verified before wider distribution.

## 28. Technical Architecture

The application follows a modular architecture.

| Component | Responsibility |
|---|---|
| Electron main process | Desktop window and application runtime |
| Renderer | Connects scenes, gameplay, and interfaces |
| Three.js | 3D rendering and environmental interactions |
| Player Controller | Movement and first-person camera |
| Scene Manager | Home and Office loading |
| Mission Manager | Progress, choices, evidence, and outcomes |
| Game State | Player and chapter data |
| Time Manager | Game clock and daily progression |
| Consequence Queue | Deferred effects |
| Reputation Manager | Character-related scores or reactions |
| Save Manager | Local persistence |
| UI Modules | HUD, dialogue, desktop, applications, menus, and testing |
| Mission JSON | Scenario definitions |
| Library Data | Lessons and assessment questions |

### 28.1 Main Source Structure

```text
 firefly/
├── assets/
│   ├── audio/
│   ├── models/
│   ├── portraits/
│   └── textures/
├── docs/
│   ├── AGENTS.md
│   └── GDD.md
├── src/
│   ├── audio/
│   ├── core/
│   ├── data/
│   │   ├── missions/
│   │   └── libraryTopics.js
│   ├── player/
│   ├── scenes/
│   ├── ui/
│   │   └── apps/
│   └── renderer.js
├── styles/
├── CREDITS.md
├── index.html
├── main.js
└── package.json
```

This is a simplified organizational view. Individual files and additional development resources may vary within the final project directory.

### 28.2 Module Responsibilities

`gameState.js` maintains shared player and chapter information.

`missionManager.js` manages mission progression and outcomes.

`timeManager.js` manages time-related updates.

`consequenceQueue.js` supports delayed events.

`documentTemplates.js` supplies simulated personal documents.

`saveManager.js` supports local persistence.

`hud.js` and `hudStyles.js` implement the revised HUD.

`notificationManager.js` links notifications to the communication presentation.

`libraryTopics.js` contains the educational subject material.

`libraryUI.js` provides access to lessons and assessment.

`debugPanel.js` implements developer-facing testing tools.

## 29. Ethical and Security Considerations

The project is designed for defensive education.

All cybersecurity threats are simulated.

The game does not need to:

- Transmit real user passwords.
- Process actual banking transactions.
- Infect real systems.
- Deliver phishing messages to outside recipients.
- Contact external corporate services.
- Collect genuine identity details.

Any personal information displayed in the game or included in report screenshots should be fictional.

The design is intended to demonstrate safer behavior without exposing players or third parties to genuine cybersecurity threats.

## 30. Testing and Evaluation Plan

### 30.1 Functional Testing

Core testing covers:

- Application launch.
- Home and Office rendering.
- Movement and interaction.
- Opening and closing virtual applications.
- Mission progression.
- Evidence recording.
- Resource updates.
- Notification behavior.
- Library content and quizzes.
- Save and continue.
- Final Skill Report.

### 30.2 Mission Testing

Where a mission supports multiple outcomes, tests should cover the available safe and unsafe paths.

Mission 5 also includes a partial-outcome path.

Test results must match actual observed behavior.

### 30.3 Financial Consequence Testing

A useful test is the $50 verification-fee scenario.

**Before unsafe payment:** $500  
**After unsafe payment:** $450  
**Expected difference:** $50

The before-and-after screenshots support the visual demonstration, but the corresponding test record should confirm that the loss was caused by the mission action.

### 30.4 Library Testing

Tests should confirm:

- Ten topics are available.
- Each topic contains four reading sections.
- Three questions appear in each self-test.
- Correct answers produce the expected completion behavior.
- Confidence rewards are not repeatedly awarded for the same activity.

### 30.5 Debug Console Testing

Tests should cover tab switching, state refresh, mission controls, save/load actions, window movement, minimizing, and closing.

### 30.6 Save Persistence Testing

A complete save test requires closing and reopening the application.

The restored state should be compared with the state before saving.

### 30.7 Testing Records

The final report should distinguish:

- Expected result.
- Actual result.
- Pass or Fail status.
- Relevant screenshot or observation.

Features should not be described as fully tested solely because their source code has been implemented.

## 31. User Interface and Report Figures

The academic report should use screenshots from the final running version of the game.

Relevant screenshots include:

- Main Menu.
- Home environment.
- Office environment.
- Concept B HUD.
- Evidence & Tasks.
- Comms and character portraits.
- Virtual Desktop.
- Simulated applications.
- Job Portal.
- Mail and Messages.
- Secure Send.
- Library lessons and self-tests.
- Safe and unsafe feedback.
- Financial consequence comparison.
- Debug Console.
- Final Skill Report.

The report should distinguish implementation figures from functional testing evidence.

The original GDD's older screenshots and descriptions should not be reused when they contradict the current interface.

## 32. Known Limitations

The project's scope creates several limitations.

### 32.1 Simulated Threats

Threats are educational representations rather than real cybersecurity attacks.

### 32.2 Limited Game World

The current game focuses on two main environments rather than a large open world.

### 32.3 Single Chapter

Only Chapter 1 is in scope.

### 32.4 Scripted Communications

Character dialogue and communication are implemented through scripted content and game conditions.

They do not use live generative dialogue or actual messaging services.

### 32.5 Simplified Resources

Money, Focus, Stress, Energy, Hunger, and Hydration support gameplay, but the project is not a comprehensive life-simulation or economic system.

### 32.6 Educational Assessment

The final skill report evaluates the player's decisions within the simulation. It does not independently establish competence in real-world cybersecurity work.

### 32.7 Implementation Verification

Full regression testing remains necessary to establish that every feature works consistently across new games, saved games, retries, and all mission paths.

## 33. Future Development

Possible future improvements include:

- Additional chapters.
- More detailed incident-response scenarios.
- Expanded NPC interaction.
- Additional cybersecurity topics.
- Improved accessibility options.
- Wider operating-system testing.
- Enhanced environmental animations.
- Broader educational assessment.
- More extensive usability testing with learners.
- Additional sound design where appropriate.

These are future possibilities, not claims about completed features.

## 34. Project Success Criteria

The project will satisfy its intended design goals when:

1. The desktop application launches reliably.
2. The player can explore both environments.
3. Core object interactions work.
4. All ten missions can be completed in sequence.
5. Supported decisions produce appropriate consequences.
6. Evidence and task records appear correctly.
7. Player resources update consistently.
8. Virtual applications remain functional.
9. The Comms interface displays notifications correctly.
10. Library lessons and self-tests operate as intended.
11. Save/Continue restores supported progress.
12. The final mission reaches a valid ending.
13. The Final Skill Report presents the appropriate assessment.
14. The application can be demonstrated without relying on live external services.
15. The final report accurately documents the implemented and tested systems.

## 35. Conclusion

*Firefly* integrates interactive 3D exploration with practical cybersecurity awareness.

The player begins as a job seeker and gradually enters a workplace where ordinary activities involve security-related decisions.

The game's ten scenarios cover personal data disclosure, fraudulent recruitment, payment scams, phishing, executive impersonation, USB baiting, confidential file handling, supplier payment changes, voice phishing, and physical access control.

The revised implementation extends the original design through player-resource systems, progressive evidence tracking, simulated personal documents, enhanced virtual applications, integrated Comms, a modernized HUD, an educational Library, and a redesigned Developer Debug Console.

The project demonstrates an approach to cybersecurity education in which players learn through simulated experiences and the consequences of their decisions.

This document describes the final intended game design and the systems incorporated during development. The separate FYP testing chapter should establish which features have been verified successfully in the final application.

---

**Document:** Final Game Design Document  
**Project:** Firefly  
**Scope:** Day Zero, Chapter 1  
**Status:** Implementation-aligned; final testing and academic documentation review pending