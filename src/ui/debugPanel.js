
const MISSIONS = [
  { id: "mission_01_resume", title: "Your Application", start: "startMissionOne", safe: "completeMissionOneSafe", unsafe: "completeMissionOneUnsafe", reset: "resetMissionOne" },
  { id: "mission_02_offer", title: "A Message from Recruitment", start: "startMissionTwo", safe: "completeMissionTwoSafe", unsafe: "completeMissionTwoUnsafe", reset: "resetMissionTwo" },
  { id: "mission_03_fee", title: "One More Requirement", start: "startMissionThree", safe: "completeMissionThreeSafe", unsafe: "completeMissionThreeUnsafe", reset: "resetMissionThree" },
  { id: "mission_04_fake_hr", title: "First Day Inbox", start: "startMissionFour", safe: "completeMissionFourSafe", unsafe: "completeMissionFourUnsafe", reset: "resetMissionFour" },
  { id: "mission_05_invoice", title: "A Request from Upstairs", start: "startMissionFive", safe: "completeMissionFiveSafe", partial: "completeMissionFivePartial", unsafe: "completeMissionFiveUnsafe", reset: "resetMissionFive" },
  { id: "mission_06_usb", title: "By the Printer", start: "startMissionSix", safe: "completeMissionSixSafe", unsafe: "completeMissionSixUnsafe", reset: "resetMissionSix" },
  { id: "mission_07_secure_send", title: "Bilal's File", start: "startMissionSeven", safe: "completeMissionSevenSafe", unsafe: "completeMissionSevenUnsafe", reset: "resetMissionSeven" },
  { id: "mission_08_vendor_switch", title: "Updated Payment Details", start: "startMissionEight", safe: "completeMissionEightSafe", unsafe: "completeMissionEightUnsafe", reset: "resetMissionEight" },
  { id: "mission_09_vishing", title: "An Incoming Call", start: "startMissionNine", safe: "completeMissionNineSafe", unsafe: "completeMissionNineUnsafe", reset: "resetMissionNine" },
  { id: "mission_10_tailgate", title: "At the Entrance", start: "startMissionTen", safe: "completeMissionTenSafe", unsafe: "completeMissionTenUnsafe", reset: "resetMissionTen" }
];

const TABS = [
  { id: "overview", title: "Overview" },
  { id: "player", title: "Player" },
  { id: "missions", title: "Missions" },
  { id: "testing", title: "Testing" }
];

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function actionButton(action, label, tone = "default") {
  return `<button type="button" class="debug-action" data-action="${escapeHtml(action)}" data-tone="${tone}">${escapeHtml(label)}</button>`;
}

function actionGroup(title, subtitle, buttons) {
  return `
    <section class="debug-section">
      <div class="debug-section-heading">
        <h3>${escapeHtml(title)}</h3>
        ${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ""}
      </div>
      <div class="debug-actions">${buttons.join("")}</div>
    </section>
  `;
}

function metric(label, key, note = "") {
  return `
    <div class="debug-metric">
      <span class="debug-metric-label">${escapeHtml(label)}</span>
      <strong class="debug-metric-value" data-debug-value="${key}">--</strong>
      ${note ? `<span class="debug-metric-note">${escapeHtml(note)}</span>` : ""}
    </div>
  `;
}

function infoRow(label, key) {
  return `<div class="debug-info-row"><span>${escapeHtml(label)}</span><strong data-debug-value="${key}">--</strong></div>`;
}

function meter(label, key, inverted = false) {
  return `
    <div class="debug-vital">
      <div class="debug-vital-top"><span>${escapeHtml(label)}</span><strong data-debug-value="${key}">--</strong></div>
      <div class="debug-vital-track"><div class="debug-vital-fill${inverted ? " is-risk" : ""}" data-debug-meter="${key}"></div></div>
    </div>
  `;
}

export function createDebugPanel(root, gameState, actions) {
  const element = document.createElement("section");
  element.className = "debug-overlay hidden";
  element.setAttribute("aria-label", "Firefly developer debug console");
  element.innerHTML = `
    <div class="overlay-panel debug-panel">
      <header class="debug-header" data-debug-drag>
        <div class="debug-heading">
          <span class="debug-heading-symbol" aria-hidden="true">⌘</span>
          <div>
            <h2>FIREFLY <span>// DEBUG CONSOLE</span></h2>
            <div class="debug-heading-sub">DEVELOPER TOOLS <span class="debug-live-dot"></span> LIVE STATE</div>
          </div>
        </div>
        <div class="debug-window-actions">
          <button type="button" class="debug-window-btn" data-debug-minimize aria-label="Minimize console" title="Minimize">−</button>
          <button type="button" class="debug-window-btn debug-close-btn" data-debug-close aria-label="Close console" title="Close">×</button>
        </div>
      </header>
      <div class="debug-panel-content">
        <nav class="debug-tabs" role="tablist" aria-label="Debug console sections">
          ${TABS.map((tab) => `
            <button type="button" role="tab" id="debug-tab-${tab.id}" class="debug-tab" data-debug-tab="${tab.id}"
              aria-controls="debug-tab-content" aria-selected="false">${tab.title}</button>
          `).join("")}
        </nav>
        <div class="debug-content" id="debug-tab-content" role="tabpanel" aria-labelledby="debug-tab-overview" data-debug-content></div>
        <footer class="debug-footer">
          <span class="debug-footer-status" role="status" data-debug-feedback>Ready for testing</span>
          <span class="debug-footer-shortcut">F12 / &#96; to toggle</span>
        </footer>
      </div>
    </div>
  `;
  root.appendChild(element);

  const panel = element.querySelector(".debug-panel");
  const content = element.querySelector("[data-debug-content]");
  const feedback = element.querySelector("[data-debug-feedback]");
  let activeTab = "overview";
  let refreshTimer = null;
  let drag = null;

  function completed() {
    return Array.isArray(gameState.completedMissions) ? gameState.completedMissions : [];
  }

  function activeMissionName() {
    const id = gameState.activeMission;
    if (!id) return "None";
    const match = MISSIONS.find((mission) => mission.id === id);
    return match ? match.title : String(id);
  }

  function stateValues() {
    const flags = gameState.storyFlags || {};
    const missionsComplete = completed();
    const delayed = Array.isArray(gameState.delayedConsequences) ? gameState.delayedConsequences : [];
    const evidence = Array.isArray(gameState.collectedEvidence) ? gameState.collectedEvidence : [];
    const comms = Array.isArray(gameState.hudComms) ? gameState.hudComms : [];
    return {
      location: String(gameState.location || "home").toUpperCase(),
      clock: `Day ${gameState.day ?? 1} · ${gameState.time ?? "08:00"}`,
      time: String(gameState.time ?? "08:00"),
      day: String(gameState.day ?? 1),
      activeMission: activeMissionName(),
      completed: `${missionsComplete.length} / ${MISSIONS.length}`,
      money: `$${Number(gameState.money || 0).toLocaleString("en-US")}`,
      focus: `${Math.round(Number(gameState.focus || 0))}%`,
      stress: `${Math.round(Number(gameState.stress || 0))}%`,
      energy: `${Math.round(Number(gameState.energy || 0))}%`,
      hunger: `${Math.round(Number(gameState.hunger || 0))}%`,
      hydration: `${Math.round(Number(gameState.hydration || 0))}%`,
      confidence: String(gameState.confidencePoints ?? 0),
      difficulty: String(gameState.difficulty || "standard"),
      graphics: String(gameState.graphicsQuality || "low"),
      office: gameState.officeUnlocked ? "Unlocked" : "Locked",
      chapter: gameState.chapterComplete ? "Complete" : "In progress",
      promotion: gameState.promotionUnlocked ? "Unlocked" : "Not unlocked",
      report: gameState.finalReportGenerated ? "Generated" : "Not generated",
      evidence: String(evidence.length),
      consequences: String(delayed.length),
      communications: String(comms.length),
      session: gameState.sessionActive ? "Active" : "Inactive",
      resumeSafe: flags.resume_privacy_safe ? "Yes" : "No",
      overshared: flags.overshared_resume_data ? "Yes" : "No",
      storyFlags: String(Object.values(flags).filter(Boolean).length)
    };
  }

  function overviewHtml() {
    return `
      <div class="debug-view-label">SYSTEM OVERVIEW <span>Live game state</span></div>
      <div class="debug-metric-grid">
        ${metric("LOCATION", "location")}
        ${metric("GAME TIME", "clock")}
        ${metric("ACTIVE MISSION", "activeMission")}
        ${metric("MISSIONS COMPLETE", "completed")}
      </div>
      <section class="debug-section">
        <div class="debug-section-heading"><h3>Session status</h3></div>
        <div class="debug-info-list">
          ${infoRow("Player session", "session")}
          ${infoRow("Office access", "office")}
          ${infoRow("Chapter", "chapter")}
          ${infoRow("Promotion", "promotion")}
          ${infoRow("Final report", "report")}
        </div>
      </section>
      ${actionGroup("Quick actions", "Common development shortcuts", [
        actionButton("saveGame", "Save Game", "good"),
        actionButton("loadGame", "Load Game"),
        actionButton("advanceTime", "Advance +1 Hour"),
        actionButton("showFinalReport", "Show Final Report")
      ])}
    `;
  }

  function playerHtml() {
    return `
      <div class="debug-view-label">PLAYER CONTROL <span>Resources and settings</span></div>
      <div class="debug-player-summary">
        ${metric("MONEY", "money")}
        ${metric("CONFIDENCE", "confidence")}
      </div>
      <section class="debug-section">
        <div class="debug-section-heading"><h3>Vitals</h3><p>Updates while the console is open</p></div>
        <div class="debug-vitals">
          ${meter("Focus", "focus")}
          ${meter("Stress", "stress", true)}
          ${meter("Energy", "energy")}
          ${meter("Hunger", "hunger", true)}
          ${meter("Hydration", "hydration")}
        </div>
        <div class="debug-actions">
          ${actionButton("reduceFocus", "Focus −10", "warning")}
          ${actionButton("restoreFocus", "Restore Focus", "good")}
          ${actionButton("addStress", "Stress +10", "warning")}
          ${actionButton("reduceStress", "Stress −10", "good")}
          ${actionButton("reduceEnergy", "Energy −10", "warning")}
          ${actionButton("restoreEnergy", "Restore Energy", "good")}
          ${actionButton("reduceHydration", "Hydration −10", "warning")}
          ${actionButton("restoreHydration", "Restore Hydration", "good")}
          ${actionButton("addConfidence", "Confidence +10", "good")}
          ${actionButton("reduceConfidence", "Confidence −10", "warning")}
        </div>
      </section>
      ${actionGroup("Office & graphics", "Environment controls", [
        actionButton("unlockOffice", "Unlock Office", "good"),
        actionButton("lockOffice", "Lock Office", "warning"),
        actionButton("setGraphicsLow", "Graphics: Low"),
        actionButton("setGraphicsHigh", "Graphics: High")
      ])}
      ${actionGroup("Time controls", "Game clock", [
        actionButton("advanceTime", "Advance +1 Hour"),
        actionButton("advanceDay", "Advance Day")
      ])}
      <div class="debug-info-list debug-small-meta">
        ${infoRow("Difficulty", "difficulty")}
        ${infoRow("Graphics setting", "graphics")}
      </div>
    `;
  }

  function missionsHtml() {
    const rows = MISSIONS.map((mission, index) => `
      <section class="debug-mission-card">
        <div class="debug-mission-head">
          <span class="debug-mission-index">${String(index + 1).padStart(2, "0")}</span>
          <div class="debug-mission-name">${escapeHtml(mission.title)}</div>
          <span class="debug-mission-state" data-debug-mission-state="${mission.id}">Pending</span>
        </div>
        <div class="debug-mission-actions${mission.partial ? " has-partial" : ""}">
          ${actionButton(mission.start, "Start")}
          ${actionButton(mission.safe, "Safe", "good")}
          ${mission.partial ? actionButton(mission.partial, "Partial", "warning") : ""}
          ${actionButton(mission.unsafe, "Unsafe", "danger")}
          ${actionButton(mission.reset, "Reset", "warning")}
        </div>
      </section>
    `).join("");
    return `
      <div class="debug-view-label">MISSION TESTING <span>All ten scenarios</span></div>
      <div class="debug-mission-explainer">Run missions individually to test progression and their safe or unsafe outcomes. Reset a mission before repeating it.</div>
      <div class="debug-mission-list">${rows}</div>
      ${actionGroup("Mission utilities", "Bulk testing and ending", [
        actionButton("resetAllMissions", "Reset All Missions", "danger"),
        actionButton("triggerChapterEnding", "Trigger Chapter Ending", "warning")
      ])}
    `;
  }

  function testingHtml() {
    return `
      <div class="debug-view-label">TESTING TOOLS <span>Advanced checks</span></div>
      ${actionGroup("Save data", "Persistence controls", [
        actionButton("saveGame", "Save Game", "good"),
        actionButton("loadGame", "Load Game"),
        actionButton("deleteSave", "Delete Save", "danger")
      ])}
      ${actionGroup("Evidence & consequences", "Simulated events", [
        actionButton("addEvidence", "Add Test Evidence"),
        actionButton("addConsequence", "Add Delayed Consequence"),
        actionButton("addTestSafeOutcomes", "Add Safe Outcomes", "good"),
        actionButton("addTestUnsafeOutcomes", "Add Unsafe Outcomes", "danger")
      ])}
      ${actionGroup("NPC reactions", "Dialogue testing", [
        actionButton("npcUzma", "Uzma Reaction"),
        actionButton("npcBilal", "Bilal Reaction"),
        actionButton("npcImran", "Imran Reaction"),
        actionButton("npcSecurity", "Security Reaction")
      ])}
      ${actionGroup("Chapter & final report", "Ending scenarios", [
        actionButton("triggerChapterEnding", "Trigger Chapter Ending", "warning"),
        actionButton("showFinalReport", "Show Final Report"),
        actionButton("resetChapterComplete", "Reset Chapter Complete", "danger")
      ])}
      <section class="debug-section">
        <div class="debug-section-heading"><h3>Diagnostic flags</h3></div>
        <div class="debug-info-list">
          ${infoRow("Collected evidence", "evidence")}
          ${infoRow("Delayed consequences", "consequences")}
          ${infoRow("Comms history", "communications")}
          ${infoRow("Active story flags", "storyFlags")}
          ${infoRow("Resume privacy safe", "resumeSafe")}
          ${infoRow("Resume overshared", "overshared")}
          ${infoRow("Office access", "office")}
          ${infoRow("Chapter complete", "chapter")}
          ${infoRow("Promotion status", "promotion")}
          ${infoRow("Final report", "report")}
        </div>
      </section>
    `;
  }

  function refreshValues() {
    if (element.classList.contains("hidden")) return;
    const values = stateValues();
    element.querySelectorAll("[data-debug-value]").forEach((node) => {
      const next = values[node.dataset.debugValue] ?? "--";
      if (node.textContent !== next) node.textContent = next;
    });
    element.querySelectorAll("[data-debug-meter]").forEach((node) => {
      const raw = Number(gameState[node.dataset.debugMeter]);
      const next = `${Math.max(0, Math.min(100, Number.isFinite(raw) ? raw : 0))}%`;
      if (node.style.width !== next) node.style.width = next;
    });
    const finished = completed();
    const nextMission = MISSIONS.find((item) => !finished.includes(item.id))?.id;
    element.querySelectorAll("[data-debug-mission-state]").forEach((node) => {
      const id = node.dataset.debugMissionState;
      const status = finished.includes(id) ? "Complete" :
        gameState.activeMission === id ? "Active" : id === nextMission ? "Next" : "Pending";
      if (node.textContent !== status) node.textContent = status;
      node.dataset.status = status.toLowerCase();
    });
  }

  function renderTab() {
    for (const tab of element.querySelectorAll("[data-debug-tab]")) {
      const active = tab.dataset.debugTab === activeTab;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    }
    content.setAttribute("aria-labelledby", `debug-tab-${activeTab}`);
    content.innerHTML = activeTab === "player" ? playerHtml() :
      activeTab === "missions" ? missionsHtml() :
      activeTab === "testing" ? testingHtml() : overviewHtml();
    content.scrollTop = 0;
    refreshValues();
  }

  function render() {
    refreshValues();
  }

  function setFeedback(text, error = false) {
    feedback.textContent = text;
    feedback.classList.toggle("is-error", error);
  }

  async function executeAction(key, button) {
    if (typeof actions[key] !== "function") {
      setFeedback(`Action unavailable: ${key}`, true);
      return;
    }
    button.disabled = true;
    setFeedback(`Running ${button.textContent.trim()}...`);
    try {
      await actions[key]();
      refreshValues();
      setFeedback(`Triggered: ${button.textContent.trim()}`);
    } catch (error) {
      console.error("Firefly debug action failed:", key, error);
      setFeedback(`Failed: ${button.textContent.trim()}`, true);
    } finally {
      button.disabled = false;
      refreshValues();
    }
  }

  function open() {
    element.classList.remove("hidden");
    element.classList.remove("is-minimized");
    element.querySelector("[data-debug-minimize]").textContent = "−";
    element.querySelector("[data-debug-minimize]").setAttribute("aria-label", "Minimize console");
    renderTab();
    if (!refreshTimer) refreshTimer = window.setInterval(refreshValues, 400);
    clampPosition();
  }

  function close() {
    element.classList.add("hidden");
    if (refreshTimer) window.clearInterval(refreshTimer);
    refreshTimer = null;
    stopDragging();
  }

  function toggle() {
    if (element.classList.contains("hidden")) open();
    else close();
  }

  function minimize() {
    const minimized = element.classList.toggle("is-minimized");
    const button = element.querySelector("[data-debug-minimize]");
    button.textContent = minimized ? "+" : "−";
    button.setAttribute("aria-label", minimized ? "Restore console" : "Minimize console");
    clampPosition();
  }

  function clampPosition() {
    if (element.classList.contains("hidden")) return;
    const rect = element.getBoundingClientRect();
    const left = Math.max(8, Math.min(rect.left, window.innerWidth - rect.width - 8));
    const top = Math.max(8, Math.min(rect.top, window.innerHeight - rect.height - 8));
    if (Math.abs(rect.left - left) > 1 || Math.abs(rect.top - top) > 1) {
      element.style.transform = "none";
      element.style.left = `${left}px`;
      element.style.top = `${top}px`;
    }
  }

  function movePanel(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const left = Math.max(8, Math.min(event.clientX - drag.offsetX, window.innerWidth - panel.offsetWidth - 8));
    const top = Math.max(8, Math.min(event.clientY - drag.offsetY, window.innerHeight - panel.offsetHeight - 8));
    element.style.left = `${left}px`;
    element.style.top = `${top}px`;
  }

  function stopDragging() {
    drag = null;
    window.removeEventListener("pointermove", movePanel);
    window.removeEventListener("pointerup", stopDragging);
    window.removeEventListener("pointercancel", stopDragging);
  }

  element.querySelector("[data-debug-drag]").addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button")) return;
    const rect = element.getBoundingClientRect();
    drag = { id: event.pointerId, offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
    element.style.transform = "none";
    element.style.left = `${rect.left}px`;
    element.style.top = `${rect.top}px`;
    window.addEventListener("pointermove", movePanel);
    window.addEventListener("pointerup", stopDragging);
    window.addEventListener("pointercancel", stopDragging);
    event.preventDefault();
  });

  element.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-debug-close")) { close(); return; }
    if (button.hasAttribute("data-debug-minimize")) { minimize(); return; }
    if (button.dataset.debugTab) {
      activeTab = button.dataset.debugTab;
      renderTab();
      return;
    }
    if (button.dataset.action) executeAction(button.dataset.action, button);
  });

  window.addEventListener("resize", clampPosition);

  return { open, close, toggle, render };
}
