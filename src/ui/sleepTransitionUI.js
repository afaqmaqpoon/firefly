let overlayEl = null;
let textEl = null;

export function createSleepTransitionUI(overlayRoot) {
  overlayEl = document.createElement("div");
  overlayEl.id = "sleep-transition";
  overlayEl.style.cssText = `
    position: fixed;
    inset: 0;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    pointer-events: none;
    z-index: 4000;
    transition: opacity 1s ease;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  `;

  textEl = document.createElement("div");
  textEl.style.cssText = `
    color: #ffffff;
    font-size: 28px;
    letter-spacing: 6px;
    text-transform: uppercase;
    opacity: 0;
    transition: opacity 0.6s ease;
    text-align: center;
    padding: 0 40px;
  `;

  overlayEl.appendChild(textEl);
  overlayRoot.appendChild(overlayEl);

  return {
    /**
     * Runs the full sleep sequence.
     * showSleepText: e.g. "Good night"
     * showWakeText: e.g. "Day 3"
     */
    play(showSleepText, showWakeText) {
      return new Promise((resolve) => {
        // Phase 1: fade to black
        overlayEl.style.pointerEvents = "auto";
        overlayEl.style.opacity = "1";

        // Show sleep text after the fade-in
        setTimeout(() => {
          textEl.textContent = showSleepText;
          textEl.style.opacity = "1";
        }, 700);

        // Phase 2: hold
        setTimeout(() => {
          textEl.style.opacity = "0";

          setTimeout(() => {
            // Phase 3: swap to wake text
            textEl.textContent = showWakeText;
            textEl.style.opacity = "1";

            // Phase 4: fade back
            setTimeout(() => {
              overlayEl.style.opacity = "0";

              setTimeout(() => {
                textEl.style.opacity = "0";
                overlayEl.style.pointerEvents = "none";
                resolve();
              }, 1200);
            }, 900);
          }, 500);
        }, 2100);
      });
    }
  };
}