export function createFinalReportUI(root) {
  const element = document.createElement("section");
  element.className = "final-report-overlay hidden";
  root.appendChild(element);

  function show(report) {
    element.className = "final-report-overlay visible";
    element.innerHTML = `
      <div class="overlay-panel final-report-panel">
        <div class="overlay-header">
          <div>
            <h2>Final Skill Report</h2>
            <p class="final-report-subtitle">Overall: ${report.overallRating} (${report.overallScore})</p>
          </div>
          <button type="button" data-final-report-close>Close</button>
        </div>
        <p>${report.chapterSummary}</p>
        <div class="final-report-summary">
          <div><strong>${report.completedMissions}</strong><span>Missions Completed</span></div>
          <div><strong>${report.confidencePoints}</strong><span>Confidence Points</span></div>
        </div>
        <h3>Skill Breakdown</h3>
        <div class="final-report-grid">
          ${report.skills
            .map(
              (skill) => `
                <article class="final-skill-card">
                  <h4>${skill.name}</h4>
                  <div class="skill-score">${skill.rating} · ${skill.score}</div>
                  <p>${skill.explanation}</p>
                  <small>${skill.relatedMissions.join(", ")}</small>
                </article>
              `
            )
            .join("")}
        </div>
        <div class="final-report-lists">
          <section>
            <h3>Strengths</h3>
            <ul>${report.strengths.map((item) => `<li>${item}</li>`).join("")}</ul>
          </section>
          <section>
            <h3>Areas to Improve</h3>
            <ul>${report.areasToImprove.map((item) => `<li>${item}</li>`).join("")}</ul>
          </section>
        </div>
        <button type="button" data-final-report-close>Return to Game</button>
      </div>
    `;
  }

  function close() {
    element.className = "final-report-overlay hidden";
  }

  element.addEventListener("click", (event) => {
    if (event.target.matches("[data-final-report-close]")) {
      close();
    }
  });

  return { close, show };
}
