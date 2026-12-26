
export function createDialogueUI(root) {
  const element = document.createElement("section");

  element.className = "dialogue-overlay hidden";

  element.innerHTML = `
    <div class="overlay-panel dialogue-panel">

      <div class="overlay-header dialogue-header">
        <h2 data-dialogue-speaker>Speaker</h2>

        <button
          type="button"
          class="close-btn"
          data-dialogue-close
          title="Close Dialogue"
          aria-label="Close dialogue"
        >
          X
        </button>
      </div>

      <p data-dialogue-message></p>

      <div
        class="dialogue-actions"
        data-dialogue-actions
      ></div>

    </div>
  `;

  root.appendChild(element);

  const speaker = element.querySelector(
    "[data-dialogue-speaker]"
  );

  const message = element.querySelector(
    "[data-dialogue-message]"
  );

  const actions = element.querySelector(
    "[data-dialogue-actions]"
  );

  let queuedDialogues = [];
  let activeOnClose = null;
  let isDisplaying = false;
  let isTransitioning = false;
  let transitionTimer = null;

  // Short transition between queued messages.
  const GAP_MS = 350;

   
  // CHECK WHETHER A PC OR PHONE SCREEN IS OPEN
   

  function isTerminalActive() {
    const pc = document.querySelector(
      ".pc-overlay:not(.hidden)"
    );

    const phone = document.querySelector(
      ".phone-overlay:not(.hidden)"
    );

    return Boolean(pc || phone);
  }

   
  // KEEP PLAYER INPUT BLOCKED WHILE DIALOGUE IS OPEN
   

  function syncInputBlocked() {
    const otherUIOpen = Boolean(
      document.querySelector(
        ".desktop-overlay:not(.hidden), " +
        ".pc-overlay:not(.hidden), " +
        ".phone-overlay:not(.hidden), " +
        ".library-overlay:not(.hidden), " +
        ".debug-overlay:not(.hidden), " +
        ".mission-complete-overlay.visible, " +
        ".final-report-overlay.visible, " +
        ".malware-overlay.visible, " +
        ".ff-pause-overlay:not(.hidden)"
      )
    );

    window.__inputBlocked =
      !element.classList.contains("hidden") ||
      otherUIOpen;
  }

   
  // DISPLAY A DIALOGUE
   

  function showCurrent(
    nextSpeaker,
    nextMessage,
    buttons = [],
    onClose = null
  ) {
    if (transitionTimer) {
      clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    element.classList.remove("fading-out");

    if (isTerminalActive()) {
      element.classList.add("top-alert");
    } else {
      element.classList.remove("top-alert");
    }

speaker.textContent = nextSpeaker ?? "Message";
message.textContent = nextMessage ?? "";

// Use a compact dialogue for Home and Office travel interactions.
element.classList.toggle(
  "dialogue-travel",
  nextSpeaker === "Travel"
);

    activeOnClose = onClose;

    isDisplaying = true;
    isTransitioning = false;

    // If no custom buttons are supplied, show Continue.
    // Messages no longer disappear automatically.

    const displayButtons =
      Array.isArray(buttons) && buttons.length > 0
        ? buttons
        : [
            {
              label: "Continue",
              onClick: () => close()
            }
          ];

    // Clear old buttons.
    actions.replaceChildren();

    displayButtons.forEach((action, index) => {
      const button = document.createElement("button");

      button.type = "button";

      button.className =
        index === 0 ? "primary" : "";

      button.dataset.dialogueAction = String(index);

      button.textContent =
        action.label ?? "Continue";

      button.addEventListener("click", () => {
        if (isTransitioning) return;

        if (typeof action.onClick === "function") {
          action.onClick();
        } else {
          close();
        }
      });

      actions.appendChild(button);
    });

    element.classList.remove("hidden");

    syncInputBlocked();
  }

   
  // ADVANCE TO NEXT DIALOGUE OR CLOSE
   

  function advance() {
    if (!isDisplaying || isTransitioning) {
      return;
    }

    isTransitioning = true;

    element.classList.add("fading-out");

    transitionTimer = setTimeout(() => {
      transitionTimer = null;

      element.classList.remove("fading-out");

      const callback = activeOnClose;
      activeOnClose = null;

      if (queuedDialogues.length > 0) {
        // Display the next queued message.
        const next = queuedDialogues.shift();

        showCurrent(
          next.speaker,
          next.message,
          next.buttons ?? [],
          next.onClose ?? null
        );

      } else {
        // The conversation is finished.
        element.classList.add("hidden");
        element.classList.remove("top-alert");

        isDisplaying = false;
        isTransitioning = false;

        syncInputBlocked();
      }

      // Run the callback once the current message ends.
      callback?.();

    }, GAP_MS);
  }

   
  // OPEN A NEW DIALOGUE
   

  function open(
    nextSpeaker,
    nextMessage,
    buttons = [],
    onClose = null
  ) {
    // Queue new messages instead of overwriting
    // an existing conversation.

    if (isDisplaying) {
      queuedDialogues.push({
        speaker: nextSpeaker,
        message: nextMessage,
        buttons,
        onClose
      });

      return;
    }

    showCurrent(
      nextSpeaker,
      nextMessage,
      buttons,
      onClose
    );
  }

   
  // ADD ONE MESSAGE TO THE QUEUE
   

  function queue(
    nextSpeaker,
    nextMessage,
    buttons = [],
    onClose = null
  ) {
    queuedDialogues.push({
      speaker: nextSpeaker,
      message: nextMessage,
      buttons,
      onClose
    });
  }

   
  // ADD MULTIPLE MESSAGES TO THE QUEUE
   

  function queueMany(dialogues) {
    if (!Array.isArray(dialogues)) {
      return;
    }

    queuedDialogues.push(...dialogues);

    // Important fix:
    // Start the first queued message automatically
    // when no dialogue is currently displayed.

    if (!isDisplaying && queuedDialogues.length > 0) {
      const next = queuedDialogues.shift();

      showCurrent(
        next.speaker,
        next.message,
        next.buttons ?? [],
        next.onClose ?? null
      );
    }
  }

   
  // CLOSE CURRENT MESSAGE
   

  function close() {
    advance();
  }

   
  // CLOSE BUTTON
   

  element
    .querySelector("[data-dialogue-close]")
    .addEventListener("click", close);

   
  // PUBLIC FUNCTIONS
   

  return {
    close,
    open,
    queue,
    queueMany
  };
}
