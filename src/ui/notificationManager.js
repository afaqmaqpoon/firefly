
 // Notifications and HUD presentation

function installPresentation() {
  if (document.getElementById("ffhud-polish-styles")) return;

  const style = document.createElement("style");
  style.id = "ffhud-polish-styles";

  style.textContent = `
    #hud .ffhud-brand {
      top: 10px;
      left: 18px;
      width: 236px;
      height: 67px;
      background: url("./assets/textures/firefly-title-logo.png") left center / contain no-repeat;
    }

    #hud .ffhud-brand > span {
      display: none;
    }

    #hud .ffhud-panel {
      pointer-events: auto;
      background: linear-gradient(
        135deg,
        rgba(4, 25, 40, .63),
        rgba(2, 14, 26, .58) 70%
      );
      border-color: rgba(53, 207, 236, .51);
      backdrop-filter: blur(6px);
      box-shadow:
        0 6px 21px rgba(0, 0, 0, .30),
        inset 0 1px rgba(130, 238, 252, .06);
      transition:
        background .22s ease,
        border-color .22s ease,
        backdrop-filter .22s ease,
        box-shadow .22s ease;
    }

    #hud .ffhud-panel:hover,
    #hud .ffhud-panel:focus-within {
      background: linear-gradient(
        135deg,
        rgba(4, 27, 43, .97),
        rgba(2, 17, 29, .96) 70%
      );
      border-color: rgba(76, 239, 255, .96);
      backdrop-filter: blur(13px);
      box-shadow:
        0 10px 30px rgba(0, 0, 0, .54),
        0 0 21px rgba(15, 206, 246, .23),
        inset 0 1px rgba(159, 246, 255, .15);
    }

    #hud .ffhud-comms-incoming {
      animation: ffhud-comms-flash 1.6s ease-out;
    }

    @keyframes ffhud-comms-flash {
      0%, 100% {
        border-color: rgba(53, 207, 236, .51);
      }

      25%, 65% {
        border-color: #7af2ff;
        box-shadow:
          0 0 32px rgba(38, 231, 255, .57),
          inset 0 0 18px rgba(38, 231, 255, .12);
      }
    }

    body > .ff-hotspot-tooltip {
      left: 50% !important;
      top: auto !important;
      bottom: 53px;
      transform: translateX(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      min-width: 246px;
      max-width: min(460px, 76vw);
      min-height: 66px;
      padding: 11px 22px;
      border-radius: 5px;
      border: 1px solid rgba(67, 230, 255, .9);
      background: linear-gradient(
        115deg,
        rgba(3, 21, 34, .96),
        rgba(4, 29, 43, .92)
      );
      box-shadow:
        0 0 0 1px rgba(67, 230, 255, .1),
        0 0 23px rgba(18, 208, 247, .22),
        0 12px 28px rgba(0, 0, 0, .38),
        inset 0 0 20px rgba(17, 158, 189, .08);
      color: #ebfdff;
      font: 700 13px "Bahnschrift", "Segoe UI", sans-serif;
      letter-spacing: .07em;
      text-transform: uppercase;
      text-align: center;
      white-space: normal;
      pointer-events: none;
      animation: ffhud-interact-appear .18s ease-out;
    }

    body > .ff-hotspot-tooltip::before,
    body > .ff-hotspot-tooltip::after {
      content: "";
      position: absolute;
      width: 18px;
      height: 18px;
      pointer-events: none;
    }

    body > .ff-hotspot-tooltip::before {
      left: -1px;
      top: -1px;
      border-left: 3px solid #63eeff;
      border-top: 3px solid #63eeff;
    }

    body > .ff-hotspot-tooltip::after {
      right: -1px;
      bottom: -1px;
      border-right: 3px solid #63eeff;
      border-bottom: 3px solid #63eeff;
    }

    body > .ff-hotspot-tooltip .ff-hotspot-key {
      display: grid;
      place-items: center;
      min-width: 43px;
      min-height: 43px;
      padding: 6px;
      flex: none;
      border-radius: 5px;
      border: 2px solid #46edff;
      background: rgba(9, 94, 125, .24);
      box-shadow:
        0 0 12px rgba(48, 221, 249, .25),
        inset 0 0 12px rgba(48, 221, 249, .10);
      color: #dbfeff;
      font: 800 18px Consolas, monospace;
      letter-spacing: 0;
      text-shadow: 0 0 10px #53eaff;
    }

    @keyframes ffhud-interact-appear {
      from {
        opacity: 0;
        transform: translate(-50%, 8px);
      }

      to {
        opacity: 1;
        transform: translate(-50%, 0);
      }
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
      visibility: hidden;
    }

    @media (max-width: 1050px) {
      #hud .ffhud-brand {
        width: 208px;
        height: 59px;
      }
    }

    @media (max-width: 700px) {
      #hud .ffhud-brand {
        display: none;
      }

      body > .ff-hotspot-tooltip {
        bottom: 27px;
        min-height: 55px;
        min-width: 215px;
        font-size: 11px;
      }

      body > .ff-hotspot-tooltip .ff-hotspot-key {
        min-width: 36px;
        min-height: 36px;
        font-size: 15px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #hud .ffhud-panel,
      body > .ff-hotspot-tooltip {
        transition: none;
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);
}

export function createNotificationManager(root) {
  installPresentation();

  // Communications delivery
  function push(config = {}) {
    const notification = {
      title: String(config.title || "Notification"),
      message: String(config.message || ""),
      icon: config.icon || "!",
      duration: config.duration ?? 5000,
      variant: config.variant || "info",
      onClick:
        typeof config.onClick === "function"
          ? config.onClick
          : null
    };

    const delivered =
      window.__fireflyHudCommsHook?.(notification);

    if (delivered) {
      const panel = document.querySelector(
        "#hud .ffhud-comms"
      );

      if (panel) {
        panel.classList.remove(
          "ffhud-comms-incoming"
        );

        void panel.offsetWidth;

        panel.classList.add(
          "ffhud-comms-incoming"
        );
      }
    }

    return delivered === true;
  }

  function dismiss() {
    return false;
  }

  function clearAll() {
    // Comms history is owned by gameState for save and load.
  }

  return {
    push,
    dismiss,
    clearAll
  };
}
