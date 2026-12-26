let threadIdCounter = 0;

export function createMessagesApp() {
  const container = document.createElement("div");
  container.className = "messages-app";

  const state = {
    threads: [],
    activeThreadId: null,
    view: "list"
  };

  let actionHandler = null;

  function render() {
    if (state.view === "thread" && state.activeThreadId) {
      renderThread();
    } else {
      renderList();
    }
  }

  function renderList() {
    if (state.threads.length === 0) {
      container.innerHTML = `
        <div class="messages-empty">
          <div class="messages-empty-icon">SMS</div>
          <h3>No messages yet</h3>
          <p>Incoming texts will appear here.</p>
        </div>
      `;
      return;
    }

    const listMarkup = state.threads.map(
      (thread) => `
        <div class="messages-list-item ${thread.unread ? "unread" : ""}" data-thread-id="${thread.id}">
          <div class="messages-list-dot"></div>
          <div class="messages-list-content">
            <div class="messages-list-top">
              <span class="messages-list-number">${thread.number}</span>
              <span class="messages-list-time">${thread.lastTimestamp || ""}</span>
            </div>
            <div class="messages-list-preview">${thread.lastPreview || ""}</div>
          </div>
        </div>
      `
    ).join("");

    container.innerHTML = `
      <div class="messages-header">
        <h3>Messages</h3>
      </div>
      <div class="messages-list">${listMarkup}</div>
    `;

    container.querySelectorAll("[data-thread-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = parseInt(el.dataset.threadId, 10);
        openThread(id);
      });
    });
  }

  function renderThread() {
    const thread = state.threads.find((t) => t.id === state.activeThreadId);
    if (!thread) {
      state.view = "list";
      state.activeThreadId = null;
      renderList();
      return;
    }

    const bubblesMarkup = thread.messages.map((msg) => {
      const linkMarkup = msg.link
        ? `<div class="messages-bubble-link" data-msg-link="${msg.id}">${msg.link.display}</div>`
        : "";
      return `
        <div class="messages-bubble ${msg.from === "player" ? "from-player" : "from-sender"}">
          <div class="messages-bubble-text">${msg.text}</div>
          ${linkMarkup}
          <div class="messages-bubble-time">${msg.timestamp}</div>
        </div>
      `;
    }).join("");

    const blockState = thread.blocked ? "Blocked" : "Block sender";
    const reportState = thread.reported ? "Reported" : "Report sender";

    container.innerHTML = `
      <div class="messages-thread">
        <div class="messages-thread-toolbar">
          <button type="button" class="messages-back-btn" data-messages-back>&larr; Back</button>
          <span class="messages-thread-number">${thread.number}</span>
        </div>
        <div class="messages-thread-body">${bubblesMarkup}</div>
        <div class="messages-thread-actions">
          <button type="button" class="msg-action-btn" data-msg-block ${thread.blocked ? "disabled" : ""}>${blockState}</button>
          <button type="button" class="msg-action-btn" data-msg-report ${thread.reported ? "disabled" : ""}>${reportState}</button>
        </div>
      </div>
    `;

    container.querySelector("[data-messages-back]").addEventListener("click", () => {
      state.view = "list";
      state.activeThreadId = null;
      render();
    });

    container.querySelectorAll("[data-msg-link]").forEach((el) => {
      el.addEventListener("click", () => {
        const msgId = parseInt(el.dataset.msgLink, 10);
        const msg = thread.messages.find((m) => m.id === msgId);
        if (!msg || !msg.link) return;
        actionHandler?.("open_link", { thread, message: msg, link: msg.link });
      });
    });

    const blockBtn = container.querySelector("[data-msg-block]");
    if (blockBtn && !thread.blocked) {
      blockBtn.addEventListener("click", () => {
        thread.blocked = true;
        renderThread();
        actionHandler?.("block", { thread });
      });
    }

    const reportBtn = container.querySelector("[data-msg-report]");
    if (reportBtn && !thread.reported) {
      reportBtn.addEventListener("click", () => {
        thread.reported = true;
        renderThread();
        actionHandler?.("report", { thread });
      });
    }
  }

  function openThread(id) {
    const thread = state.threads.find((t) => t.id === id);
    if (!thread) return;
    thread.unread = false;
    state.view = "thread";
    state.activeThreadId = id;
    render();
  }

  function addThread({ number, messages, lastTimestamp, lastPreview }) {
    const id = ++threadIdCounter;
    const thread = {
      id,
      number,
      messages: messages || [],
      unread: true,
      blocked: false,
      reported: false,
      lastTimestamp: lastTimestamp || "",
      lastPreview: lastPreview || ""
    };
    state.threads.push(thread);
    if (state.view === "list") render();
    return thread;
  }

  function addMessageToThread(threadId, message) {
    const thread = state.threads.find((t) => t.id === threadId);
    if (!thread) return;
    thread.messages.push({
      id: thread.messages.length + 1,
      from: message.from || "sender",
      text: message.text || "",
      timestamp: message.timestamp || "",
      link: message.link || null
    });
    thread.lastTimestamp = message.timestamp || thread.lastTimestamp;
    thread.lastPreview = (message.text || "").slice(0, 80);
    thread.unread = state.view !== "thread" || state.activeThreadId !== threadId;
    if (state.view === "thread" && state.activeThreadId === threadId) {
      renderThread();
    } else if (state.view === "list") {
      renderList();
    }
  }

  function getUnreadCount() {
    return state.threads.filter((t) => t.unread).length;
  }

  function clearAll() {
    state.threads = [];
    state.view = "list";
    state.activeThreadId = null;
    threadIdCounter = 0;
    render();
  }

  render();

  return {
    element: container,
    addThread,
    addMessageToThread,
    getUnreadCount,
    clearAll,
    refresh: render,
    setActionHandler(callback) { actionHandler = callback; },
    exportState() {
      return {
        threads: JSON.parse(JSON.stringify(state.threads)),
        threadIdCounter
      };
    },
    importState(saved) {
      if (!saved) return;
      state.threads = saved.threads || [];
      state.view = "list";
      state.activeThreadId = null;
      threadIdCounter = saved.threadIdCounter || state.threads.length;
      render();
    }
  };
}