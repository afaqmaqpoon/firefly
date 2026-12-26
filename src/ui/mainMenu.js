
import { loadGame, saveExists } from "../core/saveManager.js";
import { gameState } from "../core/gameState.js";

  //  FIREFLY PREMIUM MENU ICONS
const menuSvg = (content) => `
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    width="25"
    height="25"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    ${content}
  </svg>
`;

const MENU_ICONS = {

  play: menuSvg(`
    <path
      d="M6 3.5L21 12 6 20.5Z"
      fill="currentColor"
      stroke="none"
    />
  `),

  folder: menuSvg(`
    <path
      d="M3 8V6.5A2 2 0 0 1 5 4.5h5l2 2h7a2 2 0 0 1 2 2V10"
    />
    <path
      d="M3 10h18l-2 9.5H5Z"
      fill="currentColor"
      fill-opacity=".16"
    />
  `),

  settings: menuSvg(`
    <path
      d="M10.5 2.5h3l.6 2.2 1.8.8 2-1.1 2.2 2.2-1.1 2 .8 1.8 2.2.6v3l-2.2.6-.8 1.8 1.1 2-2.2 2.2-2-1.1-1.8.8-.6 2.2h-3l-.6-2.2-1.8-.8-2 1.1-2.2-2.2 1.1-2-.8-1.8-2.2-.6v-3l2.2-.6.8-1.8-1.1-2 2.2-2.2 2 1.1 1.8-.8Z"
    />
    <circle cx="12" cy="12" r="3.1"/>
  `),

  credits: menuSvg(`
    <circle cx="12" cy="7.5" r="3"/>
    <circle cx="5.5" cy="9" r="2.2"/>
    <circle cx="18.5" cy="9" r="2.2"/>
    <path d="M6 20v-2.2a6 6 0 0 1 12 0V20Z"/>
    <path d="M2 19v-2a4 4 0 0 1 3.4-4"/>
    <path d="M22 19v-2a4 4 0 0 0-3.4-4"/>
  `),

  power: menuSvg(`
    <path
      d="M12 2.5v10"
      stroke-width="2.6"
    />
    <path
      d="M6.2 6.5a8 8 0 1 0 11.6 0"
      stroke-width="2.6"
    />
  `)

};

let menuContainer = null;
let onStartCallback = null;
let onContinueCallback = null;
let cachedSave = null;

export function createMainMenu({ onNewGame, onContinue }) {
  onStartCallback = onNewGame;
  onContinueCallback = onContinue;

  if (menuContainer) menuContainer.remove();

  menuContainer = document.createElement("div");
  menuContainer.id = "main-menu";

  menuContainer.innerHTML = `
    <div class="ff-menu-background" aria-hidden="true"></div>
    <div class="ff-menu-shade" aria-hidden="true"></div>
   <div class="ff-orion-building-sign" aria-hidden="true">
  <img
    src="./assets/textures/orion-stack-logo.png"
    alt=""
  >
</div>

    <main class="ff-menu-layout">
      <div class="ff-menu-main">

       <header class="ff-menu-brand">

  <h1 class="ff-menu-accessible-title">
    Firefly: The Human Element
  </h1>

  <div
    class="ff-menu-title-logo"
    aria-hidden="true"
  ></div>

  <p class="ff-menu-description">
    A Cybersecurity Awareness Education Game
  </p>

</header>

        <div class="ff-menu-rule" aria-hidden="true"></div>

        <!-- MAIN BUTTONS -->

        <section
          class="ff-menu-section"
          id="menu-start-section"
          aria-label="Main menu"
        >
          <button
            type="button"
            class="ff-menu-button ff-menu-primary"
            id="btn-new-game"
          >
<span class="ff-menu-icon" aria-hidden="true">
  ${MENU_ICONS.play}
</span>
            <span>NEW GAME</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-button"
            id="btn-continue"
            disabled
          >
<span class="ff-menu-icon" aria-hidden="true">
  ${MENU_ICONS.folder}
</span>
            <span>CONTINUE GAME</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-button"
            id="btn-settings"
          >
<span class="ff-menu-icon" aria-hidden="true">
  ${MENU_ICONS.settings}
</span>
            <span>SETTINGS</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-button"
            id="btn-exit"
          >
<span class="ff-menu-icon" aria-hidden="true">
  ${MENU_ICONS.power}
</span>
            <span>EXIT</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>
        </section>

        <!-- NEW GAME SETUP -->

        <section
          class="ff-menu-section hidden"
          id="menu-setup-section"
          aria-label="New game setup"
        >
          <h2 class="ff-menu-section-title">NEW SIMULATION</h2>

          <p class="ff-menu-hint">
            Every decision starts with you.
          </p>

          <label
            class="ff-menu-label"
            for="input-player-name"
          >
            PLAYER NAME
          </label>

          <input
            type="text"
            id="input-player-name"
            class="ff-menu-input"
            placeholder="Enter your name"
            maxlength="30"
            autocomplete="off"
          >

          <p
            class="ff-menu-error hidden"
            id="menu-name-error"
            role="alert"
          >
            Please enter your name to continue.
          </p>

          <p class="ff-menu-mini-note">
            DIFFICULTY: STANDARD · CHAPTER 01
          </p>

          <button
            type="button"
            class="ff-menu-button ff-menu-primary"
            id="btn-start-game"
          >
            <span class="ff-menu-icon" aria-hidden="true">▶</span>
            <span>BEGIN EXPERIENCE</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-back"
            id="btn-back-to-main"
          >
            ← BACK TO MAIN MENU
          </button>
        </section>

        <!-- CONTINUE SAVED GAME -->

        <section
          class="ff-menu-section hidden"
          id="menu-continue-section"
          aria-label="Continue saved game"
        >
          <h2 class="ff-menu-section-title">RESUME SESSION</h2>

          <div
            class="ff-save-preview"
            id="save-preview"
            aria-live="polite"
          >
            Checking local save data…
          </div>

          <button
            type="button"
            class="ff-menu-button ff-menu-primary"
            id="btn-load-game"
            disabled
          >
            <span class="ff-menu-icon" aria-hidden="true">▶</span>
            <span>LOAD SAVED GAME</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-back"
            id="btn-back-from-continue"
          >
            ← BACK TO MAIN MENU
          </button>
        </section>

        <!-- SETTINGS -->

        <section
          class="ff-menu-section hidden"
          id="menu-settings-section"
          aria-label="Settings"
        >
          <h2 class="ff-menu-section-title">SYSTEM SETTINGS</h2>

          <p class="ff-menu-hint">
            Configure your simulation.
          </p>

          <button
            type="button"
            class="ff-menu-setting"
            id="btn-menu-audio"
          >
            <span>AUDIO</span>
            <strong id="menu-audio-value">ON</strong>
          </button>

          <button
            type="button"
            class="ff-menu-setting"
            id="btn-menu-graphics"
          >
            <span>GRAPHICS</span>
            <strong id="menu-graphics-value">HIGH</strong>
          </button>

          <p class="ff-menu-mini-note">
            Graphics selection applies to a new game.
            Continued games retain their saved graphics setting.
          </p>

          <p class="ff-menu-mini-note">
            WASD: MOVE · E: INTERACT · ESC: PAUSE
            · P: PHONE · F12: DEBUG
          </p>

          <button
            type="button"
            class="ff-menu-back"
            id="btn-back-from-settings"
          >
            ← BACK TO MAIN MENU
          </button>
        </section>

        <!-- EXIT CONFIRMATION -->

        <section
          class="ff-menu-section hidden"
          id="menu-exit-section"
          aria-label="Exit confirmation"
        >
          <h2 class="ff-menu-section-title">
            EXIT FIREFLY?
          </h2>

          <p class="ff-menu-hint">
            Unsaved progress will be lost.
          </p>

          <button
            type="button"
            class="ff-menu-button ff-menu-danger"
            id="btn-confirm-exit"
          >
            <span class="ff-menu-icon" aria-hidden="true">⏻</span>
            <span>EXIT GAME</span>
            <span class="ff-menu-chevron" aria-hidden="true">›</span>
          </button>

          <button
            type="button"
            class="ff-menu-back"
            id="btn-cancel-exit"
          >
            ← CANCEL
          </button>
        </section>

      </div>

      <footer class="ff-menu-footer">
        <span>CHAPTER 01 / STEPPING INTO THE UNKNOWN</span>
        <span>VERSION 1.0.0</span>
      </footer>
    </main>
  `;

  document.body.appendChild(menuContainer);

  injectMenuStyles();
  bindMenuEvents();
  showSection("start");

  return menuContainer;
}

// ========================================================
// PREMIUM MAIN MENU STYLING
// ========================================================

function injectMenuStyles() {
  if (document.getElementById("firefly-premium-menu-styles")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "firefly-premium-menu-styles";

  style.textContent = `
    #main-menu {
      position: fixed;
      inset: 0;
      z-index: 9999;
      overflow: hidden;
      color: #eff9ff;
      font-family: "Segoe UI", Arial, sans-serif;
      background: #030b15;
    }

    #main-menu,
    #main-menu * {
      box-sizing: border-box;
    }

    #main-menu .hidden {
      display: none !important;
    }

    /* CINEMATIC BACKGROUND */

    #main-menu .ff-menu-background {
      position: absolute;
      inset: 0;

      background-image:
        url("./assets/textures/firefly-menu-bg.png");

      background-color: #05101e;
      background-size: cover;
      background-position: center 48%;
      background-repeat: no-repeat;

      transform: none;
    }

    /* GRADIENT TO KEEP LEFT-SIDE TEXT READABLE */

    #main-menu .ff-menu-shade {
      position: absolute;
      inset: 0;

      background:
        linear-gradient(
          90deg,
          rgba(2, 9, 20, .91) 0%,
          rgba(3, 12, 25, .83) 21%,
          rgba(3, 13, 26, .52) 39%,
          rgba(4, 10, 19, .09) 68%,
          rgba(1, 8, 16, .17) 100%
        ),
        linear-gradient(
          0deg,
          rgba(1, 8, 17, .74) 0%,
          transparent 20%,
          transparent 81%,
          rgba(1, 7, 14, .26) 100%
        );
    }

    /* OVERALL LAYOUT */

    #main-menu .ff-menu-layout {
      position: relative;
      z-index: 1;

      min-height: 100%;
      height: 100%;

      display: flex;
      flex-direction: column;
      justify-content: center;

      padding:
        clamp(24px, 4vw, 64px)
        clamp(28px, 5.5vw, 90px);
    }

    #main-menu .ff-menu-main {
      width: min(470px, 48vw);
      max-height: calc(100vh - 100px);

      overflow-y: auto;
      scrollbar-width: thin;

      padding: 8px 5px 8px 0;
    }

    /* FIREFLY METALLIC TITLE */

    #main-menu .ff-menu-brand h1 {
      margin: 14px 0 1px;

      font-family:
        "Arial Black",
        "Segoe UI",
        Arial,
        sans-serif;

      font-size: clamp(45px, 5.4vw, 82px);
      font-weight: 900;
      letter-spacing: .135em;
      line-height: 1.1;
      white-space: nowrap;

      background: linear-gradient(
        180deg,
        #ffffff 0%,
        #edf4fb 40%,
        #9aabb9 94%
      );

      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;

      filter:
        drop-shadow(0 4px 8px rgba(0, 0, 0, .8));
    }

    /* SMALL TOP LABEL */

    #main-menu .ff-menu-eyebrow {
      display: flex;
      align-items: center;
      gap: 9px;

      color: #a4c9de;

      font: 700 9px Consolas, monospace;
      letter-spacing: .16em;
    }

    #main-menu .ff-menu-pulse {
      width: 7px;
      height: 7px;
      flex: 0 0 auto;

      border-radius: 50%;
      background: #43e0ff;
      box-shadow: 0 0 13px #35d9ff;
    }

    /* THE HUMAN ELEMENT */

    #main-menu .ff-menu-subtitle {
      color: #52e5ff;

      font: 800 clamp(13px, 1.5vw, 19px)
        "Segoe UI", Arial, sans-serif;

      letter-spacing: .24em;
      white-space: nowrap;

      text-shadow:
        0 0 18px rgba(43, 216, 255, .38);
    }

    #main-menu .ff-menu-description {
      margin: 12px 0 0;

      color: #d4e6f2;

      font-size: 11px;
      font-weight: 600;
      letter-spacing: .12em;
      line-height: 1.5;
      text-transform: uppercase;
    }

    /* CYAN DIVIDER */

    #main-menu .ff-menu-rule {
      width: min(330px, 100%);
      height: 1px;
      margin: 25px 0 23px;

      background: linear-gradient(
        90deg,
        #43dfff,
        rgba(67, 223, 255, .23),
        transparent
      );

      box-shadow:
        0 0 13px rgba(53, 217, 255, .34);
    }

    /* MENU SECTIONS */

    #main-menu .ff-menu-section {
      width: min(310px, 100%);

      display: grid;
      gap: 10px;

      animation: ffMenuAppear .25s ease-out;
    }

    @keyframes ffMenuAppear {
      from {
        opacity: 0;
        transform: translateY(7px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* MAIN MENU BUTTONS */

    #main-menu .ff-menu-button {
      width: 100%;
      min-height: 46px;
      padding: 10px 14px;

      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;

      text-align: left;

      font: 700 12px "Segoe UI", Arial, sans-serif;
      letter-spacing: .09em;
      color: #e1f3ff;

      border: 1px solid rgba(78, 182, 222, .42);
      border-radius: 3px;

      background: linear-gradient(
        100deg,
        rgba(11, 36, 55, .93),
        rgba(5, 23, 37, .81)
      );

      box-shadow:
        inset 0 1px rgba(230, 255, 255, .06),
        0 7px 14px rgba(0, 0, 0, .22);

      cursor: pointer;

      transition:
        border-color .18s ease,
        background .18s ease,
        transform .18s ease;
    }

    #main-menu .ff-menu-button:hover:not(:disabled),
    #main-menu .ff-menu-button:focus-visible {
      transform: translateX(4px);

      border-color: #76ebff;
      color: #ffffff;

      background: linear-gradient(
        100deg,
        rgba(12, 88, 116, .9),
        rgba(6, 31, 49, .92)
      );

      box-shadow:
        0 0 19px rgba(53, 217, 255, .18);
    }

    /* ACTIVE BUTTON */

    #main-menu .ff-menu-primary {
      border-color: #42e0ff;

      background: linear-gradient(
        100deg,
        rgba(6, 100, 134, .9),
        rgba(9, 41, 64, .9)
      );

      box-shadow:
        0 0 17px rgba(53, 217, 255, .21),
        inset 0 0 16px rgba(53, 217, 255, .08);
    }

    /* EXIT BUTTON */

    #main-menu .ff-menu-danger {
      border-color: #ff6476;
      color: #ffbdc5;
    }

    #main-menu .ff-menu-danger:hover:not(:disabled) {
      border-color: #ff6476;
      background: #602035;
    }

    /* BUTTON ICONS */

    #main-menu .ff-menu-icon {
      width: 25px;
      flex: 0 0 25px;

      color: #6fdaff;

      font-size: 20px;
      font-weight: 400;
      line-height: 1;
      text-align: center;
    }

    #main-menu .ff-menu-chevron {
      margin-left: auto;

      color: #6fc9e6;

      font-size: 21px;
      font-weight: 300;
    }

    #main-menu .ff-menu-button:disabled {
      opacity: .43;
      cursor: not-allowed;
    }

    /* INNER SECTION HEADINGS */

    #main-menu .ff-menu-section-title {
      margin: 0 0 3px;

      color: #e9f7ff;

      font: 800 16px "Segoe UI", Arial, sans-serif;
      letter-spacing: .13em;
    }

    #main-menu .ff-menu-hint {
      margin: 0 0 9px;

      color: #adc6d7;

      font-size: 12px;
      line-height: 1.6;
    }

    #main-menu .ff-menu-label {
      color: #87e2ff;

      font: 700 10px Consolas, monospace;
      letter-spacing: .1em;
    }

    /* PLAYER NAME INPUT */

    #main-menu .ff-menu-input {
      width: 100%;
      min-height: 44px;
      padding: 10px 12px;

      background: rgba(5, 20, 34, .95);
      color: #f0faff;

      border: 1px solid rgba(73, 194, 228, .55);
      border-radius: 3px;

      outline: none;
      font-size: 14px;

      user-select: text;
    }

    #main-menu .ff-menu-input:focus {
      border-color: #74eaff;

      box-shadow:
        0 0 0 2px rgba(45, 196, 244, .15);
    }

    #main-menu .ff-menu-input::placeholder {
      color: #7a9aaf;
    }

    #main-menu .ff-menu-error {
      margin: 0;
      color: #ffa5b3;
      font-size: 12px;
    }

    #main-menu .ff-menu-mini-note {
      margin: 2px 0 9px;

      color: #99b6c9;

      font-size: 10px;
      line-height: 1.6;
    }

    /* BACK BUTTON */

    #main-menu .ff-menu-back {
      border: none;
      background: transparent;
      color: #9fdcf0;

      padding: 9px 0;
      min-height: 30px;

      font: 700 11px Consolas, monospace;
      letter-spacing: .07em;

      justify-content: flex-start;
      cursor: pointer;
    }

    #main-menu .ff-menu-back:hover {
      background: transparent;
      box-shadow: none;
      color: #ffffff;
    }

    /* SAVED GAME PREVIEW */

    #main-menu .ff-save-preview {
      min-height: 100px;
      padding: 16px;

      color: #c3dfed;

      background: rgba(5, 21, 37, .93);
      border: 1px solid rgba(76, 176, 207, .44);
      border-radius: 3px;

      font-size: 12px;
      line-height: 1.75;
    }

    #main-menu .ff-save-preview strong {
      display: block;
      color: #76e5ff;
      font-size: 16px;
    }

    /* SETTINGS */

    #main-menu .ff-menu-setting {
      min-height: 46px;
      padding: 11px 14px;

      display: flex;
      justify-content: space-between;

      background: rgba(7, 28, 45, .9);
      border: 1px solid rgba(53, 217, 255, .35);
      border-radius: 3px;

      color: #d5efff;

      font: 700 12px Consolas, monospace;
      letter-spacing: .08em;

      cursor: pointer;
    }

    #main-menu .ff-menu-setting strong {
      color: #62e6ff;
    }

    #main-menu .ff-menu-setting:hover {
      border-color: #79ebff;
      background: rgba(19, 73, 96, .91);
    }

    /* FOOTER */

    #main-menu .ff-menu-footer {
      position: absolute;

      left: clamp(28px, 5.5vw, 90px);
      right: clamp(28px, 5.5vw, 90px);
      bottom: clamp(18px, 3vw, 34px);

      display: flex;
      justify-content: space-between;
      gap: 20px;

      color: #9cb5c7;

      font: 700 10px Consolas, monospace;
      letter-spacing: .12em;

      text-shadow: 0 2px 8px #000000;
    }

    /* SMALLER SCREENS */

    @media (max-width: 720px) {
      #main-menu .ff-menu-background {
        background-position: 48% center;
      }

      #main-menu .ff-menu-shade {
        background: linear-gradient(
          90deg,
          rgba(2, 9, 20, .95),
          rgba(2, 10, 21, .73) 75%,
          rgba(2, 10, 20, .38)
        );
      }

      #main-menu .ff-menu-layout {
        padding: 24px;
      }

      #main-menu .ff-menu-main {
        width: min(370px, 100%);
        max-height: calc(100vh - 70px);
      }

      #main-menu .ff-menu-brand h1 {
        font-size: clamp(38px, 9vw, 58px);
      }

      #main-menu .ff-menu-subtitle {
        font-size: 12px;
        letter-spacing: .15em;
      }

      #main-menu .ff-menu-description {
        font-size: 10px;
      }

      #main-menu .ff-menu-footer {
        left: 24px;
        right: 24px;
        bottom: 10px;
        font-size: 8px;
      }

      #main-menu .ff-menu-footer span:last-child {
        display: none;
      }
    }

    @media (max-height: 570px) {
      #main-menu .ff-menu-layout {
        justify-content: flex-start;
        padding-top: 20px;
      }

      #main-menu .ff-menu-rule {
        margin: 15px 0;
      }

      #main-menu .ff-menu-footer {
        bottom: 9px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #main-menu .ff-menu-section,
      #main-menu .ff-menu-button {
        animation: none;
        transition: none;
      }
    }
      

/* ===== PREMIUM CYBERPUNK MENU BUTTONS ===== */

#main-menu .ff-menu-section {
  width: min(295px, 100%);
  gap: 6px;
}

#main-menu .ff-menu-button {
  position: relative;
  width: 100%;
  min-height: 47px;
  padding: 0 15px;

  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;

  color: #c7d6e2;
  font-family: "Bahnschrift", "Arial Narrow", sans-serif;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.07em;

  border: 1px solid rgba(57, 145, 181, 0.45);
  border-radius: 0;

  background: linear-gradient(
    100deg,
    rgba(7, 29, 46, 0.94),
    rgba(4, 19, 33, 0.92)
  );

  clip-path: polygon(
    8px 0,
    calc(100% - 8px) 0,
    100% 8px,
    100% calc(100% - 8px),
    calc(100% - 8px) 100%,
    8px 100%,
    0 calc(100% - 8px),
    0 8px
  );

  transition:
    background 0.18s ease,
    color 0.18s ease,
    filter 0.18s ease;
}

#main-menu .ff-menu-icon {
  width: 28px;
  height: 28px;
  flex: 0 0 28px;

  display: flex;
  align-items: center;
  justify-content: center;
  color: #8cb6cb;
}

#main-menu .ff-menu-icon svg {
  width: 25px;
  height: 25px;
  display: block;
}

#main-menu .ff-menu-chevron {
  display: none;
}

/* NEW GAME BUTTON */

#main-menu .ff-menu-button.ff-menu-primary {
  background: linear-gradient(
    100deg,
    rgba(5, 83, 112, 0.94),
    rgba(5, 33, 53, 0.95)
  );

  border-color: #34dfff;
  color: #e7faff;

  filter: drop-shadow(
    0 0 5px rgba(0, 204, 255, 0.3)
  );
}

#main-menu .ff-menu-primary .ff-menu-icon {
  color: #35e5ff;
}

/* HOVER EFFECT */

#main-menu .ff-menu-button:hover:not(:disabled),
#main-menu .ff-menu-button:focus-visible {
  background: linear-gradient(
    100deg,
    rgba(11, 94, 124, 0.96),
    rgba(6, 42, 64, 0.96)
  );

  border-color: #77edff;
  color: #ffffff;

  filter: drop-shadow(
    0 0 8px rgba(0, 215, 255, 0.48)
  );

  outline: none;
}

#main-menu .ff-menu-button:hover .ff-menu-icon {
  color: #60eaff;
}

/* DISABLED BUTTON */

#main-menu .ff-menu-button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  filter: none;
}

/* EXIT CONFIRMATION */

#main-menu .ff-menu-button.ff-menu-danger {
  border-color: #fa6278;
  color: #ffc0ca;
  background: rgba(87, 17, 36, 0.92);
}

  `;

  document.head.appendChild(style);
}

// ========================================================
// MENU BUTTON FUNCTIONALITY
// ========================================================

function bindMenuEvents() {
  const find = (id) =>
    menuContainer.querySelector(`#${id}`);

  // Main navigation
  find("btn-new-game").addEventListener(
    "click",
    () => showSection("setup")
  );

  find("btn-settings").addEventListener(
    "click",
    () => showSection("settings")
  );

  find("btn-exit").addEventListener(
    "click",
    () => showSection("exit")
  );

  // Back buttons
  find("btn-back-to-main").addEventListener(
    "click",
    () => showSection("start")
  );

  find("btn-back-from-continue").addEventListener(
    "click",
    () => showSection("start")
  );

  find("btn-back-from-settings").addEventListener(
    "click",
    () => showSection("start")
  );

  find("btn-cancel-exit").addEventListener(
    "click",
    () => showSection("start")
  );

  // Exit Electron window
  find("btn-confirm-exit").addEventListener(
    "click",
    () => window.close()
  );

  // ====================================================
  // CONTINUE GAME
  // ====================================================

  find("btn-continue").addEventListener(
    "click",
    async () => {
      showSection("continue");

      const preview = find("save-preview");
      const loadButton = find("btn-load-game");

      preview.textContent = "Checking saved session…";
      loadButton.disabled = true;
      cachedSave = null;

      try {
        cachedSave = await loadGame();

        if (!cachedSave) {
          preview.textContent =
            "No saved game was found.";
          return;
        }

        preview.replaceChildren();

        const name = document.createElement("strong");
        name.textContent =
          cachedSave.playerName || "Player";

        const info = document.createElement("div");
        info.textContent =
          `Day ${cachedSave.day ?? 1} · ` +
          `${cachedSave.location || "home"}`;

        const stats = document.createElement("div");
        stats.textContent =
          `Focus ${cachedSave.focus ?? 100} · ` +
          `Stress ${cachedSave.stress ?? 0}`;

        const progress = document.createElement("div");
        progress.textContent =
          `Missions completed: ` +
          `${(cachedSave.completedMissions || []).length} / 10`;

        preview.append(
          name,
          info,
          stats,
          progress
        );

        loadButton.disabled = false;

      } catch (error) {
        console.error(
          "Save preview failed:",
          error
        );

        preview.textContent =
          "The saved session could not be loaded.";
      }
    }
  );

  // Load saved game
  find("btn-load-game").addEventListener(
    "click",
    async () => {
      const button = find("btn-load-game");

      if (!cachedSave || button.disabled) {
        return;
      }

      button.disabled = true;
      hide();

      try {
        await onContinueCallback?.(cachedSave);
      } catch (error) {
        console.error(
          "Could not continue game:",
          error
        );

        showMainMenu();
      }
    }
  );

  // ====================================================
  // NEW GAME
  // ====================================================

  find("btn-start-game").addEventListener(
    "click",
    async () => {
      const nameInput = find("input-player-name");
      const name = nameInput.value.trim();
      const error = find("menu-name-error");

      if (!name) {
        error.textContent =
          "Please enter your name to continue.";

        error.classList.remove("hidden");
        nameInput.focus();
        return;
      }

      error.classList.add("hidden");

      // Preserve existing Standard difficulty
      gameState.playerName = name;
      gameState.difficulty = "standard";
      gameState.isNewGame = true;

      const button = find("btn-start-game");
      button.disabled = true;

      hide();

      try {
        await onStartCallback?.({
          name,
          difficulty: "standard"
        });

      } catch (exception) {
        console.error(
          "New game could not start:",
          exception
        );

        menuContainer.style.display = "block";

        showSection("setup");

        error.textContent =
          "Unable to start the game. Check the console.";

        error.classList.remove("hidden");

      } finally {
        button.disabled = false;
      }
    }
  );

  // Enter key starts the game
  find("input-player-name").addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        find("btn-start-game").click();
      }
    }
  );

  // ====================================================
  // AUDIO SETTINGS
  // ====================================================

  find("btn-menu-audio").addEventListener(
    "click",
    () => {
      const audio = window.__audioManager;

      if (!audio) return;

      audio.setMuted(!audio.isMuted());

      updateSettingsLabels();
    }
  );

  // ====================================================
  // GRAPHICS SETTINGS
  // ====================================================

  find("btn-menu-graphics").addEventListener(
    "click",
    () => {
      gameState.graphicsQuality =
        gameState.graphicsQuality === "high"
          ? "low"
          : "high";

      updateSettingsLabels();
    }
  );

  // Escape returns to main menu
  menuContainer.addEventListener(
    "keydown",
    (event) => {
      if (
        event.key !== "Escape" ||
        !isMenuVisible()
      ) {
        return;
      }

      event.stopPropagation();
      event.preventDefault();

      showSection("start");
    }
  );
}

// ========================================================
// UPDATE SETTINGS BUTTON LABELS
// ========================================================

function updateSettingsLabels() {
  if (!menuContainer) return;

  const audio = window.__audioManager;

  menuContainer.querySelector(
    "#menu-audio-value"
  ).textContent =
    audio?.isMuted?.() ? "OFF" : "ON";

  menuContainer.querySelector(
    "#menu-graphics-value"
  ).textContent =
    gameState.graphicsQuality === "low"
      ? "LOW"
      : "HIGH";
}

// ========================================================
// SHOW DIFFERENT MENU SECTIONS
// ========================================================

function showSection(section) {
  if (!menuContainer) return;

  const sections = {
    start: "menu-start-section",
    setup: "menu-setup-section",
    continue: "menu-continue-section",
    settings: "menu-settings-section",
    exit: "menu-exit-section"
  };

  for (const id of Object.values(sections)) {
    menuContainer
      .querySelector(`#${id}`)
      .classList.add("hidden");
  }

  menuContainer
    .querySelector(
      `#${sections[section] || sections.start}`
    )
    .classList.remove("hidden");

  if (section === "start") {
    checkSaveExists();

  } else if (section === "setup") {
    menuContainer.querySelector(
      "#input-player-name"
    ).focus();

  } else if (section === "settings") {
    updateSettingsLabels();
  }
}

// ========================================================
// CHECK FOR EXISTING SAVED GAME
// ========================================================

async function checkSaveExists() {
  const button = menuContainer?.querySelector(
    "#btn-continue"
  );

  if (!button) return;

  button.disabled = true;

  try {
    button.disabled = !(await saveExists());
  } catch (error) {
    console.error(
      "Could not check save:",
      error
    );

    button.disabled = true;
  }
}

// ========================================================
// SHOW MAIN MENU AGAIN
// ========================================================

export function showMainMenu() {
  if (!menuContainer) return;

  menuContainer.style.display = "block";

  const nameInput = menuContainer.querySelector(
    "#input-player-name"
  );

  if (nameInput) {
    nameInput.value = "";
  }

  menuContainer.querySelector(
    "#menu-name-error"
  )?.classList.add("hidden");

  showSection("start");
}

// ========================================================
// HIDE MENU
// ========================================================

function hide() {
  if (menuContainer) {
    menuContainer.style.display = "none";
  }
}

// ========================================================
// CHECK MENU VISIBILITY
// ========================================================

export function isMenuVisible() {
  return Boolean(
    menuContainer &&
    menuContainer.style.display !== "none"
  );
}
