
export function createMissionCompletionUI(root) {
  const element = document.createElement("section");
  element.className = "mission-complete-overlay hidden";
  root.appendChild(element);

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function signed(value) {
    return `${value >= 0 ? "+" : ""}${value}`;
  }

  function show(summary) {
    const heading = summary.outcome === "unsafe"
      ? "Mission Failed"
      : summary.outcome === "partial"
        ? "Mission Reviewed"
        : "Mission Complete";

    const trustMarkup = typeof summary.reputationChange === "number"
      ? `<p><strong>Overall trust:</strong> ${signed(summary.reputationChange)}</p>`
      : "";

    const moneyMarkup = typeof summary.moneyChange === "number" && summary.moneyChange !== 0
      ? `<p><strong>Money:</strong> ${signed(summary.moneyChange)}</p>`
      : "";

    const confidenceMarkup = typeof summary.confidenceChange === "number" && summary.confidenceChange !== 0
      ? `<p><strong>Confidence:</strong> ${signed(summary.confidenceChange)}</p>`
      : "";

    element.className =
      `mission-complete-overlay mission-complete-${summary.outcome} visible`;

    element.innerHTML = `
      <div class="overlay-panel mission-complete-panel">
        <h2>${heading}</h2>
        <h3>${escapeHtml(summary.title)}</h3>
        <p><strong>Outcome:</strong> ${escapeHtml(summary.outcome)}</p>
        <p><strong>Skills updated:</strong> ${escapeHtml(summary.skillsUpdated || "None")}</p>
        ${trustMarkup}
        ${moneyMarkup}
        ${confidenceMarkup}
        <p><strong>Consequence:</strong> ${escapeHtml(summary.consequenceSummary)}</p>
        <p><strong>Next objective:</strong> ${escapeHtml(summary.nextObjective)}</p>
        <button type="button" data-mission-complete-close>Continue</button>
      </div>
    `;
  }

  function close() {
    element.className = "mission-complete-overlay hidden";
  }

  element.addEventListener("click", (event) => {
    if (event.target.matches("[data-mission-complete-close]")) {
      close();
    }
  });

  return { close, show };
}
