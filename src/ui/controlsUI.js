let panel = null;
let graphicsButton = null;
let onToggleGraphics = null;

export function createControlsUI(overlayRoot, { onToggleGraphicsQuality } = {}) {
  onToggleGraphics = onToggleGraphicsQuality;

  panel = document.createElement("div");
  panel.id = "controls-panel";
  panel.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(5, 8, 15, 0.85);
    backdrop-filter: blur(6px);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 3000;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    opacity: 0;
    transition: opacity 0.2s ease;
  `;

  panel.innerHTML = `
    <div class="controls-card">
      <div class="controls-header">
        <h2>CONTROLS</h2>
        <button class="controls-close" aria-label="Close">✕</button>
      </div>

      <div class="controls-body">
        <section>
          <h3>Interaction</h3>
          <div class="controls-row">
  <span>Esc</span>
  <span>Close panel / pause gameplay</span>
</div>
          <div class="controls-row"><span>Left Click</span><span>Interact</span></div>
          <div class="controls-row"><span>Nav Buttons</span><span>Change area</span></div>
        </section>

        <section>
          
<div class="controls-row">
  <span>W / S</span>
  <span>Move forward / backward</span>
</div>

<div class="controls-row">
  <span>A / D</span>
  <span>Move left / right</span>
</div>

<div class="controls-row">
  <span>← / →</span>
  <span>Turn camera</span>
</div>

<div class="controls-row">
  <span>↑ / ↓</span>
  <span>Tilt camera</span>
</div>

<div class="controls-row">
  <span>Ctrl + +</span>
  <span>Zoom in</span>
</div>

<div class="controls-row">
  <span>Ctrl + -</span>
  <span>Zoom out</span>
</div>
        </section>

        <section>
          <h3>Panels</h3>
          <div class="controls-row"><span>1</span><span>This controls panel</span></div>
          <div class="controls-row"><span>P</span><span>Phone</span></div>
          <div class="controls-row">
  <span>Esc</span>
  <span>Close panel / pause gameplay</span>
</div>
          <div class="controls-row"><span>Esc</span><span>Close overlay</span></div>
          <div class="controls-row"><span>\` or F12</span><span>Debug Panel</span></div>
        </section>

        <section>
  <h3>Graphics</h3>
  <button id="graphics-toggle-btn" class="graphics-btn">Graphics: HIGH</button>
</section>

<section>
  <h3>Audio</h3>
  <button id="audio-toggle-btn" class="graphics-btn">Audio: ON</button>
</section>
      </div>
    </div>
  `;

  // Inject styles once
  injectStyles();

  overlayRoot.appendChild(panel);

  graphicsButton = panel.querySelector("#graphics-toggle-btn");
  
  const audioButton = panel.querySelector("#audio-toggle-btn");
let muted = false;
audioButton.addEventListener("click", () => {
  muted = !muted;
  audioButton.textContent = `Audio: ${muted ? "MUTED" : "ON"}`;
  // Call audio manager toggle
  if (window.__audioManager) {
    window.__audioManager.setMuted(muted);
  }
});

  // Close button
  panel.querySelector(".controls-close").addEventListener("click", hide);

  // Click backdrop to close
  panel.addEventListener("click", (e) => {
    if (e.target === panel) hide();
  });

  // Graphics toggle
  graphicsButton.addEventListener("click", () => {
    const current = graphicsButton.textContent.includes("HIGH") ? "high" : "low";
    const next = current === "high" ? "low" : "high";
    graphicsButton.textContent = `Graphics: ${next.toUpperCase()}`;
    onToggleGraphics?.(next);
  });

  return { show, hide, toggle, isVisible };
}

function injectStyles() {
  if (document.getElementById("controls-ui-styles")) return;
  const style = document.createElement("style");
  style.id = "controls-ui-styles";
  style.textContent = `
    #controls-panel .controls-card {
      background: linear-gradient(180deg, #0d1421 0%, #101a2c 100%);
      border: 1px solid rgba(0, 180, 216, 0.35);
      border-radius: 14px;
      width: min(520px, 92vw);
      max-height: 88vh;
      overflow-y: auto;
      padding: 28px 32px;
      color: #e2e8f0;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(0, 180, 216, 0.08);
    }
    #controls-panel .controls-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding-bottom: 14px;
    }
    #controls-panel .controls-header h2 {
      margin: 0;
      font-size: 20px;
      letter-spacing: 4px;
      color: #ffffff;
      font-weight: 600;
    }
    #controls-panel .controls-close {
      background: transparent;
      border: none;
      color: rgba(255, 255, 255, 0.5);
      font-size: 18px;
      cursor: pointer;
      padding: 4px 10px;
      border-radius: 6px;
      transition: all 0.15s;
    }
    #controls-panel .controls-close:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.08);
    }
    #controls-panel .controls-body section {
      margin-bottom: 22px;
    }
    #controls-panel .controls-body h3 {
      font-size: 11px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: rgba(103, 215, 255, 0.75);
      margin: 0 0 10px 0;
      font-weight: 600;
    }
    #controls-panel .controls-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 7px 0;
      font-size: 13.5px;
      border-bottom: 1px dashed rgba(255, 255, 255, 0.04);
    }
    #controls-panel .controls-row span:first-child {
      font-family: 'Consolas', monospace;
      background: rgba(255, 255, 255, 0.06);
      padding: 3px 10px;
      border-radius: 5px;
      color: #ffffff;
      font-size: 12.5px;
      min-width: 90px;
      text-align: center;
    }
    #controls-panel .controls-row span:last-child {
      color: rgba(226, 232, 240, 0.8);
    }
    #controls-panel .graphics-btn {
      width: 100%;
      padding: 12px 16px;
      background: linear-gradient(135deg, #0066cc, #004d99);
      border: 1px solid rgba(0, 180, 216, 0.5);
      border-radius: 8px;
      color: white;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      letter-spacing: 1px;
      transition: all 0.2s;
    }
    #controls-panel .graphics-btn:hover {
      background: linear-gradient(135deg, #0077ee, #005bb5);
      box-shadow: 0 4px 16px rgba(0, 100, 200, 0.4);
    }
  `;
  document.head.appendChild(style);
}

function show() {
  if (!panel) return;
  panel.style.display = "flex";
  requestAnimationFrame(() => { panel.style.opacity = "1"; });
}

function hide() {
  if (!panel) return;
  panel.style.opacity = "0";
  setTimeout(() => { panel.style.display = "none"; }, 200);
}

function toggle() {
  if (!panel) return;
  if (panel.style.display === "flex") hide();
  else show();
}

function isVisible() {
  return panel && panel.style.display === "flex";
}

export function syncGraphicsButton(quality) {
  if (!graphicsButton) return;
  graphicsButton.textContent = `Graphics: ${quality.toUpperCase()}`;
}