
/* =========================================================
   FIREFLY: DAY ZERO
   SCI-FI PAUSE MENU
   ========================================================= */

export function createPauseMenuUI(
  root,
  { onControls, onSave, onMainMenu } = {}
) {
  const element = document.createElement("section");

  element.className = "ff-pause-overlay hidden";
  element.setAttribute("role", "dialog");
  element.setAttribute("aria-modal", "true");
  element.setAttribute("aria-labelledby", "ff-pause-title");

  element.innerHTML = `
    <div class="ff-pause-grid" aria-hidden="true"></div>

    <div class="ff-pause-card">

      <div class="ff-pause-topline">
        <span>FIREFLY // CONTROL CENTER</span>
        <span>SYS / 01</span>
      </div>

      <div class="ff-pause-sigil" aria-hidden="true">
        <span>Ⅱ</span>
      </div>

      <p class="ff-pause-kicker">
        SIMULATION HALTED
      </p>

      <h2 id="ff-pause-title">
        PAUSED
      </h2>

      <p class="ff-pause-description">
        Your session is on hold.
        Choose an action to continue.
      </p>

      <div
        class="ff-pause-actions"
        data-ff-pause-actions
      >
        <button
          type="button"
          class="ff-pause-button ff-pause-primary"
          data-ff-pause="resume"
        >
          <span>01</span>
          RESUME
          <b>›</b>
        </button>

        <button
          type="button"
          class="ff-pause-button"
          data-ff-pause="controls"
        >
          <span>02</span>
          CONTROLS
          <b>›</b>
        </button>

        <button
          type="button"
          class="ff-pause-button"
          data-ff-pause="save"
        >
          <span>03</span>
          SAVE GAME
          <b>›</b>
        </button>

        <button
          type="button"
          class="ff-pause-button ff-pause-exit"
          data-ff-pause="menu"
        >
          <span>04</span>
          MAIN MENU
          <b>›</b>
        </button>
      </div>

      <div
        class="ff-pause-confirm hidden"
        data-ff-pause-confirm
      >
        <strong>RETURN TO MAIN MENU?</strong>

        <p>
          Unsaved progress will be lost.
          Save first if you want to keep it.
        </p>

        <div class="ff-pause-confirm-actions">
          <button
            type="button"
            data-ff-pause="cancel-exit"
          >
            CANCEL
          </button>

          <button
            type="button"
            class="ff-pause-danger-button"
            data-ff-pause="confirm-exit"
          >
            RETURN TO MENU
          </button>
        </div>
      </div>

      <p
        class="ff-pause-status"
        role="status"
        aria-live="polite"
        data-ff-pause-status
      ></p>

      <div class="ff-pause-footer">
        <span>ESC / RESUME</span>
        <span>ORION STACK · DAY ZERO</span>
      </div>

    </div>
  `;

  root.appendChild(element);

  const status = element.querySelector(
    "[data-ff-pause-status]"
  );

  const confirmation = element.querySelector(
    "[data-ff-pause-confirm]"
  );

  const actions = element.querySelector(
    "[data-ff-pause-actions]"
  );

  let inputWasBlocked = false;
  let saving = false;

  function isOpen() {
    return !element.classList.contains("hidden");
  }

  function open() {
    if (isOpen()) return;

    inputWasBlocked = window.__inputBlocked === true;
    window.__inputBlocked = true;

    status.textContent = "";

    confirmation.classList.add("hidden");
    actions.classList.remove("hidden");

    element.classList.remove("hidden");

    element
      .querySelector('[data-ff-pause="resume"]')
      .focus();
  }

  function close() {
    if (!isOpen()) return;

    element.classList.add("hidden");

    window.__inputBlocked = inputWasBlocked;
  }

  element.addEventListener("click", async (event) => {
    const control = event.target.closest(
      "[data-ff-pause]"
    );

    if (!control || saving) return;

    switch (control.dataset.ffPause) {

      case "resume":
        close();
        break;

      case "controls":
        onControls?.();
        break;

      case "save":
        saving = true;
        status.textContent = "Saving session...";

        try {
          await onSave?.();

          status.textContent =
            "Session saved successfully.";
        } catch (error) {
          console.error(
            "Pause-menu save failed:",
            error
          );

          status.textContent =
            "Save failed. Please try again.";
        } finally {
          saving = false;
        }

        break;

      case "menu":
        actions.classList.add("hidden");
        confirmation.classList.remove("hidden");

        confirmation
          .querySelector(
            '[data-ff-pause="cancel-exit"]'
          )
          .focus();

        break;

      case "cancel-exit":
        confirmation.classList.add("hidden");
        actions.classList.remove("hidden");

        element
          .querySelector('[data-ff-pause="resume"]')
          .focus();

        break;

      case "confirm-exit":
        onMainMenu?.();
        break;
    }
  });

  // Keyboard focus remains inside the pause dialog.
  element.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;

    const buttons = [
      ...element.querySelectorAll(
        "button:not(:disabled)"
      )
    ].filter((button) => {
      return button.getClientRects().length > 0;
    });

    if (!buttons.length) return;

    const first = buttons[0];
    const last = buttons[buttons.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  });

  return {
    open,
    close,
    isOpen
  };
}
