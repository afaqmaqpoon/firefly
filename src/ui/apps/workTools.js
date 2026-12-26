
import { getGeneratedDocuments } from "../../core/documentTemplates.js";

// Files, chat and secure transfer

export function createWorkTools({
  gameState,
  getMissionManager,
  onStatus,
  onComplete
}) {
  const filesElement = document.createElement("div");
  const chatElement = document.createElement("div");
  const secureSendElement = document.createElement("div");

  filesElement.className = "ff-work-app";
  chatElement.className = "ff-work-app";
  secureSendElement.className = "ff-work-app";

  let navigate = () => {};
  let machine = "home";
  let selectedFile = "resume.pdf";
  let contact = "bilal";

  function escapeHtml(value) {
    return String(value ?? "").replace(
      /[&<>"']/g,
      (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]
    );
  }

  function homeFiles() {
    return getGeneratedDocuments(gameState.playerName);
  }

  const WORK_FILES = [
    {
      id: "client_summary_confidential.pdf",
      label: "client_summary_confidential.pdf",
      type: "CONFIDENTIAL",
      description:
        "Internal client summary marked confidential. Check the sharing policy before sending."
    },
    {
      id: "security_policy.pdf",
      label: "Security_Policy.pdf",
      type: "INTERNAL",
      description:
        "Policy: use approved sharing tools and verify the recipient. Never send the file and its password in the same message."
    },
    {
      id: "onboarding.txt",
      label: "Onboarding_Notes.txt",
      type: "INTERNAL",
      description:
        "Office contacts: Bilal (development), Uzma (HR), Imran (management)."
    }
  ];

  function mission() {
    return getMissionManager()?.getMission(
      "mission_07_secure_send"
    );
  }

  function unlocked() {
    return (
      gameState.location === "office" &&
      gameState.completedMissions.includes(
        "mission_06_usb"
      )
    );
  }

  function completed() {
    return gameState.completedMissions.includes(
      "mission_07_secure_send"
    );
  }

  function beginMission() {
    const manager = getMissionManager();

    if (!manager || !unlocked()) return false;

    if (
      !completed() &&
      gameState.activeMission !== "mission_07_secure_send"
    ) {
      return Boolean(
        manager.startMission("mission_07_secure_send")
      );
    }

    return true;
  }

  function setNavigator(next) {
    navigate = next;
  }

  // File Explorer

  function renderFiles() {
    const files =
      machine === "work" ? WORK_FILES : homeFiles();

    if (
      !files.some(
        (item) => item.id === selectedFile
      )
    ) {
      selectedFile = files[0].id;
    }

    const file = files.find(
      (item) => item.id === selectedFile
    );

    filesElement.innerHTML = `
      <header class="ff-work-header">
        <span class="ff-work-eyebrow">
          ${machine === "work"
            ? "ORION STACK / INTRANET"
            : "PERSONAL WORKSTATION"}
        </span>

        <h3>File Explorer</h3>
        <p>Local simulated documents</p>
      </header>

      <div class="ff-work-columns">
        <nav
          class="ff-work-file-list"
          aria-label="Documents"
        >
          ${files.map((item) => `
            <button
              type="button"
              class="ff-work-file ${
                item.id === selectedFile
                  ? "is-active"
                  : ""
              }"
              data-ff-file="${item.id}"
            >
              <span aria-hidden="true">▤</span>
              <span>
                ${escapeHtml(item.label)}
                <small>${item.type}</small>
              </span>
            </button>
          `).join("")}
        </nav>

        <article class="ff-work-preview">
          <span
            class="ff-work-tag ${
              file.type === "CONFIDENTIAL"
                ? "is-danger"
                : ""
            }"
          >
            ${file.type}
          </span>

          <h4>${escapeHtml(file.label)}</h4>
          <p>${escapeHtml(file.description)}</p>

          ${file.body ? `
            <pre style="
              white-space:pre-wrap;
              overflow-wrap:anywhere;
              font:inherit;
              font-size:13px;
              line-height:1.6;
              color:#d6e7f0;
              max-height:240px;
              overflow:auto;
            ">${escapeHtml(file.body)}</pre>
          ` : ""}

          <p class="ff-work-note">
            Document preview only. No real files are
            accessed or transmitted.
          </p>

          ${
            machine === "work" &&
            file.type === "CONFIDENTIAL"
              ? `
                <button
                  type="button"
                  class="ff-work-primary"
                  data-ff-go-send
                >
                  Open Secure Send →
                </button>
              `
              : ""
          }
        </article>
      </div>
    `;
  }

  filesElement.addEventListener("click", (event) => {
    const fileButton = event.target.closest(
      "[data-ff-file]"
    );

    if (fileButton) {
      selectedFile = fileButton.dataset.ffFile;

      if (
        machine === "work" &&
        selectedFile === "security_policy.pdf" &&
        unlocked()
      ) {
        getMissionManager()?.collectEvidence(
          "mission_07_secure_send",
          "secure_policy_key_separation"
        );
      }

      renderFiles();
    }

    if (event.target.closest("[data-ff-go-send]")) {
      navigate("secure-send");
    }
  });

  // Internal Chat

  function renderChat() {
    const request = mission();

    const contacts = [
      {
        id: "bilal",
        label: "Bilal",
        role: "Senior Developer"
      },
      {
        id: "uzma",
        label: "Uzma",
        role: "HR Manager"
      },
      {
        id: "imran",
        label: "Imran",
        role: "Management"
      }
    ];

    const current = contacts.find(
      (item) => item.id === contact
    );

    const message =
      contact === "bilal"
        ? (
            request?.incident?.body ||
            "Can you send me the client file quickly?"
          )
        : contact === "uzma"
          ? "Welcome to Orion Stack. Please verify unexpected HR requests with us directly."
          : "Follow the regular approval and verification process for sensitive requests.";

    chatElement.innerHTML = `
      <header class="ff-work-header">
        <span class="ff-work-eyebrow">
          ORION STACK / INTERNAL
        </span>
        <h3>Team Chat</h3>
        <p>Company messaging · simulated conversation</p>
      </header>

      <div class="ff-work-columns">
        <nav
          class="ff-work-file-list"
          aria-label="Team contacts"
        >
          ${contacts.map((item) => `
            <button
              type="button"
              class="ff-work-file ${
                contact === item.id ? "is-active" : ""
              }"
              data-ff-contact="${item.id}"
            >
              <span class="ff-work-avatar">
                ${item.label.charAt(0)}
              </span>
              <span>
                ${item.label}
                <small>${item.role}</small>
              </span>
            </button>
          `).join("")}
        </nav>

        <section class="ff-work-preview">
          <span class="ff-work-eyebrow">
            ${current.role}
          </span>

          <h4>${current.label}</h4>

          <div class="ff-work-chat-bubble">
            ${escapeHtml(message)}
          </div>

          ${contact === "bilal" ? `
            <p class="ff-work-note">
              Attachment requested:
              ${escapeHtml(
                request?.incident?.attachment ||
                "client_summary_confidential.pdf"
              )}
            </p>

            ${
              completed()
                ? `
                  <p class="ff-work-success">
                    This request has been handled.
                  </p>
                `
                : unlocked()
                  ? `
                    <button
                      type="button"
                      class="ff-work-primary"
                      data-ff-chat-send
                    >
                      Review in Secure Send →
                    </button>
                  `
                  : `
                    <p class="ff-work-locked">
                      Complete the printer-area assignment
                      before handling this request.
                    </p>
                  `
            }
          ` : ""}
        </section>
      </div>
    `;
  }

  chatElement.addEventListener("click", (event) => {
    const button = event.target.closest(
      "[data-ff-contact]"
    );

    if (button) {
      contact = button.dataset.ffContact;

      if (contact === "bilal") {
        getMissionManager()?.recordAction?.(
          "mission_07_secure_send",
          "read_bilal_request",
          "Read Bilal's file request"
        );
      }

      renderChat();
    }

    if (event.target.closest("[data-ff-chat-send]")) {
      getMissionManager()?.recordAction?.(
        "mission_07_secure_send",
        "read_bilal_request",
        "Read Bilal's file request"
      );

      navigate("secure-send");
    }
  });

  // Secure Send

  function renderSecureSend() {
    const request = mission();

    const filename =
      request?.incident?.attachment ||
      "client_summary_confidential.pdf";

    const state = !unlocked()
      ? "locked"
      : completed()
        ? "completed"
        : "ready";

    secureSendElement.innerHTML = `
      <header class="ff-work-header">
        <span class="ff-work-eyebrow">
          ORION STACK / PROTECTED TRANSFER
        </span>

        <h3>Secure Send</h3>
        <p>Confidential document delivery simulation</p>
      </header>

      ${
        state === "locked"
          ? `
            <div class="ff-work-preview">
              <p class="ff-work-locked">
                This tool becomes available after
                the current office assignment.
              </p>
            </div>
          `
          : state === "completed"
            ? `
              <div class="ff-work-preview">
                <h4>Transfer recorded</h4>
                <p>
                  ${
                    gameState.storyFlags
                      .secure_file_sent_correctly
                      ? "The file was protected using an approved transfer method and the password was shared separately."
                      : "The transfer decision was recorded. Review the mission debrief."
                  }
                </p>
                <p class="ff-work-note">
                  This assignment is complete.
                </p>
              </div>
            `
            : `
              <div class="ff-work-form">
                <label>
                  Recipient
                  <input
                    type="text"
                    value="Bilal — Senior Developer"
                    readonly
                  >
                </label>

                <label>
                  Selected file
                  <input
                    type="text"
                    value="${escapeHtml(filename)}"
                    readonly
                  >
                </label>

                <label>
                  File delivery method
                  <select data-ff-file-method required>
                    <option value="" disabled selected>
                      Choose a delivery method
                    </option>
                    <option value="secure">
                      Approved Secure Send tool
                    </option>
                    <option value="email">
                      Ordinary email attachment
                    </option>
                  </select>
                </label>

                <label>
                  Password delivery method
                  <select data-ff-password-method required>
                    <option value="" disabled selected>
                      Choose how to share the password
                    </option>
                    <option value="call">
                      Verified phone call (separate channel)
                    </option>
                    <option value="same">
                      Include password in the same message
                    </option>
                  </select>
                </label>

                <p class="ff-work-note">
                  Review company policy before submitting.
                  This is an offline simulation.
                </p>

                <button
                  type="button"
                  class="ff-work-primary"
                  data-ff-submit-send
                >
                  Submit Transfer Decision
                </button>

                <p
                  class="ff-work-status"
                  role="status"
                  data-ff-send-status
                ></p>
              </div>
            `
      }
    `;
  }

  secureSendElement.addEventListener("click", (event) => {
    if (
      !event.target.closest("[data-ff-submit-send]")
    ) {
      return;
    }

    const manager = getMissionManager();

    if (!manager || !unlocked() || completed()) {
      return;
    }

    if (!beginMission()) return;

    const fileMethod = secureSendElement.querySelector(
      "[data-ff-file-method]"
    )?.value;

    const passwordMethod = secureSendElement.querySelector(
      "[data-ff-password-method]"
    )?.value;

    const status = secureSendElement.querySelector(
      "[data-ff-send-status]"
    );

    if (!fileMethod || !passwordMethod) {
      if (status) {
        status.textContent =
          "Choose both delivery methods before submitting.";
      }
      return;
    }

    const outcome =
      fileMethod === "secure" &&
      passwordMethod === "call"
        ? "safe"
        : "unsafe";

    const choice = mission()?.choices?.find(
      (item) => item.type === outcome
    );

    const result = choice
      ? manager.completeMission(
          "mission_07_secure_send",
          choice.id
        )
      : null;

    if (!result) {
      if (status) {
        status.textContent =
          "Unable to record this decision yet.";
      }
      return;
    }

    onStatus?.(
      outcome === "safe"
        ? "Secure transfer recorded"
        : "Unsafe file-sharing decision recorded"
    );

    onComplete?.(outcome);
    renderSecureSend();
  });

  return {
    filesElement,
    chatElement,
    secureSendElement,
    setNavigator,

    openFiles(nextMachine) {
      machine =
        nextMachine === "work" ? "work" : "home";

      selectedFile =
        machine === "work"
          ? "client_summary_confidential.pdf"
          : "resume.pdf";

      renderFiles();
      return filesElement;
    },

    openChat() {
      renderChat();
      return chatElement;
    },

    openSecureSend() {
      if (unlocked() && !completed()) {
        beginMission();
      }

      renderSecureSend();
      return secureSendElement;
    }
  };
}
