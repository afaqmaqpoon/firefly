
import { startGameClock } from "../core/timeManager.js";
import { installHudStyles } from "./hudStyles.js";

// Mission presentation

const MISSION_ORDER = [
  { id: "mission_01_resume", title: "Your Application", start: "Open the Job Portal on your personal PC.", follow: "Review the form and decide which details are needed." },
  { id: "mission_02_offer", title: "A Message from Recruitment", start: "Check your inbox for a response to your application.", follow: "Review the message details and choose how to respond." },
  { id: "mission_03_fee", title: "One More Requirement", start: "Read the new message on your phone or PC.", follow: "Consider the request and decide what to do next." },
  { id: "mission_04_fake_hr", title: "First Day Inbox", start: "Open the work inbox at Orion Stack.", follow: "Continue reviewing the message before responding." },
  { id: "mission_05_invoice", title: "A Request from Upstairs", start: "Check the next request in your work inbox.", follow: "Review the details before making a decision." },
  { id: "mission_06_usb", title: "By the Printer", start: "Take a look around the shared printer area.", follow: "Consider what you have seen and choose a response." },
  { id: "mission_07_secure_send", title: "Bilal's File", start: "Check Team Chat and Bilal's document request.", follow: "Review the file and select how to deliver it." },
  { id: "mission_08_vendor_switch", title: "Updated Payment Details", start: "Check your work inbox for an update.", follow: "Review the request before updating any records." },
  { id: "mission_09_vishing", title: "An Incoming Call", start: "Answer the incoming office phone call.", follow: "Listen carefully and decide how to respond." },
  { id: "mission_10_tailgate", title: "At the Entrance", start: "Head toward the office entrance.", follow: "Speak with the visitor and decide what to do." }
];

const SYMBOLS = {
  money: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v5c0 2 16 2 16 0V6M4 11v5c0 2 16 2 16 0v-5M4 16v2c0 2 16 2 16 0v-2"/>',
  focus: '<path d="M12 5a4 4 0 0 0-7 3 4 4 0 0 0-1 7 4 4 0 0 0 6 4l2 2 2-2a4 4 0 0 0 6-4 4 4 0 0 0-1-7 4 4 0 0 0-7-3ZM12 5v16M7 9l3 2M17 9l-3 2M7 15l3-2M17 15l-3-2"/>',
  stress: '<path d="M2 12h4l3-6 4 12 3-6h6"/>',
  energy: '<path d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z"/>',
  hunger: '<path d="M5 3v7m3-7v7m-3-3h3m-1 3v11M16 3c4 2 4 7 1 9v9"/>',
  hydration: '<path d="M12 2S5 11 5 15a7 7 0 0 0 14 0c0-4-7-13-7-13Z"/>',
  radio: '<path d="M4 8a12 12 0 0 1 16 0M7 11a8 8 0 0 1 10 0M10 14a4 4 0 0 1 4 0"/><circle cx="12" cy="19" r="1"/>',
  scan: '<circle cx="12" cy="12" r="8"/><path d="M12 1v5M12 18v5M1 12h5M18 12h5"/>',
  folder: '<path d="M3 7V5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
};

const PEOPLE = {
  afaq: {
    name: "Afaq",
    role: "Friend & Mentor",
    photo: "./assets/portraits/afaq.png",
    skin: "#c78d65",
    hair: "#222a37",
    coat: "#177b99",
    backdrop: "#135072",
    initials: "A"
  },

  haseeb: {
    name: "Haseeb",
    role: "Friend",
    photo: "./assets/portraits/haseeb.png",
    skin: "#ba8062",
    hair: "#27202a",
    coat: "#345f87",
    backdrop: "#1b4960",
    initials: "H"
  },

  uzma: {
    name: "Uzma",
    role: "Orion Stack · HR",
    photo: "./assets/portraits/uzma.png",
    skin: "#d49e80",
    hair: "#221c30",
    coat: "#5c789f",
    backdrop: "#25465d",
    initials: "U"
  },

  bilal: {
    name: "Bilal",
    role: "Orion Stack · Development",
    photo: "./assets/portraits/bilal.png",
    skin: "#b17d5b",
    hair: "#211c25",
    coat: "#1b8a82",
    backdrop: "#164659",
    initials: "B"
  },

  imran: {
    name: "Imran",
    role: "Orion Stack · Management",
    photo: "./assets/portraits/imran.png",
    skin: "#b98062",
    hair: "#302a2e",
    coat: "#284b79",
    backdrop: "#263953",
    initials: "I"
  },

  sarah: {
    name: "Sarah Ahmed",
    role: "Recruitment Message",
    skin: "#c89a7f",
    hair: "#30202b",
    coat: "#567ca0",
    backdrop: "#183d63",
    initials: "S"
  },

  unknown: {
    name: "Unknown Contact",
    role: "Incoming Message",
    skin: "#758e9a",
    hair: "#1d3142",
    coat: "#325b73",
    backdrop: "#173749",
    initials: "?"
  },

  system: {
    name: "Firefly Comms",
    role: "System Notification",
    skin: "#58899a",
    hair: "#294a5e",
    coat: "#225975",
    backdrop: "#183948",
    initials: "F"
  }
};

function escapeHtml(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]
  );
}

function icon(name, size = 17) {
  return `
    <svg
      width="${size}"
      height="${size}"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      ${SYMBOLS[name] || SYMBOLS.scan}
    </svg>
  `;
}

// Character portraits

function portrait(key) {
  const person = PEOPLE[key] || PEOPLE.system;

  if (person.photo) {
    return `
      <img
        src="${person.photo}"
        alt="${escapeHtml(person.name)}"
        loading="lazy"
        decoding="async"
        style="
          width:100%;
          height:100%;
          object-fit:cover;
          object-position:center center;
          display:block;
        "
      >
    `;
  }

  const hair =
    key === "uzma" || key === "sarah"
      ? `
        <path
          d="M12 32Q9 9 34 8Q62 10 58 34L54 52H15Z"
          fill="${person.hair}"
        />
      `
      : `
        <path
          d="M13 31Q8 10 32 9Q55 6 58 30L55 21Q45 14 34 18Q23 12 15 26Z"
          fill="${person.hair}"
        />
      `;

  return `
    <svg
      viewBox="0 0 70 75"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated avatar"
    >
      <defs>
        <linearGradient
          id="portrait-${key}"
          x2="1"
          y2="1"
        >
          <stop stop-color="${person.backdrop}"/>
          <stop offset="1" stop-color="#071929"/>
        </linearGradient>
      </defs>

      <rect
        width="70"
        height="75"
        fill="url(#portrait-${key})"
      />

      <path
        d="M3 75Q5 54 25 51L35 60L45 51Q66 55 69 75Z"
        fill="${person.coat}"
      />

      <path
        d="M30 46v12l5 6 6-6V46"
        fill="${person.skin}"
      />

      ${hair}

      <ellipse
        cx="35"
        cy="34"
        rx="19"
        ry="24"
        fill="${person.skin}"
      />

      <path
        d="M16 29Q12 11 29 13Q39 19 55 18Q57 22 54 29Q49 22 42 23Q24 22 16 29Z"
        fill="${person.hair}"
      />

      <path
        d="M23 34h7m10 0h7"
        stroke="#283443"
        stroke-width="1.4"
        stroke-linecap="round"
      />

      <path
        d="M32 43Q35 45 38 43"
        stroke="#7b4b45"
        fill="none"
        stroke-width="1.2"
        stroke-linecap="round"
      />

      <path
        d="M1 1h12M1 1v12M69 62v12H56"
        stroke="#6de7ff"
        stroke-width="1"
        opacity=".65"
      />
    </svg>
  `;
}

function currentMission(state) {
  const completed = Array.isArray(
    state.completedMissions
  )
    ? state.completedMissions
    : [];

  const index = MISSION_ORDER.findIndex(
    (item) => !completed.includes(item.id)
  );

  if (index === -1) {
    return {
      mission: null,
      index: MISSION_ORDER.length
    };
  }

  return {
    mission: MISSION_ORDER[index],
    index
  };
}

function entriesForMission(state, missionId) {
  const progress = state.missionProgress?.[missionId];

  const actions = Array.isArray(
    progress?.actions
  )
    ? progress.actions
    : [];

  const evidence = (
    state.collectedEvidence || []
  ).filter(
    (item) => item.missionId === missionId
  );

  const evidenceById = new Map(
    evidence.map(
      (item) => [item.id, item]
    )
  );

  const included = new Set();
  const entries = [];

  for (const action of actions) {
    if (
      !action ||
      typeof action !== "object"
    ) {
      continue;
    }

    if (
      String(action.id).startsWith(
        "evidence:"
      )
    ) {
      const evidenceId = String(
        action.id
      ).slice(9);

      const item = evidenceById.get(
        evidenceId
      );

      if (
        !item ||
        included.has(evidenceId)
      ) {
        continue;
      }

      entries.push({
        type: "evidence",
        title: item.title,
        detail: item.description
      });

      included.add(evidenceId);
    } else if (action.label) {
      entries.push({
        type: "task",
        title: action.label
      });
    }
  }

  for (const item of evidence) {
    if (included.has(item.id)) continue;

    entries.push({
      type: "evidence",
      title: item.title,
      detail: item.description
    });
  }

  return entries;
}

function rankFor(state) {
  if (state.promotionUnlocked) {
    return "Junior Security Analyst";
  }

  if (
    (state.completedMissions?.length || 0) >= 8
  ) {
    return "Junior Cyber Defender";
  }

  if (state.officeUnlocked) {
    return "Probation Defender";
  }

  return state.rankTitle || "Entry Applicant";
}

function objectiveFor(state, mission, entries) {
  if (!mission) {
    return "Review your final assessment.";
  }

  if (!entries.length) {
    return mission.start;
  }

  if (
    mission.id === "mission_02_offer" &&
    entries.some(
      (entry) =>
        /read the recruitment/i.test(
          entry.title
        )
    )
  ) {
    return mission.follow;
  }

  return mission.follow;
}

function determineSender(config) {
  const text = `${
    config.title || ""
  } ${config.message || ""}`;

  if (/sarah/i.test(text)) return "sarah";
  if (/afaq/i.test(text)) return "afaq";
  if (/haseeb/i.test(text)) return "haseeb";
  if (/uzma/i.test(text)) return "uzma";
  if (/bilal/i.test(text)) return "bilal";
  if (/imran/i.test(text)) return "imran";

  if (
    /\+92\s*300|unknown sender/i.test(text)
  ) {
    return "unknown";
  }

  return "system";
}

function renderMeter(
  name,
  value,
  symbol,
  danger,
  caution
) {
  const number = Math.min(
    100,
    Math.max(
      0,
      Math.round(Number(value) || 0)
    )
  );

  const status = danger
    ? " is-danger"
    : caution
      ? " is-caution"
      : "";

  return `
    <div class="ffhud-meter${status}">
      <span class="ffhud-icon">
        ${icon(symbol)}
      </span>

      <span class="ffhud-meter-name">
        ${escapeHtml(name)}
      </span>

      <div class="ffhud-meter-track">
        <div
          class="ffhud-meter-fill"
          style="--amount:${number}%"
        ></div>
      </div>

      <span class="ffhud-meter-value">
        ${number}%
      </span>
    </div>
  `;
}

function renderEntry(entry) {
  const evidence =
    entry.type === "evidence";

  return `
    <div class="ffhud-entry${
      evidence ? " is-evidence" : ""
    }">
      <span class="ffhud-entry-mark">
        ${evidence ? "◇" : "✓"}
      </span>

      <div class="ffhud-entry-main">
        <div class="ffhud-entry-title">
          ${escapeHtml(entry.title)}
        </div>

        ${entry.detail
          ? `
            <div class="ffhud-entry-detail">
              ${escapeHtml(entry.detail)}
            </div>
          `
          : ""}
      </div>
    </div>
  `;
}

export function createHud(element) {
  installHudStyles();
  element.classList.add("ffhud-root");

  let state = null;
  let clock = null;

  let promptText = "";
  let statusMessage = "";
  let mailCount = 0;

  let showArchive = false;
  let ledgerCollapsed = false;
  let commsCollapsed = false;
  let showCommsHistory = false;

  let statusTimer = null;
  let alertTimer = null;
  let alertText = "";

  const messageCallbacks = new Map();

  let seenUnsafe = new Set();
  let messageSequence = 0;
  let firstUpdate = true;

  // Saved communication history

  function addComms(config) {
    if (!state?.sessionActive) {
      return false;
    }

    state.hudComms ??= [];

    const senderKey = determineSender(config);

    const incoming = String(
      config.title || "Notification"
    );

    const message = String(
      config.message || ""
    );

    const id = `comm-${
      ++messageSequence
    }-${Date.now()}`;

    state.hudComms.push({
      id,
      person: senderKey,
      title: incoming,
      message,
      day: state.day,
      time: state.time,
      read: false
    });

    state.hudComms =
      state.hudComms.slice(-15);

    if (
      typeof config.onClick === "function"
    ) {
      messageCallbacks.set(
        id,
        config.onClick
      );
    }

    for (
      const key of messageCallbacks.keys()
    ) {
      if (
        !state.hudComms.some(
          (item) => item.id === key
        )
      ) {
        messageCallbacks.delete(key);
      }
    }

    commsCollapsed = false;
    showCommsHistory = false;

    render();
    return true;
  }

  function checkUnsafeOutcome() {
    if (!state) return;

    const flags = state.storyFlags || {};

    const unsafe = [
      [
        "opened_fake_offer_attachment",
        "Attachment incident recorded"
      ],
      [
        "paid_fake_verification_fee",
        "Payment incident recorded"
      ],
      [
        "submitted_credentials_fake_hr",
        "Account exposure recorded"
      ],
      [
        "paid_fake_invoice",
        "Payment incident recorded"
      ],
      [
        "inserted_unknown_usb",
        "Device incident recorded"
      ],
      [
        "tailgate_allowed",
        "Entrance incident recorded"
      ]
    ];

    for (const [key, text] of unsafe) {
      if (
        !flags[key] ||
        seenUnsafe.has(key)
      ) {
        continue;
      }

      seenUnsafe.add(key);
      alertText = text;

      if (alertTimer) {
        clearTimeout(alertTimer);
      }

      alertTimer = setTimeout(() => {
        alertText = "";
        render();
      }, 4100);

      break;
    }
  }

  // HUD rendering

  function render() {
    if (!state) return;

    const ledgerNode = element.querySelector(
      "[data-ffhud-ledger-scroll]"
    );

    const commsNode = element.querySelector(
      "[data-ffhud-comms-scroll]"
    );

    const ledgerScroll =
      ledgerNode?.scrollTop || 0;

    const commsScroll =
      commsNode?.scrollTop || 0;

    const { mission, index } =
      currentMission(state);

    const entries = mission
      ? entriesForMission(
          state,
          mission.id
        )
      : [];

    const history = Array.isArray(
      state.hudComms
    )
      ? state.hudComms
      : [];

    const unreadComms = history.filter(
      (entry) => !entry.read
    ).length;

    const shownComms = showCommsHistory
      ? [...history].reverse()
      : history.slice(-1).reverse();

    const hunger = Number(
      state.hunger || 0
    );

    const stress = Number(
      state.stress || 0
    );

    const currentEntries = entries.length
      ? entries.map(renderEntry).join("")
      : `
        <p class="ffhud-empty">
          Nothing logged yet. Actions and discoveries
          will appear here as you find them.
        </p>
      `;

    const archive = showArchive
      ? MISSION_ORDER
          .filter(
            (item) =>
              state.completedMissions?.includes(
                item.id
              )
          )
          .map((item) => {
            const previous = entriesForMission(
              state,
              item.id
            );

            return `
              <div class="ffhud-archive-title">
                ${escapeHtml(item.title)}
              </div>

              ${previous.length
                ? previous.map(
                    renderEntry
                  ).join("")
                : renderEntry({
                    type: "task",
                    title: "Assignment completed"
                  })}
            `;
          })
          .join("") || `
            <p class="ffhud-empty">
              No completed cases to review yet.
            </p>
          `
      : "";

    const comms = shownComms
      .map((item) => {
        const person =
          PEOPLE[item.person] ||
          PEOPLE.system;

        const canOpen =
          messageCallbacks.has(item.id);

        return `
          <div class="ffhud-comm">
            <span class="ffhud-portrait">
              ${portrait(item.person)}
            </span>

            <button
              type="button"
              class="ffhud-comm-button"
              data-ffhud-comm-id="${escapeHtml(item.id)}"
              aria-label="${
                canOpen ? "Open" : "Mark as read"
              }: ${escapeHtml(item.title)}"
            >
              <div style="
                display:flex;
                justify-content:space-between;
                align-items:center;
                gap:6px;
              ">
                <span class="ffhud-comm-from">
                  ${escapeHtml(person.name)}

                  ${!item.read
                    ? '<span class="ffhud-comm-unread"></span>'
                    : ""}
                </span>

                <span class="ffhud-comm-time">
                  ${escapeHtml(item.time)}
                </span>
              </div>

              <div class="ffhud-comm-role">
                ${escapeHtml(person.role)}
              </div>

              <div class="ffhud-comm-text">
                ${escapeHtml(
                  item.message || item.title
                )}
              </div>

              ${canOpen
                ? `
                  <div
                    class="ffhud-caption"
                    style="margin-top:6px"
                  >
                    Click to open
                  </div>
                `
                : ""}
            </button>
          </div>
        `;
      })
      .join("") || `
        <p class="ffhud-empty">
          New messages and updates will appear here.
        </p>
      `;

    element.innerHTML = `
      <div
        class="ffhud-brand"
        aria-label="Firefly: The Human Element"
      >
        <span class="ffhud-mark">
          <svg
            viewBox="0 0 35 40"
            width="32"
            height="37"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
          >
            <path
              d="M17 4v18M6 11l11 11 11-11M4 23l13 3 14-3M9 29l8 8 9-8"
            />
            <circle
              cx="17"
              cy="4"
              r="2"
              fill="currentColor"
            />
          </svg>
        </span>

        <span>
          <div class="ffhud-brand-title">
            FIREFLY
          </div>

          <div class="ffhud-brand-sub">
            THE HUMAN ELEMENT
          </div>
        </span>
      </div>

      <section
        class="ffhud-panel ffhud-mission"
        aria-label="Current mission"
      >
        <div class="ffhud-topline">
          <span class="ffhud-eyebrow">
            ${icon("scan", 15)}
            &nbsp; MISSION
          </span>

          <span class="ffhud-index">
            ${mission
              ? String(
                  index + 1
                ).padStart(2, "0")
              : "10 / 10"}
          </span>
        </div>

        <div class="ffhud-title">
          ${escapeHtml(
            mission?.title ||
            "Chapter Complete"
          )}
        </div>

        <div class="ffhud-caption">
          Current objective
        </div>

        <div class="ffhud-current">
          <span class="ffhud-current-symbol">
            ›
          </span>

          <span class="ffhud-copy">
            ${escapeHtml(
              objectiveFor(
                state,
                mission,
                entries
              )
            )}
          </span>
        </div>
      </section>

      <section
        class="ffhud-panel ffhud-ledger${
          ledgerCollapsed
            ? " ffhud-collapsed"
            : ""
        }"
        aria-label="Evidence and tasks"
      >
        <div class="ffhud-topline">
          <span class="ffhud-eyebrow">
            ${icon("folder", 15)}
            &nbsp; EVIDENCE &amp; TASKS
          </span>

          <button
            type="button"
            class="ffhud-button"
            data-ffhud-toggle-ledger
            aria-expanded="${!ledgerCollapsed}"
          >
            ${ledgerCollapsed
              ? "Expand"
              : "Collapse"}
          </button>
        </div>

        <div
          class="ffhud-entry-scroller"
          data-ffhud-ledger-scroll
        >
          ${currentEntries}
          ${showArchive ? archive : ""}
        </div>

        <div
          class="ffhud-footer"
          style="
            display:flex;
            justify-content:space-between;
            align-items:center;
            gap:6px;
            margin-top:8px;
          "
        >
          <span class="ffhud-muted">
            ${entries.length} discovered ·
            no hidden clues shown
          </span>

          <button
            type="button"
            class="ffhud-button"
            data-ffhud-archive
            aria-pressed="${showArchive}"
          >
            ${showArchive
              ? "Current case"
              : "Case archive"}
          </button>
        </div>
      </section>

      <section
        class="ffhud-panel ffhud-clock"
        aria-label="Game day and time"
      >
        <div class="ffhud-clock-grid">
          <div>
            <div class="ffhud-day">
              DAY ${escapeHtml(state.day)}
            </div>

            <div class="ffhud-location">
              ${escapeHtml(
                state.location || "home"
              )}
              · ${escapeHtml(rankFor(state))}
            </div>
          </div>

          <span>
            <span class="ffhud-time">
              ${escapeHtml(
                state.time || "08:00"
              )}
            </span>

            ${mailCount > 0
              ? `
                <span class="ffhud-mail-count">
                  ${mailCount} NEW MAIL
                </span>
              `
              : ""}
          </span>
        </div>
      </section>

      <section
        class="ffhud-panel ffhud-vitals"
        aria-label="Vitals and resources"
      >
        <div class="ffhud-topline">
          <span class="ffhud-eyebrow">
            VITALS &amp; RESOURCES
          </span>
        </div>

        <div class="ffhud-meter is-money">
          <span class="ffhud-icon">
            ${icon("money")}
          </span>

          <span class="ffhud-meter-name">
            Money
          </span>

          <strong class="ffhud-meter-value">
            $${Math.round(
              Number(state.money || 0)
            ).toLocaleString("en-US")}
          </strong>
        </div>

        ${renderMeter(
          "Focus",
          state.focus,
          "focus",
          state.focus < 30,
          state.focus < 55
        )}

        ${renderMeter(
          "Stress",
          stress,
          "stress",
          stress >= 65,
          stress >= 35
        )}

        ${renderMeter(
          "Energy",
          state.energy,
          "energy",
          state.energy < 25,
          state.energy < 45
        )}

        ${renderMeter(
          "Hunger",
          hunger,
          "hunger",
          hunger >= 70,
          hunger >= 45
        )}

        ${renderMeter(
          "Hydration",
          state.hydration,
          "hydration",
          state.hydration < 25,
          state.hydration < 45
        )}
      </section>

      <section
        class="ffhud-panel ffhud-comms${
          commsCollapsed
            ? " ffhud-collapsed"
            : ""
        }"
        aria-label="Communications"
      >
        <div class="ffhud-topline">
          <span class="ffhud-eyebrow">
            ${icon("radio", 15)}
            &nbsp; COMMS

            ${unreadComms
              ? `
                <span class="ffhud-unread-count">
                  ${unreadComms}
                </span>
              `
              : ""}
          </span>

          <button
            type="button"
            class="ffhud-button"
            data-ffhud-toggle-comms
            aria-expanded="${!commsCollapsed}"
          >
            ${commsCollapsed
              ? "Expand"
              : "Collapse"}
          </button>
        </div>

        <div
          class="ffhud-comms-body"
          data-ffhud-comms-scroll
        >
          ${comms}
        </div>

        <div
          class="ffhud-footer"
          style="
            text-align:right;
            margin-top:8px;
          "
        >
          <button
            type="button"
            class="ffhud-button"
            data-ffhud-history
          >
            ${showCommsHistory
              ? "Latest"
              : "Recent messages"}
          </button>
        </div>
      </section>

      ${statusMessage
        ? `
          <div
            class="ffhud-status"
            role="status"
          >
            ${escapeHtml(statusMessage)}
          </div>
        `
        : ""}

      ${promptText
        ? `
          <div class="ffhud-hint">
            <span class="ffhud-index">
              E
            </span>
            ${escapeHtml(promptText)}
          </div>
        `
        : ""}

      ${alertText
        ? `
          <div
            class="ffhud-alert"
            role="alert"
          >
            ${escapeHtml(alertText)}
          </div>
        `
        : ""}
    `;

    element
      .querySelector(
        "[data-ffhud-ledger-scroll]"
      )
      ?.scrollTo(0, ledgerScroll);

    element
      .querySelector(
        "[data-ffhud-comms-scroll]"
      )
      ?.scrollTo(0, commsScroll);
  }

  // Panel controls

  element.addEventListener(
    "click",
    (event) => {
      if (
        event.target.closest(
          "[data-ffhud-toggle-ledger]"
        )
      ) {
        ledgerCollapsed = !ledgerCollapsed;
      } else if (
        event.target.closest(
          "[data-ffhud-toggle-comms]"
        )
      ) {
        commsCollapsed = !commsCollapsed;
      } else if (
        event.target.closest(
          "[data-ffhud-archive]"
        )
      ) {
        showArchive = !showArchive;
      } else if (
        event.target.closest(
          "[data-ffhud-history]"
        )
      ) {
        showCommsHistory = !showCommsHistory;
      } else {
        const button = event.target.closest(
          "[data-ffhud-comm-id]"
        );

        if (!button || !state) return;

        const entry =
          state.hudComms?.find(
            (item) =>
              item.id ===
              button.dataset.ffhudCommId
          );

        if (!entry) return;

        entry.read = true;

        const callback =
          messageCallbacks.get(entry.id);

        if (callback) {
          callback();
        }
      }

      render();
    }
  );

  function update(nextState) {
    state = nextState;
    state.hudComms ??= [];

    if (firstUpdate) {
      firstUpdate = false;

      const existing =
        state.storyFlags || {};

      for (const flag of [
        "opened_fake_offer_attachment",
        "paid_fake_verification_fee",
        "submitted_credentials_fake_hr",
        "paid_fake_invoice",
        "inserted_unknown_usb",
        "tailgate_allowed"
      ]) {
        if (existing[flag]) {
          seenUnsafe.add(flag);
        }
      }
    }

    if (!clock) {
      clock = startGameClock(
        state,
        ({ consequences }) => {
          if (consequences?.length) {
            const latest =
              consequences.at(-1);

            if (latest?.message) {
              setStatusMessage(latest.message);
            }
          }

          render();
        }
      );
    }

    checkUnsafeOutcome();
    render();
  }

  function setPrompt(text) {
    if (promptText === text) return;

    promptText = text || "";
    render();
  }

  function setStatusMessage(text) {
    statusMessage =
      String(text || "");

    if (statusTimer) {
      clearTimeout(statusTimer);
    }

    if (statusMessage) {
      statusTimer = setTimeout(() => {
        statusMessage = "";
        render();
      }, 4600);
    }

    render();
  }

  function setUnreadMail(count) {
    mailCount = Math.max(
      0,
      Number(count) || 0
    );

    render();
  }

  window.__fireflyHudCommsHook =
    addComms;

  return {
    refresh: render,
    update,
    setPrompt,
    setStatusMessage,
    setUnreadMail,
    addComms
  };
}
