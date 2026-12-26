
import { libraryTopics } from "../data/libraryTopics.js";

// Library interface

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

export function createLibraryUI(root, gameState, onUpdate) {
  const element = document.createElement("section");
  element.className = "library-overlay hidden";
  element.innerHTML = `
    <div class="overlay-panel library-panel">
      <div class="overlay-header">
        <h2>Cybersecurity Library</h2>
        <button type="button" data-library-close>Close</button>
      </div>
      <div class="library-layout">
        <div class="library-topic-list" data-topic-list></div>
        <div class="library-reader" data-reader></div>
      </div>
    </div>
  `;

  root.appendChild(element);

  const topicList = element.querySelector("[data-topic-list]");
  const reader = element.querySelector("[data-reader]");

  reader.style.maxHeight = "min(600px, calc(100vh - 145px))";
  reader.style.overflowY = "auto";
  reader.style.scrollbarWidth = "thin";

  let selectedTopic = libraryTopics[0];
  const answers = Object.create(null);

  function ensureProgressArrays() {
    if (!Array.isArray(gameState.completedLibraryTopics)) {
      gameState.completedLibraryTopics = [];
    }

    if (!Array.isArray(gameState.completedSelfTests)) {
      gameState.completedSelfTests = [];
    }

    if (!Number.isFinite(gameState.confidencePoints)) {
      gameState.confidencePoints = 0;
    }
  }

  function renderTopicList() {
    topicList.innerHTML = libraryTopics.map((topic, index) => {
      const active = selectedTopic.id === topic.id;
      const finished = gameState.completedSelfTests.includes(topic.id);

      return `
        <button
          type="button"
          data-topic-id="${escapeHtml(topic.id)}"
          class="${active ? "is-active" : ""}"
          aria-current="${active ? "true" : "false"}"
        >
          <span class="library-topic-number">
            ${String(index + 1).padStart(2, "0")}
          </span>

          <span>
            ${escapeHtml(topic.title)}
            ${finished ? " ✓" : ""}
          </span>
        </button>
      `;
    }).join("");
  }

  function renderReader(feedback = "") {
    ensureProgressArrays();

    const read = gameState.completedLibraryTopics.includes(
      selectedTopic.id
    );

    const tested = gameState.completedSelfTests.includes(
      selectedTopic.id
    );

    const sections = selectedTopic.sections.map(
      (section, index) => `
        <section
          data-library-section="${index}"
          style="margin:0 0 22px;"
        >
          <h4 style="margin:12px 0 8px;">
            ${index + 1}. ${escapeHtml(section.heading)}
          </h4>

          <p style="margin:0;">
            ${section.text}
          </p>
        </section>
      `
    ).join("");

    const quiz = selectedTopic.questions.map(
      (question, questionIndex) => {
        const selected = answers[
          `${selectedTopic.id}-${questionIndex}`
        ];

        return `
          <fieldset>
            <legend>
              ${escapeHtml(question.prompt)}
            </legend>

            ${question.choices.map((choice, choiceIndex) => `
              <label>
                <input
                  type="radio"
                  name="question-${questionIndex}"
                  value="${choiceIndex}"
                  data-question-index="${questionIndex}"
                  ${selected === choiceIndex ? "checked" : ""}
                  ${tested ? "disabled" : ""}
                >
                ${escapeHtml(choice)}
              </label>
            `).join("")}
          </fieldset>
        `;
      }
    ).join("");

    reader.innerHTML = `
      <h3>${escapeHtml(selectedTopic.title)}</h3>

      <p style="
        color:#9fc7d6;
        font-size:12px;
        margin-top:3px;
      ">
        Four learning sections · Three self-test questions
      </p>

      <nav
        aria-label="Jump to lesson section"
        style="
          display:grid;
          grid-template-columns:repeat(2,minmax(0,1fr));
          gap:7px;
          margin:13px 0 20px;
        "
      >
        ${selectedTopic.sections.map((section, index) => `
          <button
            type="button"
            data-library-jump="${index}"
            style="
              text-align:left;
              font-size:11px;
              padding:8px 10px;
            "
          >
            ${index + 1}. ${escapeHtml(section.heading)}
          </button>
        `).join("")}
      </nav>

      ${sections}

      <div class="library-actions">
        <button
          type="button"
          data-library-read
          ${read ? "disabled" : ""}
        >
          ${read
            ? "Read Completed ✓"
            : "Mark as Read (+5 Confidence)"}
        </button>
      </div>

      <h4 style="margin-top:22px;">
        Self-test
      </h4>

      <p style="
        color:#9fc7d6;
        font-size:12px;
      ">
        Answer all three questions correctly to earn
        10 confidence points.
      </p>

      <div class="library-quiz">
        ${quiz}
      </div>

      <div
        class="library-actions"
        style="margin-top:12px;"
      >
        <button
          type="button"
          data-library-test
          ${tested ? "disabled" : ""}
        >
          ${tested
            ? "Self-Test Passed ✓"
            : "Submit Self-Test (+10 Confidence)"}
        </button>
      </div>

      ${feedback
        ? `
          <p
            class="library-feedback"
            role="status"
          >
            ${escapeHtml(feedback)}
          </p>
        `
        : ""}
    `;
  }

  function open() {
    ensureProgressArrays();
    renderTopicList();
    renderReader();

    reader.scrollTop = 0;
    element.classList.remove("hidden");
  }

  function close() {
    element.classList.add("hidden");
  }

  element.addEventListener("change", (event) => {
    const input = event.target.closest(
      "[data-question-index]"
    );

    if (!input || input.disabled) {
      return;
    }

    answers[
      `${selectedTopic.id}-${input.dataset.questionIndex}`
    ] = Number(input.value);
  });

  element.addEventListener("click", (event) => {
    if (
      event.target.closest("[data-library-close]")
    ) {
      close();
      return;
    }

    const topicButton = event.target.closest(
      "[data-topic-id]"
    );

    if (topicButton) {
      selectedTopic = libraryTopics.find(
        (topic) => topic.id === topicButton.dataset.topicId
      ) ?? selectedTopic;

      renderTopicList();
      renderReader();

      reader.scrollTop = 0;
      return;
    }

    const jumpButton = event.target.closest(
      "[data-library-jump]"
    );

    if (jumpButton) {
      const section = reader.querySelector(
        `[data-library-section="${jumpButton.dataset.libraryJump}"]`
      );

      if (section) {
        const top =
          section.getBoundingClientRect().top -
          reader.getBoundingClientRect().top +
          reader.scrollTop -
          10;

        reader.scrollTo({
          top: Math.max(0, top),
          behavior: "smooth"
        });
      }

      return;
    }

    if (
      event.target.closest("[data-library-read]")
    ) {
      if (
        gameState.completedLibraryTopics.includes(
          selectedTopic.id
        )
      ) {
        return;
      }

      gameState.completedLibraryTopics.push(
        selectedTopic.id
      );

      gameState.confidencePoints += 5;

      renderReader(
        "Topic marked as read. Confidence +5."
      );

      onUpdate?.(
        "Library topic read: +5 confidence"
      );

      return;
    }

    if (
      event.target.closest("[data-library-test]")
    ) {
      if (
        gameState.completedSelfTests.includes(
          selectedTopic.id
        )
      ) {
        return;
      }

      const missing = selectedTopic.questions.some(
        (_, index) => {
          const answer = answers[
            `${selectedTopic.id}-${index}`
          ];

          return !Number.isInteger(answer);
        }
      );

      if (missing) {
        renderReader(
          "Please answer all three questions before submitting."
        );
        return;
      }

      const correct = selectedTopic.questions.every(
        (question, index) => {
          const selection = answers[
            `${selectedTopic.id}-${index}`
          ];

          return question.choices[selection] === question.answer;
        }
      );

      if (correct) {
        gameState.completedSelfTests.push(
          selectedTopic.id
        );

        gameState.confidencePoints += 10;

        renderTopicList();

        renderReader(
          "Correct. Self-test passed. Confidence +10."
        );

        onUpdate?.(
          "Self-test passed: +10 confidence"
        );
      } else {
        renderReader(
          "Some answers were incorrect. Review the lesson and try again."
        );

        onUpdate?.(
          "Self-test needs review."
        );
      }
    }
  });

  return { close, open };
}
