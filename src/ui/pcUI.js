
export function createPcUI(root, handlers = {}) {
  const element = document.createElement("section");
  element.className = "pc-overlay hidden";
  element.innerHTML = `
    <div class="overlay-panel pc-panel">
      <div class="overlay-header pc-header">
        <h2 data-pc-title>🖥️ Personal Workstation</h2>
        <button type="button" class="close-btn" data-pc-close title="Close Window">✕</button>
      </div>
      <div class="pc-body" data-pc-body>
        <div class="pc-actions">
          <button type="button" data-pc-email>📧 Email Client</button>
          <button type="button" data-pc-job-portal>💼 Job Portal</button>
          <button type="button" data-pc-close>✕ Close</button>
        </div>
      </div>
    </div>
  `;
  root.appendChild(element);

  const title = element.querySelector("[data-pc-title]");
  const body = element.querySelector("[data-pc-body]");
  let currentTitle = "Personal PC";

  function renderHome() {
    const isWork = currentTitle === "Work PC";
    const jobPortalButton = !isWork
      ? `<button type="button" data-pc-job-portal>💼 Job Portal</button>`
      : `<button type="button" disabled>💼 Job Portal (Disabled on Work Net)</button>`;

    const workActions = isWork
      ? `
        <button type="button" data-pc-chat>💬 Internal Chat</button>
        <button type="button" data-pc-secure-send>🔒 Secure File Send</button>
        <button type="button" data-pc-directory>📖 Intranet Directory</button>
      `
      : "";

    body.innerHTML = `
      <div class="pc-actions">
        <button type="button" data-pc-email>📧 Email Client</button>
        ${jobPortalButton}
        ${workActions}
        <button type="button" data-pc-close>✕ Close</button>
      </div>
    `;
  }

  function open(nextTitle) {
    currentTitle = nextTitle;
    title.textContent = nextTitle === "Work PC"
      ? "🏢 Orion Stack Workstation PC"
      : "💻 Personal PC (Afaq)";

    renderHome();
    element.classList.remove("hidden");
  }

  function close() {
    element.classList.add("hidden");
  }

  function showMessage(message) {
    body.innerHTML = `<p class="pc-message">${message}</p>`;
  }

  function showMission(mission, missionHandlers) {
    let showHeaders = false;
    const inspectedEvidence = new Set();

    function renderMissionView() {
      const resumeMarkup = mission.resumeForm
        ? `
          <div class="resume-columns">
            <div>
              <h4>Standard Professional Fields</h4>
              <ul>${mission.resumeForm.normalFields.map((field) => `<li>${field}</li>`).join("")}</ul>
            </div>
            <div>
              <h4>⚠️ Highly Sensitive Identity Fields</h4>
              <ul>${mission.resumeForm.suspiciousFields.map((field) => `<li>${field}</li>`).join("")}</ul>
            </div>
          </div>
        `
        : "";

      const rawHeadersMarkup = showHeaders && mission.incident
        ? `
          <div class="raw-header-box">
            [RECEIVED]: from mail-out-49.fake-relay.net (192.0.2.14) by mx.orionstack.com<br>
            [RETURN-PATH]: &lt;spammer-bounce@external-relay.xyz&gt;<br>
            [AUTHENTICATION]: SPF=FAIL (domain mismatch), DKIM=NEUTRAL<br>
            [X-ORIGINATING-IP]: [198.51.100.42] (Unverified External Gateway)
          </div>
        `
        : "";

      const incidentMarkup = mission.incident
        ? `
          <div class="mission-incident">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
              <h4 style="margin: 0;">
                ${mission.incident.type === "sms" ? "📲 Incoming SMS / Message" : "📩 Incoming Email Message"}
              </h4>
              <button type="button" style="font-size: 11px; padding: 4px 8px;" data-toggle-headers>
                ${showHeaders ? "Hide Raw Headers" : "🔍 View Raw Headers"}
              </button>
            </div>
            <p><strong>From:</strong> ${mission.incident.from}</p>
            <p><strong>Subject:</strong> ${mission.incident.subject || "N/A"}</p>
            <p>${mission.incident.body}</p>
            ${mission.incident.attachment
              ? `<p><strong>Attachment:</strong> <code style="color: #38bdf8;">${mission.incident.attachment}</code></p>`
              : ""}
            ${mission.incident.linkPreview
              ? `<p><strong>Target URL Preview:</strong> <code style="color: #fbbf24;">${mission.incident.linkPreview}</code></p>`
              : ""}
            ${rawHeadersMarkup}
          </div>
        `
        : "";

      const evidenceButtons = (mission.evidenceItems ?? [])
        .map((item, index) => {
          const revealed = inspectedEvidence.has(item.id);

          return `
            <div class="mission-evidence-item">
              <button
                type="button"
                data-evidence-id="${item.id}"
                ${revealed ? "disabled" : ""}
              >
                ${revealed ? "Inspected" : `Inspect detail ${index + 1}`}
              </button>
              ${revealed ? `
                <p class="mission-evidence-detail">
                  <strong>${item.title}</strong>
                  ${item.description}
                </p>
              ` : ""}
            </div>
          `;
        })
        .join("");

      title.textContent = `Mission: ${mission.title}`;

      body.innerHTML = `
        <div class="job-portal">
          <h3 style="color: var(--primary-accent); margin-top: 0;">${mission.title}</h3>
          <p style="color: #cbd5e1; line-height: 1.5;">${mission.briefing.text}</p>
          ${incidentMarkup}
          ${resumeMarkup}
          <h4 style="margin-top: 14px;">Collect Investigation Evidence:</h4>
          <div class="evidence-actions">${evidenceButtons}</div>
          <h4 style="margin-top: 16px;">Select Defensive Action:</h4>
          <div class="mission-choice-actions">
            ${mission.choices.map((choice) => `
              <button type="button" data-choice-id="${choice.id}">
                ${choice.label}
              </button>
            `).join("")}
          </div>
        </div>
      `;

      const headerToggleBtn = body.querySelector("[data-toggle-headers]");

      if (headerToggleBtn) {
        headerToggleBtn.addEventListener("click", () => {
          showHeaders = !showHeaders;
          renderMissionView();
        });
      }

      body.querySelectorAll("[data-evidence-id]").forEach((button) => {
        button.addEventListener("click", () => {
          missionHandlers.collectEvidence?.(button.dataset.evidenceId);
          inspectedEvidence.add(button.dataset.evidenceId);
          renderMissionView();
        });
      });

      body.querySelectorAll("[data-choice-id]").forEach((button) => {
        button.addEventListener("click", () => {
          missionHandlers.completeMission(button.dataset.choiceId);
        });
      });
    }

    renderMissionView();
  }

  element.addEventListener("click", (event) => {
    if (event.target.closest("[data-pc-close]")) {
      close();
    }

    if (event.target.closest("[data-pc-job-portal]")) {
      handlers.openJobPortal?.();
    }

    if (event.target.closest("[data-pc-email]")) {
      handlers.openEmail?.(currentTitle);
    }

    if (event.target.closest("[data-pc-chat]")) {
      handlers.openInternalChat?.();
    }

    if (event.target.closest("[data-pc-secure-send]")) {
      handlers.openSecureSend?.();
    }

    if (event.target.closest("[data-pc-directory]")) {
      showMessage(`
        <h3>📖 Orion Stack Intranet Directory</h3>
        <p><strong>Uzma</strong> - HR Manager (Ext. 402) - uzma@orionstack.com</p>
        <p><strong>Imran</strong> - CEO / Management (Ext. 101) - imran@orionstack.com</p>
        <p><strong>Bilal</strong> - Senior Developer (Ext. 305) - bilal@orionstack.com</p>
        <p><strong>IT Security Ops Desk</strong> - (Ext. 900) - security@orionstack.com</p>
        <p><em>Security Policy SOP-04: Never share 2FA/OTP passwords via phone or plain email. Always verify vendor bank changes out-of-band via phone extension.</em></p>
      `);
    }
  });

  return { close, open, showMessage, showMission };
}
