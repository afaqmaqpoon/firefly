let emailIdCounter = 0;

export function createMailClient() {
  const container = document.createElement("div");
  container.className = "mail-client";

  const state = {
    emails: [],
    view: "list",
    activeEmailId: null
  };

  let unreadListener = null;
  let actionHandler = null;

  function render() {
    if (state.view === "reader" && state.activeEmailId) {
      renderReader();
    } else {
      renderList();
    }
  }

  function renderList() {
    const unreadCount = state.emails.filter((e) => e.unread).length;
    const totalCount = state.emails.length;

    const listMarkup = totalCount === 0
      ? `<div class="mail-empty">
           <div class="mail-empty-icon">M</div>
           <h3>No emails yet</h3>
           <p>New messages will arrive here.</p>
         </div>`
      : state.emails
          .slice()
          .sort((a, b) => b.id - a.id)
          .map(
            (email) => `
              <div class="mail-list-item ${email.unread ? "unread" : ""}" data-email-id="${email.id}">
                <div class="mail-list-dot"></div>
                <div class="mail-list-content">
                  <div class="mail-list-top">
                    <span class="mail-list-sender">${email.from}</span>
                    <span class="mail-list-time">${email.timestamp}</span>
                  </div>
                  <div class="mail-list-subject">${email.subject}</div>
                  <div class="mail-list-preview">${email.preview}</div>
                </div>
              </div>
            `
          )
          .join("");

    container.innerHTML = `
      <div class="mail-header">
        <div class="mail-header-left">
          <h3>Inbox</h3>
          <span class="mail-header-count">${totalCount} total, ${unreadCount} unread</span>
        </div>
      </div>
      <div class="mail-list">${listMarkup}</div>
    `;

    container.querySelectorAll("[data-email-id]").forEach((item) => {
      item.addEventListener("click", () => {
        const id = parseInt(item.dataset.emailId, 10);
        openMessage(id);
      });
    });
  }

  function renderReader() {
    const email = state.emails.find((e) => e.id === state.activeEmailId);
    if (!email) {
      state.view = "list";
      state.activeEmailId = null;
      renderList();
      return;
    }

    const actionsMarkup = email.actions && email.actions.length > 0
      ? `<div class="mail-reader-actions">
           ${email.actions.map((action) => `
             <button type="button" class="mail-action-btn ${action.variant || ""}" data-mail-action="${action.id}">
               ${action.label}
             </button>
           `).join("")}
         </div>`
      : "";

    container.innerHTML = `
      <div class="mail-reader">
        <div class="mail-reader-toolbar">
          <button type="button" class="mail-back-btn" data-mail-back>Back to Inbox</button>
        </div>
        <div class="mail-reader-content">
          <h2 class="mail-reader-subject">${email.subject}</h2>
          <div class="mail-reader-meta">
            <div class="mail-reader-from">
              <strong>${email.from}</strong>
              <span>&lt;${email.fromEmail}&gt;</span>
            </div>
            <span class="mail-reader-time">${email.timestamp}</span>
          </div>
          <div class="mail-reader-body">${email.body}</div>
          ${actionsMarkup}
        </div>
      </div>
    `;

    container.querySelector("[data-mail-back]").addEventListener("click", () => {
      const closedEmail = email;
      state.view = "list";
      state.activeEmailId = null;
      render();
      if (window.__onEmailClosed) window.__onEmailClosed(closedEmail);
    });

    container.querySelectorAll("[data-mail-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const actionId = btn.dataset.mailAction;
        const action = email.actions.find((a) => a.id === actionId);
        if (!action) return;
        if (action.onClick) action.onClick(email);
        if (actionHandler) actionHandler(actionId, email);
      });
    });
  }

  function openMessage(id) {
    const email = state.emails.find((e) => e.id === id);
    if (!email) return;

    email.unread = false;
    state.view = "reader";
    state.activeEmailId = id;
    render();

    if (unreadListener) unreadListener(getUnreadCount());
    if (window.__onEmailOpened) window.__onEmailOpened(email);
  }

  function addEmail(config) {
    const id = ++emailIdCounter;
    const preview = config.body
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 80) + (config.body.length > 80 ? "..." : "");

    state.emails.push({
      id,
      from: config.from || "Unknown",
      fromEmail: config.fromEmail || "unknown@unknown.com",
      subject: config.subject || "(No subject)",
      body: config.body || "",
      timestamp: config.timestamp || "Day 1",
      preview,
      unread: config.unread !== false,
      actions: config.actions || []
    });

    if (unreadListener) unreadListener(getUnreadCount());
    if (state.view === "list") render();
  }

  function getUnreadCount() {
    return state.emails.filter((e) => e.unread).length;
  }

  function getEmailBySubjectFragment(fragment) {
    return state.emails.find((e) => e.subject.includes(fragment));
  }

  function clearAll() {
    state.emails = [];
    state.view = "list";
    state.activeEmailId = null;
    emailIdCounter = 0;
    render();
  }

  render();

  return {
    element: container,
    addEmail,
    openMessage,
    getUnreadCount,
    getEmailBySubjectFragment,
    clearAll,
    refresh: render,
    setUnreadListener(callback) { unreadListener = callback; },
    setActionHandler(callback) { actionHandler = callback; },
    exportState() {
      return {
        emails: JSON.parse(JSON.stringify(state.emails)),
        emailIdCounter
      };
    },
    importState(saved) {
      if (!saved) return;
      state.emails = saved.emails || [];
      state.view = "list";
      state.activeEmailId = null;
      emailIdCounter = saved.emailIdCounter || state.emails.length;
      if (unreadListener) unreadListener(getUnreadCount());
      render();
    }
  };
}