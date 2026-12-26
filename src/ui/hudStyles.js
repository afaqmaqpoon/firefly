
// Concept B HUD appearance

export function installHudStyles() {
  if (document.getElementById("ffhud-styles")) return;

  const style = document.createElement("style");
  style.id = "ffhud-styles";

  style.textContent = `
    #hud.ffhud-root {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 50;
      pointer-events: none;
      color: #dbf7ff;
      font-family: "Bahnschrift", "Segoe UI", Arial, sans-serif;
      font-size: 13px;
      opacity: 1;
      transition: opacity .18s ease;
      --ff-line: rgba(33, 222, 248, .78);
      --ff-soft: rgba(60, 180, 215, .19);
      --ff-cyan: #42e3f5;
      --ff-dim: #9dc8d7;
      --ff-panel: rgba(2, 17, 29, .91);
    }

    #hud.ffhud-root * {
      box-sizing: border-box;
    }

    #hud.ffhud-root button {
      font: inherit;
    }

    #hud .ffhud-brand {
      position: absolute;
      top: 21px;
      left: 24px;
      display: flex;
      align-items: center;
      gap: 11px;
      color: #e6fcff;
      text-shadow: 0 1px 12px #02111a;
    }

    #hud .ffhud-mark {
      display: grid;
      place-items: center;
      width: 32px;
      height: 37px;
      color: #42e3f5;
      filter: drop-shadow(
        0 0 7px rgba(37, 208, 246, .62)
      );
    }

    #hud .ffhud-brand-title {
      font-size: 22px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: .3em;
    }

    #hud .ffhud-brand-sub {
      margin-top: 7px;
      font-size: 9px;
      letter-spacing: .27em;
      color: #71d4e7;
    }

    #hud .ffhud-panel {
      position: absolute;
      border: 1px solid var(--ff-line);
      border-radius: 5px;
      background: linear-gradient(
        135deg,
        rgba(4, 27, 43, .95),
        var(--ff-panel) 63%
      );
      box-shadow:
        0 7px 29px rgba(0, 0, 0, .55),
        inset 0 1px rgba(130, 238, 252, .11),
        0 0 17px rgba(3, 216, 254, .11);
      backdrop-filter: blur(13px);
      padding: 13px 15px;
      min-width: 0;
      overflow: hidden;
      pointer-events: none;
    }

    #hud .ffhud-panel:before,
    #hud .ffhud-panel:after {
      content: "";
      position: absolute;
      width: 15px;
      height: 15px;
      pointer-events: none;
    }

    #hud .ffhud-panel:before {
      left: -1px;
      top: -1px;
      border-left: 3px solid #63e8ff;
      border-top: 3px solid #63e8ff;
    }

    #hud .ffhud-panel:after {
      right: -1px;
      bottom: -1px;
      border-right: 3px solid #63e8ff;
      border-bottom: 3px solid #63e8ff;
    }

    #hud .ffhud-panel button {
      -webkit-app-region: no-drag;
    }

    #hud .ffhud-mission {
      left: 18px;
      top: 90px;
      width: min(345px, calc(50vw - 35px));
    }

    #hud .ffhud-ledger {
      left: 18px;
      bottom: 22px;
      width: min(345px, calc(50vw - 35px));
      max-height: min(39vh, 385px);
      display: flex;
      flex-direction: column;
    }

    #hud .ffhud-clock {
      right: 18px;
      top: 17px;
      width: min(308px, calc(50vw - 35px));
      padding: 10px 14px;
    }

    #hud .ffhud-vitals {
      right: 18px;
      top: 100px;
      width: min(308px, calc(50vw - 35px));
    }

    #hud .ffhud-comms {
      right: 18px;
      bottom: 22px;
      width: min(308px, calc(50vw - 35px));
      max-height: 36vh;
      display: flex;
      flex-direction: column;
    }

    #hud .ffhud-topline {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      min-height: 22px;
      padding-bottom: 7px;
      border-bottom: 1px solid rgba(61, 180, 208, .35);
      margin-bottom: 9px;
    }

    #hud .ffhud-eyebrow {
      font-size: 11px;
      font-weight: 750;
      letter-spacing: .125em;
      text-transform: uppercase;
      color: var(--ff-cyan);
    }

    #hud .ffhud-index {
      font-size: 10px;
      color: #8fe5f5;
      letter-spacing: .12em;
      padding: 2px 6px;
      background: rgba(27, 191, 223, .09);
      border: 1px solid rgba(62, 221, 243, .32);
      border-radius: 3px;
    }

    #hud .ffhud-title {
      font-size: 17px;
      font-weight: 750;
      line-height: 1.28;
      letter-spacing: .055em;
      color: #f3fcff;
      margin-bottom: 7px;
    }

    #hud .ffhud-caption {
      font-size: 11px;
      letter-spacing: .14em;
      color: #5fc9df;
      margin-top: 12px;
      margin-bottom: 6px;
      text-transform: uppercase;
    }

    #hud .ffhud-copy {
      color: #c0d9e5;
      font-size: 12px;
      line-height: 1.45;
      overflow-wrap: anywhere;
    }

    #hud .ffhud-current {
      display: flex;
      gap: 9px;
      align-items: flex-start;
      color: #c6f3fa;
    }

    #hud .ffhud-current-symbol {
      width: 21px;
      height: 21px;
      border: 1px solid rgba(62, 227, 245, .55);
      border-radius: 50%;
      flex: none;
      display: grid;
      place-items: center;
      color: #4be9fc;
      font-size: 13px;
    }

    #hud .ffhud-clock-grid {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 13px;
    }

    #hud .ffhud-day {
      color: #7edcf0;
      font-weight: 750;
      letter-spacing: .12em;
      font-size: 12px;
    }

    #hud .ffhud-location {
      color: #9dc6d5;
      font-size: 10px;
      text-transform: uppercase;
      margin-top: 5px;
      letter-spacing: .075em;
    }

    #hud .ffhud-mail-count {
      display: block;
      margin-top: 2px;
      text-align: right;
      font-size: 9px;
      letter-spacing: .1em;
      color: #9ceafa;
    }

    #hud .ffhud-time {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: .015em;
      color: #d9faff;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    #hud .ffhud-meter {
      display: grid;
      grid-template-columns: 20px 63px 1fr 37px;
      align-items: center;
      gap: 8px;
      padding: 7px 0;
      border-bottom: 1px solid rgba(61, 180, 208, .13);
      min-width: 0;
    }

    #hud .ffhud-meter:last-child {
      border-bottom: none;
    }

    #hud .ffhud-icon {
      color: var(--ff-cyan);
      font-size: 15px;
    }

    #hud .ffhud-meter-name {
      font-size: 11px;
      color: #d1ecf4;
    }

    #hud .ffhud-meter-value {
      color: #e4f9fd;
      font-size: 11px;
      font-weight: 750;
      text-align: right;
      font-variant-numeric: tabular-nums;
    }

    #hud .ffhud-meter-track {
      height: 7px;
      background: rgba(42, 99, 118, .42);
      border: 1px solid rgba(70, 163, 188, .28);
      overflow: hidden;
      border-radius: 2px;
    }

    #hud .ffhud-meter-fill {
      height: 100%;
      width: var(--amount);
      background: #3de5f4;
      box-shadow: 0 0 10px rgba(31, 221, 250, .45);
    }

    #hud .ffhud-meter.is-danger .ffhud-meter-value,
    #hud .ffhud-meter.is-danger .ffhud-icon {
      color: #ff7186;
    }

    #hud .ffhud-meter.is-danger .ffhud-meter-fill {
      background: #ff526d;
      box-shadow: 0 0 8px #ff526d33;
    }

    #hud .ffhud-meter.is-caution .ffhud-meter-fill {
      background: #ffd06f;
      box-shadow: 0 0 8px #ffcb5633;
    }

    #hud .ffhud-meter.is-money {
      grid-template-columns: 20px 63px 1fr 60px;
    }

    #hud .ffhud-meter.is-money .ffhud-meter-track {
      display: none;
    }

    #hud .ffhud-meter.is-money .ffhud-meter-value {
      grid-column: 3 / 5;
      font-size: 13px;
    }

    #hud .ffhud-entry-scroller {
      pointer-events: auto;
      overflow-y: auto;
      overscroll-behavior: contain;
      min-height: 0;
      scrollbar-width: thin;
      scrollbar-color: rgba(65, 211, 238, .52) transparent;
    }

    #hud .ffhud-entry {
      display: grid;
      grid-template-columns: 21px 1fr;
      gap: 8px;
      padding: 7px 0;
      border-bottom: 1px solid rgba(75, 156, 183, .15);
    }

    #hud .ffhud-entry:last-child {
      border-bottom: 0;
    }

    #hud .ffhud-entry-mark {
      width: 17px;
      height: 17px;
      border-radius: 50%;
      border: 1px solid rgba(77, 203, 226, .45);
      display: grid;
      place-items: center;
      font-size: 11px;
      color: #40d9e7;
      margin-top: 1px;
    }

    #hud .ffhud-entry.is-evidence .ffhud-entry-mark {
      color: #91eaff;
      border-color: #64bed7;
    }

    #hud .ffhud-entry-main {
      min-width: 0;
    }

    #hud .ffhud-entry-title {
      font-size: 11.5px;
      font-weight: 650;
      line-height: 1.35;
      color: #ebfcff;
    }

    #hud .ffhud-entry-detail {
      font-size: 10.5px;
      line-height: 1.4;
      margin-top: 3px;
      color: #90b6c6;
      overflow-wrap: anywhere;
    }

    #hud .ffhud-empty {
      color: #8eacba;
      font-size: 11.5px;
      padding: 9px 0;
      line-height: 1.5;
    }

    #hud .ffhud-button {
      pointer-events: auto;
      cursor: pointer;
      border: 1px solid rgba(66, 209, 235, .40);
      border-radius: 3px;
      background: rgba(26, 93, 112, .18);
      color: #8fe9f9;
      font-size: 10px;
      padding: 5px 8px;
      line-height: 1.2;
    }

    #hud .ffhud-button:hover {
      background: rgba(37, 183, 215, .26);
      color: #fff;
    }

    #hud .ffhud-button:focus-visible {
      outline: 2px solid #e1fbff;
      outline-offset: 2px;
    }

    #hud .ffhud-button[disabled] {
      opacity: .5;
      cursor: default;
    }

    #hud .ffhud-archive-title {
      color: #8ed8ea;
      font-size: 11px;
      letter-spacing: .08em;
      padding-top: 9px;
    }

    #hud .ffhud-comms-body {
      pointer-events: auto;
      min-height: 0;
      overflow-y: auto;
      scrollbar-width: thin;
      scrollbar-color: #42aec2 transparent;
    }

    #hud .ffhud-comm {
      display: grid;
      grid-template-columns: 47px 1fr;
      gap: 10px;
      padding: 6px 0;
      border-bottom: 1px solid rgba(61, 180, 208, .2);
    }

    #hud .ffhud-comm:last-child {
      border-bottom: 0;
    }

    #hud .ffhud-portrait {
      width: 45px;
      height: 49px;
      border: 1px solid rgba(84, 227, 248, .6);
      border-radius: 4px;
      background: #10344a;
      overflow: hidden;
      display: grid;
      place-items: center;
    }

    #hud .ffhud-portrait svg {
      display: block;
      height: 100%;
      width: 100%;
    }

    #hud .ffhud-comm-from {
      font-size: 12px;
      color: #e5f9ff;
      font-weight: 750;
    }

    #hud .ffhud-comm-role {
      margin-top: 2px;
      font-size: 9px;
      color: #7ebacc;
      letter-spacing: .04em;
    }

    #hud .ffhud-comm-text {
      margin-top: 5px;
      font-size: 11px;
      color: #c3dfe9;
      line-height: 1.35;
      overflow-wrap: anywhere;
    }

    #hud .ffhud-comm-time {
      font-size: 10px;
      color: #80b8c9;
      white-space: nowrap;
    }

    #hud .ffhud-comm-button {
      display: block;
      width: 100%;
      border: 0;
      background: transparent;
      padding: 0;
      text-align: left;
      color: inherit;
      cursor: pointer;
      pointer-events: auto;
    }

    #hud .ffhud-comm-button:focus-visible {
      outline: 2px solid #e1fbff;
      outline-offset: 2px;
    }

    #hud .ffhud-comm-button:hover .ffhud-comm-from {
      color: #62efff;
    }

    #hud .ffhud-comm-unread {
      width: 6px;
      height: 6px;
      background: #fa536c;
      border-radius: 50%;
      display: inline-block;
      margin-left: 6px;
    }

    #hud .ffhud-hint {
      position: absolute;
      left: 50%;
      bottom: 27px;
      transform: translateX(-50%);
      display: flex;
      gap: 10px;
      align-items: center;
      font-size: 12px;
      font-weight: 650;
      white-space: nowrap;
      background: rgba(1, 15, 24, .88);
      border: 1px solid rgba(51, 228, 246, .8);
      border-radius: 5px;
      padding: 9px 14px;
      box-shadow: 0 0 16px rgba(27, 211, 248, .17);
      max-width: 40vw;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    #hud .ffhud-status {
      position: absolute;
      left: 50%;
      top: 22px;
      transform: translateX(-50%);
      max-width: min(445px, 33vw);
      padding: 9px 13px;
      text-align: center;
      background: rgba(3, 30, 41, .93);
      border: 1px solid rgba(65, 214, 240, .4);
      font-size: 12px;
      color: #bee8f0;
      border-radius: 4px;
      line-height: 1.3;
      box-shadow: 0 2px 13px rgba(0, 0, 0, .45);
    }

    #hud .ffhud-alert {
      position: absolute;
      top: 10%;
      left: 50%;
      transform: translateX(-50%);
      border: 1px solid rgba(251, 82, 96, .9);
      border-radius: 4px;
      padding: 11px 21px;
      background: rgba(62, 7, 20, .91);
      color: #ff9da7;
      text-shadow: 0 0 11px rgba(253, 54, 76, .4);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: .12em;
      text-transform: uppercase;
      text-align: center;
    }

    #hud .ffhud-unread-count {
      color: #ff8295;
      font-size: 11px;
    }

    #hud .ffhud-muted {
      color: #9cb9c6;
      font-size: 11px;
    }

    #hud .ffhud-collapsed .ffhud-entry-scroller,
    #hud .ffhud-collapsed .ffhud-comms-body,
    #hud .ffhud-collapsed .ffhud-footer {
      display: none;
    }

    body:has(.desktop-overlay:not(.hidden)) #hud.ffhud-root,
    body:has(.pc-overlay:not(.hidden)) #hud.ffhud-root,
    body:has(.phone-overlay:not(.hidden)) #hud.ffhud-root,
    body:has(.ff-pause-overlay:not(.hidden)) #hud.ffhud-root,
    body:has(.mission-complete-overlay.visible) #hud.ffhud-root,
    body:has(.final-report-overlay.visible) #hud.ffhud-root,
    body:has(.malware-overlay.visible) #hud.ffhud-root,
    body:has(.dialogue-overlay:not(.hidden)) #hud.ffhud-root,
    body:has(.library-overlay:not(.hidden)) #hud.ffhud-root {
      opacity: 0;
      pointer-events: none;
    }

    @media (max-height: 800px) {
      #hud .ffhud-brand { top: 13px; }
      #hud .ffhud-mission { top: 73px; }
      #hud .ffhud-vitals { top: 82px; }
      #hud .ffhud-ledger { max-height: 31vh; }
      #hud .ffhud-comms { max-height: 26vh; }
    }

    @media (max-width: 1050px) {
      #hud .ffhud-brand-title { font-size: 18px; }
      #hud .ffhud-brand-sub { font-size: 8px; }

      #hud .ffhud-mission,
      #hud .ffhud-ledger {
        left: 10px;
        width: 270px;
      }

      #hud .ffhud-clock,
      #hud .ffhud-vitals,
      #hud .ffhud-comms {
        right: 10px;
        width: 260px;
      }

      #hud .ffhud-panel { padding: 10px; }

      #hud .ffhud-meter {
        grid-template-columns: 15px 58px 1fr 32px;
        gap: 5px;
      }

      #hud .ffhud-hint { max-width: 36vw; }
    }

    @media (max-width: 700px) {
      #hud .ffhud-brand { display: none; }

      #hud .ffhud-mission {
        top: 10px;
        width: calc(50vw - 17px);
      }

      #hud .ffhud-clock {
        top: 10px;
        width: calc(50vw - 17px);
      }

      #hud .ffhud-vitals {
        top: 94px;
        width: calc(50vw - 17px);
      }

      #hud .ffhud-ledger {
        bottom: 12px;
        width: calc(50vw - 17px);
      }

      #hud .ffhud-comms {
        bottom: 12px;
        width: calc(50vw - 17px);
      }

      #hud .ffhud-hint { display: none; }

      #hud .ffhud-meter {
        grid-template-columns: 13px 1fr 30px;
        gap: 5px;
      }

      #hud .ffhud-meter-track { display: none; }
      #hud .ffhud-meter-value { grid-column: 3; }

      #hud .ffhud-meter.is-money .ffhud-meter-value {
        grid-column: 2 / 4;
      }

      #hud .ffhud-title { font-size: 14px; }
      #hud .ffhud-time { font-size: 19px; }
      #hud .ffhud-status { display: none; }
    }
  `;

  document.head.appendChild(style);
}
