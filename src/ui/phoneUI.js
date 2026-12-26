
export function createPhoneUI(root, handlers = {}) {
  const element = document.createElement("section");
  element.className = "phone-overlay hidden";
  element.innerHTML = `
    <div class="overlay-panel phone-panel">
      <div class="overlay-header phone-header">
        <h2>📱 CyberPhone (Afaq)</h2>
        <button type="button" class="close-btn" data-phone-close title="Close Phone">✕</button>
      </div>
      <div class="phone-body" data-phone-body>
        <div class="phone-actions">
          <button type="button" data-phone-messages>💬 SMS & Messages</button>
          <button type="button" data-phone-calls>📞 Phone Calls / Verification Callback</button>
          <button type="button" data-phone-contacts>📇 Contacts & Directory</button>
          <button type="button" data-phone-close>✕ Close</button>
        </div>
      </div>
    </div>
  `;
  root.appendChild(element);

  const body = element.querySelector("[data-phone-body]");

  function renderHome() {
    body.innerHTML = `
      <div class="phone-actions">
        <button type="button" data-phone-messages>💬 SMS & Messages</button>
        <button type="button" data-phone-calls>📞 Phone Calls / Verification Callback</button>
        <button type="button" data-phone-contacts>📇 Contacts & Directory</button>
        <button type="button" data-phone-close>✕ Close</button>
      </div>
    `;
  }

  function open() {
    renderHome();
    element.classList.remove("hidden");
  }

  function close() {
    element.classList.add("hidden");
  }

  function toggle() {
    if (element.classList.contains("hidden")) {
      open();
      return;
    }

    close();
  }

  function showMessage(message) {
    body.innerHTML = `
      <div class="phone-chat-bubble">
        <p class="phone-message">${message}</p>
      </div>
      <div class="phone-actions" style="margin-top: 12px;">
        <button type="button" data-phone-home>← Phone Home Screen</button>
      </div>
    `;
  }

  function showMission(mission, missionHandlers) {
    const inspectedEvidence = new Set();

    function renderMission() {
      const evidenceButtons = (mission.evidenceItems ?? [])
        .map((item, index) => {
          const revealed = inspectedEvidence.has(item.id);

          return `
            <div class="phone-evidence-item">
              <button
                type="button"
                data-evidence-id="${item.id}"
                ${revealed ? "disabled" : ""}
              >
                ${revealed ? "Inspected" : `Inspect detail ${index + 1}`}
              </button>

              ${revealed ? `
                <p class="phone-evidence-detail">
                  <strong>${item.title}</strong>
                  ${item.description}
                </p>
              ` : ""}
            </div>
          `;
        })
        .join("");

      body.innerHTML = `
        <div class="phone-mission">
          <h3 style="color: var(--primary-accent); margin-top: 0;">${mission.title}</h3>
          <p style="color: #cbd5e1; font-size: 13px;">${mission.briefing.text}</p>

          <div class="mission-incident">
            <p><strong>From:</strong> ${mission.incident.from}</p>
            <p>${mission.incident.body}</p>

            ${mission.incident.linkPreview
              ? `<p><strong>Link:</strong> <code style="color: #fbbf24;">${mission.incident.linkPreview}</code></p>`
              : ""}
          </div>

          <h4 style="margin-top: 10px;">Inspect details:</h4>
          <div class="phone-actions">${evidenceButtons}</div>

          <h4 style="margin-top: 12px;">Choose a response:</h4>
          <div class="phone-actions">
            ${mission.choices.map((choice) => `
              <button type="button" data-choice-id="${choice.id}">
                ${choice.label}
              </button>
            `).join("")}
          </div>
        </div>
      `;

      body.querySelectorAll("[data-evidence-id]").forEach((button) => {
        button.addEventListener("click", () => {
          missionHandlers.collectEvidence?.(button.dataset.evidenceId);
          inspectedEvidence.add(button.dataset.evidenceId);
          renderMission();
        });
      });

      body.querySelectorAll("[data-choice-id]").forEach((button) => {
        button.addEventListener("click", () => {
          missionHandlers.completeMission?.(button.dataset.choiceId);
        });
      });
    }

    renderMission();
  }

  element.addEventListener("click", (event) => {
    if (event.target.closest("[data-phone-close]")) {
      close();
    }

    if (event.target.closest("[data-phone-messages]")) {
      handlers.openMessages?.();
    }

    if (event.target.closest("[data-phone-calls]")) {
      handlers.openCalls?.();
    }

    if (event.target.closest("[data-phone-contacts]")) {
      showMessage(`
        <strong>📇 Saved Contacts</strong><br><br>
        • <strong>Haseeb (Friend)</strong>: +1-555-0182<br>
        • <strong>Orion HR (Uzma)</strong>: Ext. 402 / +1-555-0402<br>
        • <strong>Orion IT Ops Security Desk</strong>: Ext. 900 / +1-555-0900<br>
        • <strong>Apex Tech Solutions (Vendor)</strong>: +1-555-8842<br>
      `);
    }

    if (event.target.closest("[data-phone-home]")) {
      renderHome();
    }
  });

  return { close, open, showMessage, showMission, toggle };
}
