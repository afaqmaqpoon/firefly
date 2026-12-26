# Firefly: The Human Element
## Asset Credits and Attribution Register

**Project:** Firefly 
**Chapter:** The Human Element 
**Application type:** Offline narrative driven educational cybersecurity serious game  
**Engine and runtime:** Three.js and Electron

## 1. Purpose

This document records the visual, audio, and other assets used or supplied for Firefly: The Human Element.

The project combines programmatically generated Three.js geometry, imported 3D models, image textures, generated character portraits, interface artwork, and local audio assets.

This register is intended to support proper attribution, license verification, academic transparency, and future maintenance.

An asset appearing in the project directory does not necessarily mean it is displayed in every scene. The final application should be checked to identify which assets are actively used.

## 2. Original Project Development

The following work forms part of the project's custom implementation:

- Game logic and mission integration.
- Three.js scene construction and object placement.
- Player movement and interaction systems.
- Virtual desktop and simulated applications.
- Concept B HUD and notification interface.
- Cybersecurity Library and assessment interface.
- Debug Console.
- Game menus, dialogue windows, and feedback screens.
- Custom layouts, visual styling, and interface elements.

**Development team:** Final Year Project team.

**Development assistance:** AI-assisted development tools were used during design, programming, debugging, documentation, and visual asset preparation.

Third-party assets retain their original creators' rights and license requirements.

## 3. Imported 3D Models

The following model files were identified in the supplied project assets under `assets/models/high/`.

| Asset file | Intended use | Attribution status |
|---|---|---|
| `bed.glb` | Home bedroom furniture | Source and license to verify |
| `bookshelf.glb` | Home bookshelf | Source and license to verify |
| `chair.glb` | Home desk chair | Source and license to verify |
| `desk.glb` | Home workstation furniture | Source and license to verify |
| `fridge.glb` | Home kitchen appliance | Source and license to verify |
| `monitor.glb` | Computer display | Source and license to verify |
| `door_home.glb` | Home entrance | Source and license to verify |
| `door_office.glb` | Office door | Source and license to verify |
| `office_desk.glb` | Office furniture | Source and license to verify |
| `stationary_desk.glb` | Office workstation | Source and license to verify |
| `ceo_desk.glb` | CEO office furniture | Source and license to verify |
| `flexispot_office_chair.glb` | Office seating | Source and license to verify |
| `coworker_pack.glb` | Workplace characters and related models | Source and license to verify |
| `printer.glb` | Shared printer interaction area | Source and license to verify |
| `usb_stick.glb` | Physical cybersecurity scenario asset | Source and license to verify |
| `water_cooler.glb` | Office environment | Source and license to verify |
| `sci-fi_furniture_pack_aaa_shelving_unit_c.glb` | Office storage or shelving | Source and license to verify |
| `wall_clock.glb` | Interior decoration | Source and license to verify |
| `japanese_painting.glb` | Wall artwork | Source and license to verify |
| `free_medieval_paintings_pack.glb` | Decorative paintings | Source and license to verify |
| `the_tiger_hunt_painting_photogrammetry.glb` | Decorative artwork | Source and license to verify |

Model identifiers describe their project filenames, not verified authorship or licensing.

### Model modifications

Imported models have been incorporated into the Three.js environments and may have undergone:

- Scaling and resizing.
- Rotation and repositioning.
- Scene-specific alignment.
- Material or shading adjustments.
- Reuse or cloning within scenes.
- Placement alongside procedurally generated geometry.

Where a model is modified, its original license obligations still apply.

## 4. Image Textures and Branding

The original project archive contains these texture files under `assets/textures/`:

| File | Purpose | Attribution status |
|---|---|---|
| `firefly-title-logo.png` | Firefly branding | Confirm original design or generation source |
| `1firefly-title-logo.png` | Additional logo variant | Confirm origin and whether used |
| `firefly-menu-bg.png` | Menu background artwork | Confirm origin |
| `orion-stack-logo.png` | Fictional company branding | Confirm original design or generation source |
| `hallway.jpg` | Home transition or hallway visualization | Confirm origin |
| `office_hallway.jpg` | Office transition or hallway visualization | Confirm origin |

The final asset directory should be checked for additional images introduced after the original archive.

## 5. Character Portraits

Five character portraits were prepared for the integrated Comms interface.

| Character | File | Appearance or role |
|---|---|---|
| Afaq | `assets/portraits/afaq.png` | Male mentor with glasses |
| Haseeb | `assets/portraits/haseeb.png` | Male friend |
| Uzma | `assets/portraits/uzma.png` | Female HR representative |
| Bilal | `assets/portraits/bilal.png` | Male development colleague |
| Imran | `assets/portraits/imran.png` | Mature male executive with gray beard |

**Creation method:** AI-assisted character image generation and subsequent selection or refinement during the project development process.

**Use:** Fictional character representations within the game.

These portraits do not represent verified real individuals.

The game's illustrated fallback avatars for other sender categories are generated through the interface code rather than being separate imported character images.

## 6. Audio Assets

The project includes the following files in `assets/audio/`:

- `home-ambience.mp3`
- `office-ambience.mp3`
- `ui-click.mp3`
- `typing.mp3`
- `phone-call.mp3`
- `phone-notification.mp3`
- `mission-complete.mp3`
- `warning.mp3`
- `travel-transition.mp3`

The source project includes `generate-audio.js`, which can generate silent placeholder MP3 files for expected audio names.

**Important:** The presence of an MP3 does not prove that it contains finished sound effects. Before final submission, confirm whether each file is still a generated silent placeholder or has been replaced by audible media.

For any replacement audio obtained externally, record the creator, original source URL, license, and any required attribution.

## 7. Procedural and Code-Generated Assets

The project also uses assets produced directly in code, including:

- Three.js room geometry and structural elements.
- Walls, floors, ceilings, and some furniture components.
- Interaction markers and visual prompts.
- HUD icons and decorative interface elements.
- Canvas-generated textures and labels.
- Interface cards, meters, and buttons.
- Simulated email, document, phone, and browser content.

These should be distinguished from externally imported assets in project documentation.

## 8. Third-Party Software Dependencies

| Software | Purpose | Source |
|---|---|---|
| Three.js | Three-dimensional rendering and interaction | https://threejs.org/ |
| Electron | Desktop application runtime | https://www.electronjs.org/ |
| JavaScript, HTML, and CSS | Application logic and interface | Standard web technologies |
| IndexedDB | Local save-data storage | Browser-provided storage API |

Third-party library notices and distribution requirements should be checked against the versions installed in `package-lock.json`.

## 9. Attribution Details Required for External Assets

For every externally sourced model, texture, artwork, or sound effect, record:

**Asset name:**  
**Project filename:**  
**Original creator:**  
**Original website or marketplace:**  
**Source URL:**  
**License name and version:**  
**Attribution text required by the license:**  
**Date obtained:**  
**Modifications performed:**  
**Location used in the game:**  

If the original source cannot be identified, write **Source not yet verified**. Do not assume that an asset is free to redistribute simply because it was available for download.

## 10. Final Attribution Verification

Before distributing the final project, confirm that:

- All external assets have identifiable sources where possible.
- Licensing permits the intended academic use and distribution.
- Required creator acknowledgments are included.
- Any restricted asset is replaced or used only with appropriate permission.
- AI-assisted assets are identified according to university requirements.
- Unused temporary assets are excluded from final distribution where appropriate.
- Third-party software notices are respected.

**Current register status:** Updated from the development asset inventory. External model and media provenance remains subject to final verification.

---

*This document is an attribution register, not a declaration that every listed asset is independently licensed or cleared for unrestricted redistribution.*