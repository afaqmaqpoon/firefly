export function createNavigationUI(overlayRoot, { onAreaSelected }) {
  // Create the navigation bar container
  const nav = document.createElement("div");
  nav.id = "navigation-ui";
  nav.style.cssText = `
    position: absolute;
    bottom: 24px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
    background: rgba(15, 23, 42, 0.85);
    padding: 8px 12px;
    border-radius: 30px;
    border: 1px solid rgba(0, 180, 216, 0.25);
    box-shadow: 0 6px 20px rgba(0,0,0,0.4);
    z-index: 150;
    font-family: 'Segoe UI', Arial, sans-serif;
  `;

  // Inject hover styles
  const style = document.createElement("style");
  style.textContent = `
    #navigation-ui .nav-btn {
      padding: 8px 16px;
      background: rgba(255, 255, 255, 0.05);
      color: #cbd5e1;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 20px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
      letter-spacing: 0.3px;
    }
    #navigation-ui .nav-btn:hover {
      background: rgba(0, 180, 216, 0.15);
      border-color: rgba(0, 180, 216, 0.5);
      color: #ffffff;
    }
    #navigation-ui .nav-btn.active {
      background: rgba(0, 180, 216, 0.25);
      border-color: rgba(0, 180, 216, 0.7);
      color: #ffffff;
    }
  `;
  document.head.appendChild(style);

  overlayRoot.appendChild(nav);

  let currentAreas = {};
  let activeAreaId = null;

  function refresh() {
    // Called by renderer when scene changes. Rebuild buttons.
    nav.innerHTML = "";

    // Get active scene areas via a global hook set by the renderer
    const sceneManager = window.__sceneManager;
    if (!sceneManager) return;

    const activeScene = sceneManager.getActiveScene?.();
    if (!activeScene || !activeScene.areas) return;

    currentAreas = activeScene.areas;
    activeAreaId = activeScene.defaultAreaId || Object.keys(currentAreas)[0];

    for (const [areaId, area] of Object.entries(currentAreas)) {
      const btn = document.createElement("button");
      btn.className = "nav-btn" + (areaId === activeAreaId ? " active" : "");
      btn.textContent = area.label || areaId;
      btn.addEventListener("click", () => {
        setActive(areaId);
        onAreaSelected?.(areaId);
      });
      nav.appendChild(btn);
    }
  }

  function setActive(areaId) {
    activeAreaId = areaId;
    for (const btn of nav.querySelectorAll(".nav-btn")) {
      const btnLabel = btn.textContent;
      const matchingArea = Object.entries(currentAreas).find(([, a]) => (a.label || "") === btnLabel);
      if (matchingArea && matchingArea[0] === areaId) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    }
  }

  function hide() {
    nav.style.display = "none";
  }

  function show() {
    nav.style.display = "flex";
  }

  return { refresh, setActive, hide, show };
}