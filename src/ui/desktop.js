
import { gameState } from "../core/gameState.js";
import { saveGame } from "../core/saveManager.js";

export function createDesktop(root, handlers = {}) {
  const element = document.createElement("section");
  element.className = "desktop-overlay hidden";

  element.innerHTML = `
    <div class="desktop-shell">
      <div class="desktop-header">
        <div class="desktop-user">
          <div
            class="desktop-avatar"
            data-desktop-avatar
          >U</div>

          <div class="desktop-user-info">
            <span
              class="desktop-user-name"
              data-desktop-name
            >User</span>

            <span
              class="desktop-user-sub"
              data-desktop-sub
            >Personal PC</span>
          </div>
        </div>

        <button
          type="button"
          class="close-btn"
          data-desktop-close
          title="Close"
        >X</button>
      </div>

      <div
        class="desktop-grid"
        data-desktop-grid
      ></div>

      <div
        class="desktop-window-host hidden"
        data-desktop-window
      ></div>

      <div class="desktop-taskbar">
        <span
          class="desktop-time"
          data-desktop-time
        >08:00</span>

        <span
          class="desktop-day"
          data-desktop-day
        >Day 1</span>
      </div>
    </div>
  `;

  root.appendChild(element);

  const grid = element.querySelector(
    "[data-desktop-grid]"
  );

  const windowHost = element.querySelector(
    "[data-desktop-window]"
  );

  const titleName = element.querySelector(
    "[data-desktop-name]"
  );

  const titleSub = element.querySelector(
    "[data-desktop-sub]"
  );

  const avatar = element.querySelector(
    "[data-desktop-avatar]"
  );

  const timeEl = element.querySelector(
    "[data-desktop-time]"
  );

  const dayEl = element.querySelector(
    "[data-desktop-day]"
  );

  const badges = {
    mail: 0,
    messages: 0
  };

  let machineType = "home";
  let currentApps = [];
  let windowOpen = false;

  let bootTimer = null;
  let bootOverlay = null;

  const bootSteps = [
    "Creating Resume.pdf",
    "Generating Cover_Letter.txt",
    "Preparing Career_Profile.txt",
    "Loading desktop applications"
  ];

  // Workstation setup

  function stopBoot() {
    if (bootTimer !== null) {
      clearInterval(bootTimer);
      bootTimer = null;
    }

    bootOverlay?.remove();
    bootOverlay = null;
  }

  function showFirstBoot() {
    if (
      gameState.storyFlags?.personalPcInitialized
    ) {
      return;
    }

    stopBoot();

    const shell = element.querySelector(
      ".desktop-shell"
    );

    bootOverlay = document.createElement("div");

    bootOverlay.setAttribute(
      "role",
      "status"
    );

    bootOverlay.setAttribute(
      "aria-live",
      "polite"
    );

    Object.assign(bootOverlay.style, {
      position: "absolute",
      inset: "0",
      zIndex: "12",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: "clamp(20px, 5vw, 58px)",
      color: "#e6faff",
      background:
        "linear-gradient(145deg,#071524,#0a2438 65%,#061320)",
      fontFamily:
        "Bahnschrift, Segoe UI, Arial, sans-serif",
      textAlign: "left"
    });

    const inner = document.createElement("div");
    inner.style.width = "min(560px, 100%)";

    inner.innerHTML = `
      <div style="
        font-size:11px;
        letter-spacing:.28em;
        color:#50dbf5;
        margin-bottom:14px
      ">
        FIREFLY OS / PERSONAL WORKSTATION
      </div>

      <h2 style="
        margin:0 0 8px;
        font-size:clamp(20px,3vw,31px);
        font-weight:700;
        color:#f1fcff
      ">
        Setting up your workspace
      </h2>

      <p style="
        margin:0 0 26px;
        font-size:13px;
        color:#99bbcf
      ">
        Preparing your documents and applications...
      </p>

      <div
        data-boot-steps
        style="
          display:grid;
          gap:12px;
          margin-bottom:26px
        "
      ></div>

      <div style="
        height:6px;
        border-radius:6px;
        background:#19384b;
        overflow:hidden
      ">
        <div
          data-boot-bar
          style="
            width:0;
            height:100%;
            background:#48ddf5;
            box-shadow:0 0 12px #24c5ee;
            transition:width .35s ease
          "
        ></div>
      </div>

      <div
        data-boot-percent
        style="
          font-size:11px;
          letter-spacing:.14em;
          color:#63d9ed;
          margin-top:10px;
          text-align:right
        "
      >0%</div>
    `;

    bootOverlay.appendChild(inner);
    shell.appendChild(bootOverlay);

    let step = 0;

    const stepsNode = inner.querySelector(
      "[data-boot-steps]"
    );

    const bar = inner.querySelector(
      "[data-boot-bar]"
    );

    const percent = inner.querySelector(
      "[data-boot-percent]"
    );

    function renderBoot() {
      stepsNode.innerHTML = bootSteps.map(
        (label, index) => {
          const finished = index < step;
          const active = index === step;

          const color = finished
            ? "#61e7cd"
            : active
              ? "#55e1fb"
              : "#54778b";

          const symbol = finished
            ? "✓"
            : active
              ? "◉"
              : "○";

          return `
            <div style="
              display:flex;
              gap:12px;
              align-items:center;
              color:${color};
              font-size:13px
            ">
              <span style="
                width:18px;
                text-align:center
              ">${symbol}</span>

              <span>${label}</span>
            </div>
          `;
        }
      ).join("");

      const completion = Math.round(
        100 * step / bootSteps.length
      );

      bar.style.width = `${completion}%`;
      percent.textContent = `${completion}%`;
    }

    renderBoot();

    bootTimer = window.setInterval(() => {
      step += 1;
      renderBoot();

      if (step < bootSteps.length) {
        return;
      }

      stopBoot();

      gameState.storyFlags ??= {};

      gameState.storyFlags.personalPcInitialized =
        true;

      saveGame().catch((error) => {
        console.warn(
          "Workspace setup save failed",
          error
        );
      });

    }, 650);
  }

  const HOME_APPS = [
    {
      id: "mail",
      label: "Mail",
      icon: "M",
      badge: 0
    },
    {
      id: "job-portal",
      label: "Job Portal",
      icon: "J",
      badge: 0
    },
    {
      id: "library",
      label: "Library",
      icon: "L",
      badge: 0
    },
    {
      id: "files",
      label: "Files",
      icon: "F",
      badge: 0
    },
    {
      id: "browser",
      label: "Browser",
      icon: "B",
      badge: 0
    },
    {
      id: "messages",
      label: "Messages",
      icon: "S",
      badge: 0
    }
  ];

  const WORK_APPS = [
    {
      id: "mail",
      label: "Mail",
      icon: "M",
      badge: 0
    },
    {
      id: "messages",
      label: "Messages",
      icon: "S",
      badge: 0
    },
    {
      id: "browser",
      label: "Browser",
      icon: "B",
      badge: 0
    },
    {
      id: "chat",
      label: "Chat",
      icon: "C",
      badge: 0
    },
    {
      id: "files",
      label: "Files",
      icon: "F",
      badge: 0
    },
    {
      id: "secure-send",
      label: "Secure Send",
      icon: "S",
      badge: 0
    },
    {
      id: "library",
      label: "Library",
      icon: "L",
      badge: 0
    }
  ];

  // Desktop icons

  const APP_ICONS = {
    mail: `
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
      />
      <path d="m3 7 9 6 9-6"/>
    `,

    messages: `
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l2-3.2A7.5 7.5 0 1 1 20 11.5Z"/>
      <path d="M8 11h8M8 14h5"/>
    `,

    "job-portal": `
      <rect
        x="3"
        y="7"
        width="18"
        height="14"
        rx="2"
      />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      <path d="M3 12h18M10 12v2h4v-2"/>
    `,

    library: `
      <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22Z"/>
      <path d="M4 4.5V19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M8 7h8M8 10h6"/>
    `,

    files: `
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>
    `,

    browser: `
      <circle cx="12" cy="12" r="9"/>
      <path d="M3 12h18"/>
      <path d="M12 3c-2.5 2.3-4 5.3-4 9s1.5 6.7 4 9"/>
      <path d="M12 3c2.5 2.3 4 5.3 4 9s-1.5 6.7-4 9"/>
    `,

    chat: `
      <path d="M4 5h16v11H9l-5 4Z"/>
      <path d="M8 9h8M8 12h5"/>
    `,

    "secure-send": `
      <rect
        x="5"
        y="10"
        width="14"
        height="11"
        rx="2"
      />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>
    `
  };

  // Desktop applications

  function renderGrid() {
    grid.innerHTML = currentApps.map(
      (app) => {
        const badge = Math.max(
          0,
          Math.floor(Number(app.badge) || 0)
        );

        const iconPath =
          APP_ICONS[app.id] || APP_ICONS.files;

        return `
          <button
            type="button"
            class="desktop-icon"
            data-app-id="${app.id}"
            aria-label="${app.label}${badge ? `, ${badge} unread` : ""}"
          >
            <span
              class="desktop-icon-visual"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                width="30"
                height="30"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                ${iconPath}
              </svg>
            </span>

            ${badge > 0
              ? `
                <span class="desktop-icon-badge">
                  ${badge > 99 ? "99+" : badge}
                </span>
              `
              : ""}

            <span class="desktop-icon-label">
              ${app.label}
            </span>
          </button>
        `;
      }
    ).join("");
  }

  function open(
    nextMachine = "home",
    options = {}
  ) {
    window.__inputBlocked = true;

    machineType = nextMachine;

    currentApps = (
      nextMachine === "work"
        ? WORK_APPS
        : HOME_APPS
    ).map(
      (app) => ({
        ...app,
        badge: badges[app.id] || 0
      })
    );

    if (options.playerName) {
      titleName.textContent = options.playerName;

      avatar.textContent = options.playerName
        .charAt(0)
        .toUpperCase();
    }

    titleSub.textContent =
      nextMachine === "work"
        ? "Orion Stack Workstation"
        : "Personal PC";

    if (options.time) {
      timeEl.textContent = options.time;
    }

    if (options.day) {
      dayEl.textContent = `Day ${options.day}`;
    }

    renderGrid();

    windowHost.classList.add("hidden");
    windowHost.innerHTML = "";
    windowOpen = false;

    element.classList.remove("hidden");

    applyBadges();

    if (nextMachine === "home") {
      showFirstBoot();
    }
  }

  function close() {
    stopBoot();

    window.__inputBlocked = false;

    element.classList.add("hidden");
    windowHost.classList.add("hidden");

    windowHost.innerHTML = "";
    windowOpen = false;
  }

  function setBadge(appId, count) {
    badges[appId] = count;

    const app = currentApps.find(
      (item) => item.id === appId
    );

    if (app) {
      app.badge = count;
      renderGrid();
    }
  }

  function clearBadge(appId) {
    setBadge(appId, 0);
  }

  function applyBadges() {
    for (const app of currentApps) {
      app.badge = badges[app.id] || 0;
    }

    renderGrid();
  }

  function updateClock(time, day) {
    if (time) {
      timeEl.textContent = time;
    }

    if (day) {
      dayEl.textContent = `Day ${day}`;
    }
  }

  // Application windows

  function showWindow(
    title,
    contentElement,
    options = {}
  ) {
    windowHost.innerHTML = "";

    const win = document.createElement("div");
    win.className = "desktop-window";

    const header = document.createElement("div");
    header.className = "desktop-window-header";

    header.innerHTML = `
      <span class="desktop-window-title">
        ${title}
      </span>

      <button
        type="button"
        class="close-btn"
        data-desktop-window-close
        title="Close"
      >X</button>
    `;

    const body = document.createElement("div");
    body.className = "desktop-window-body";
    body.appendChild(contentElement);

    win.appendChild(header);
    win.appendChild(body);

    windowHost.appendChild(win);
    windowHost.classList.remove("hidden");

    windowOpen = true;

    header
      .querySelector("[data-desktop-window-close]")
      .addEventListener("click", () => {
        closeWindow();
        options.onClose?.();
      });
  }

  function closeWindow() {
    windowHost.classList.add("hidden");
    windowHost.innerHTML = "";
    windowOpen = false;

    window.__inputBlocked =
      !element.classList.contains("hidden");
  }

  function isWindowOpen() {
    return windowOpen;
  }

  function isOpen() {
    return !element.classList.contains("hidden");
  }

  element.addEventListener("click", (event) => {
    if (
      event.target.closest(
        "[data-desktop-close]"
      )
    ) {
      close();
      handlers.onClose?.();
      return;
    }

    const icon = event.target.closest(
      "[data-app-id]"
    );

    if (icon) {
      const appId = icon.dataset.appId;

      handlers.onOpenApp?.(
        appId,
        {
          showWindow,
          closeWindow,
          machineType
        }
      );
    }
  });

  return {
    open,
    close,
    isOpen,
    setBadge,
    clearBadge,
    updateClock,
    showWindow,
    closeWindow,
    isWindowOpen,
    applyBadges
  };
}
