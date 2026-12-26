export function createBrowserApp() {
  const container = document.createElement("div");
  container.className = "browser-app";

  const state = {
    url: "about:blank",
    title: "New Tab",
    content: null
  };

  function render() {
    container.innerHTML = `
      <div class="browser-toolbar">
        <button type="button" class="browser-nav-btn" data-browser-back disabled>Back</button>
        <div class="browser-url-bar">
          <span class="browser-lock" data-browser-lock></span>
          <span class="browser-url" data-browser-url>${state.url}</span>
        </div>
      </div>
      <div class="browser-content" data-browser-content></div>
    `;

    const contentEl = container.querySelector("[data-browser-content]");
    if (state.content instanceof HTMLElement) {
      contentEl.appendChild(state.content);
    } else if (typeof state.content === "string") {
      contentEl.innerHTML = state.content;
    } else {
      contentEl.innerHTML = `<div class="browser-empty"><p>Page could not be loaded.</p></div>`;
    }
  }

  function loadPage({ url, title, content }) {
    state.url = url;
    state.title = title || "Page";
    state.content = content;
    render();
  }

  function reset() {
    state.url = "about:blank";
    state.title = "New Tab";
    state.content = null;
    render();
  }

  render();

  return {
    element: container,
    loadPage,
    reset
  };
}