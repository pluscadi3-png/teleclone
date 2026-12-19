(() => {
  "use strict";

  const JWT_KEY = "teleclone_live_jwt";
  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

  const SVG = {
    bell: `<svg ${S}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
    bellOff: `<svg ${S}><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    share: `<svg ${S}><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>`,
    stats: `<svg ${S}><rect x="4" y="13" width="4" height="7" rx="1"/><rect x="10" y="5" width="4" height="15" rx="1"/><rect x="16" y="9" width="4" height="11" rx="1"/></svg>`,
    settings: `<svg ${S}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    link: `<svg ${S}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    leave: `<svg ${S}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    comment: `<svg ${S}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
    camera: `<svg ${S}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    copy: `<svg ${S}><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    refresh: `<svg ${S}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    eye: `<svg ${S}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    lock: `<svg ${S}><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
    megaphone: `<svg ${S}><path d="M3 11v2a1 1 0 0 0 1 1h2l4.5 4.5a.8.8 0 0 0 1.3-.6V6.1a.8.8 0 0 0-1.3-.6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>`
  };

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function fmtNum(n) {
    n = Number(n || 0);
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return String(n);
  }

  async function api(path, opts = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(opts.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    const isFD = opts.body instanceof FormData;
    if (!isFD && opts.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const res = await fetch(path, {
      method: opts.method || "GET",
      headers,
      body: isFD ? opts.body : opts.body ? JSON.stringify(opts.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = Array.isArray(data.detail)
        ? data.detail.map((d) => d.msg || JSON.stringify(d)).join(", ")
        : (data.detail || data.message || `Request failed (${res.status})`);
      throw new Error(msg);
    }
    return data;
  }

  window._tcChApi = api;

  function getActiveChat(chatId) {
    if (!window.Store) return null;
    const id = chatId || Store.getState().activeChatId;
    return id ? Store.getChatById(String(id)) : null;
  }

  function isAdmin(c) {
    return Boolean(c && c.type === "channel" && (c.myRole === "owner" || c.myRole === "admin"));
  }

  function getChannelShareUrl(chat) {
    const base = window.location.origin + window.location.pathname;
    if (chat && chat.isPublic && chat.username) {
      return `${base}?join=${encodeURIComponent(String(chat.username).replace(/^@/, ""))}`;
    }
    if (chat && chat.inviteCode) {
      return `${base}?join=${encodeURIComponent(chat.inviteCode)}`;
    }
    return `${base}?join=${encodeURIComponent(String((chat && chat.username) || "").replace(/^@/, ""))}`;
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(okMsg || "Copied!")).catch(() => toast(txt));
    } else {
      toast(txt);
    }
  }

  function closeModal() {
    const el = document.getElementById("tc-cs-overlay");
    if (el) el.remove();
  }

  function createModal(titleHtml, subText, bodyHtml, tabsHtml) {
    closeModal();
    const ov = document.createElement("div");
    ov.id = "tc-cs-overlay";
    ov.className = "tc-cs-overlay";
    ov.innerHTML = `
      <div class="tc-cs-modal">
        <div class="tc-cs-hdr">
          <div>
            <div class="tc-cs-hdr-title">${titleHtml}</div>
            ${subText ? `<div class="tc-cs-hdr-sub">${esc(subText)}</div>` : ""}
          </div>
          <button type="button" class="tc-cs-close" id="tc-cs-close">&times;</button>
        </div>
        ${tabsHtml || ""}
        <div class="tc-cs-body" id="tc-cs-body">${bodyHtml || ""}</div>
      </div>
    `;
    ov.addEventListener("click", (e) => { if (e.target === ov) closeModal(); });
    ov.querySelector("#tc-cs-close").onclick = closeModal;
    document.body.appendChild(ov);
    return ov;
  }

  function patchChatInStore(updated) {
    if (!updated || !window.Store) return;
    const target = Store.getChatById(String(updated.id));
    if (target) {
      Object.assign(target, updated, { id: String(updated.id), messages: target.messages });
    } else if (window.Store.getState) {
      const st = Store.getState();
      if (Array.isArray(st.chats)) st.chats.unshift({ ...updated, id: String(updated.id), messages: [] });
    }
    if (window.App) window.App.renderAll();
    syncEnhancedUI(getActiveChat());
  }

  // ==================== 1. TELEGRAM 2-STEP CHANNEL CREATION WIZARD ====================
  function openCreateChannelWizard() {
    if (typeof window._tcNativeNewChannelWizard === "function") {
      window._tcNativeNewChannelWizard();
      return;
    }
    let state = {
      step: 1,
      name: "",
      description: "",
      avatarUrl: "",
      isPublic: true,
      username: "",
      commentsEnabled: true,
      signMessages: false,
      protectContent: false
    };

    const ov = createModal(`${SVG.megaphone} New Channel`, "Broadcast messages to unlimited subscribers", "");
    const body = ov.querySelector("#tc-cs-body");

    function render() {
      if (state.step === 1) {
        body.innerHTML = `
          <div class="tc-cs-av-row">
            <label class="tc-cs-av-pick" title="Upload Channel Photo">
              ${state.avatarUrl ? `<img src="${esc(state.avatarUrl)}" alt="Channel DP" />` : SVG.camera}
              <input type="file" id="tc-cw-file" accept="image/*" style="display:none;" />
            </label>
            <div style="flex:1;" class="tc-cs-field">
              <span class="tc-cs-label">Channel Name</span>
              <input id="tc-cw-name" class="tc-cs-input" placeholder="e.g. Tech Announcements" maxlength="80" value="${esc(state.name)}" />
            </div>
          </div>
          <div class="tc-cs-field">
            <span class="tc-cs-label">Description (Optional)</span>
            <textarea id="tc-cw-desc" class="tc-cs-textarea" placeholder="What is this channel about?" maxlength="250">${esc(state.description)}</textarea>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-cw-cancel">Cancel</button>
            <button type="button" class="tc-cs-btn primary" id="tc-cw-next">Next: Channel Settings</button>
          </div>
        `;
        body.querySelector("#tc-cw-cancel").onclick = closeModal;
        body.querySelector("#tc-cw-file").onchange = async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            toast("Uploading channel photo...");
            const fd = new FormData();
            fd.append("file", f);
            const up = await api("/api/upload", { method: "POST", body: fd });
            const u = up.url || (up.attachment && up.attachment.src); if (u) { state.avatarUrl = u; render(); }
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-cw-next").onclick = () => {
          state.name = body.querySelector("#tc-cw-name").value.trim();
          state.description = body.querySelector("#tc-cw-desc").value.trim();
          if (!state.name) { toast("Please enter a channel name"); return; }
          state.step = 2;
          render();
        };
      } else {
        body.innerHTML = `
          <div class="tc-cs-field">
            <span class="tc-cs-label">Channel Type</span>
            <div class="tc-cs-type-grid">
              <button type="button" class="tc-cs-type-card ${state.isPublic ? "active" : ""}" id="tc-cw-pub">
                <strong>Public Channel</strong>
                <small>Anyone can find via search & join with @username</small>
              </button>
              <button type="button" class="tc-cs-type-card ${!state.isPublic ? "active" : ""}" id="tc-cw-priv">
                <strong>Private Channel</strong>
                <small>Join only via a private invite link you share</small>
              </button>
            </div>
          </div>
          ${state.isPublic ? `
            <div class="tc-cs-field">
              <span class="tc-cs-label">Permanent Public Link (@username)</span>
              <input id="tc-cw-user" class="tc-cs-input" placeholder="e.g. tech_updates" maxlength="32" value="${esc(state.username)}" />
            </div>
          ` : `
            <div class="tc-cs-link-box">
              <span class="tc-cs-link-url">Private invite link will be auto-generated upon creation</span>
            </div>
          `}
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta">
              <strong>Allow Comments</strong>
              <small>Subscribers can comment under your posts</small>
            </div>
            <input type="checkbox" class="tc-cs-switch" id="tc-cw-cm" ${state.commentsEnabled ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta">
              <strong>Sign Messages</strong>
              <small>Show admin's name below channel posts</small>
            </div>
            <input type="checkbox" class="tc-cs-switch" id="tc-cw-sign" ${state.signMessages ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta">
              <strong>Restrict Saving Content</strong>
              <small>Disable forwarding & copying from this channel</small>
            </div>
            <input type="checkbox" class="tc-cs-switch" id="tc-cw-prot" ${state.protectContent ? "checked" : ""} />
          </label>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-cw-back">Back</button>
            <button type="button" class="tc-cs-btn primary" id="tc-cw-create">Create Channel</button>
          </div>
        `;
        body.querySelector("#tc-cw-pub").onclick = () => { state.isPublic = true; render(); };
        body.querySelector("#tc-cw-priv").onclick = () => { state.isPublic = false; render(); };
        body.querySelector("#tc-cw-back").onclick = () => { state.step = 1; render(); };
        body.querySelector("#tc-cw-create").onclick = async () => {
          const btn = body.querySelector("#tc-cw-create");
          const unameEl = body.querySelector("#tc-cw-user");
          state.username = unameEl ? unameEl.value.trim().replace(/^@+/, "") : "";
          state.commentsEnabled = body.querySelector("#tc-cw-cm").checked;
          state.signMessages = body.querySelector("#tc-cw-sign").checked;
          state.protectContent = body.querySelector("#tc-cw-prot").checked;
          if (state.isPublic && !state.username) {
            toast("Enter a @username or switch to Private Channel");
            return;
          }
          btn.disabled = true;
          btn.textContent = "Creating...";
          try {
            const res = await api("/api/chats/channel", {
              method: "POST",
              body: {
                name: state.name,
                username: state.isPublic ? state.username : "",
                description: state.description,
                avatarUrl: state.avatarUrl,
                isPublic: state.isPublic,
                commentsEnabled: state.commentsEnabled,
                signMessages: state.signMessages,
                protectContent: state.protectContent
              }
            });
            closeModal();
            if (res.chat) {
              patchChatInStore(res.chat);
              if (window.App && typeof window.App.openChat === "function") {
                window.App.openChat(String(res.chat.id));
              }
              toast("Channel created!");
            }
          } catch (err) {
            btn.disabled = false;
            btn.textContent = "Create Channel";
            toast(err.message || "Failed to create channel");
          }
        };
      }
    }
    render();
  }

  // ==================== 2. TELEGRAM 4-TAB MANAGE & STATS HUB ====================
  function openManageHub(chatId, initialTab = "settings") {
    const chat = getActiveChat(chatId);
    if (!chat || chat.type !== "channel") return;
    let activeTab = initialTab;
    let draftAvatar = chat.avatarUrl || "";
    let draftPublic = Boolean(chat.isPublic !== undefined ? chat.isPublic : chat.username);

    const tabsHtml = `
      <div class="tc-cs-tabs" id="tc-cs-tabs">
        <button type="button" class="tc-cs-tab" data-tab="settings">Settings</button>
        <button type="button" class="tc-cs-tab" data-tab="links">Type & Link</button>
        <button type="button" class="tc-cs-tab" data-tab="members">Members</button>
        <button type="button" class="tc-cs-tab" data-tab="stats">Statistics</button>
      </div>
    `;
    const ov = createModal(`${SVG.settings} Manage Channel`, chat.name, "", tabsHtml);
    const body = ov.querySelector("#tc-cs-body");
    const tabBtns = Array.from(ov.querySelectorAll(".tc-cs-tab"));

    function setTabUI() {
      tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === activeTab));
    }

    async function renderTab() {
      setTabUI();
      const c = getActiveChat(chat.id) || chat;

      if (activeTab === "settings") {
        body.innerHTML = `
          <div class="tc-cs-av-row">
            <label class="tc-cs-av-pick" title="Change Channel Photo">
              ${draftAvatar ? `<img src="${esc(draftAvatar)}" />` : SVG.camera}
              <input type="file" id="tc-mh-file" accept="image/*" style="display:none;" />
            </label>
            <div style="flex:1;" class="tc-cs-field">
              <span class="tc-cs-label">Channel Name</span>
              <input id="tc-mh-title" class="tc-cs-input" value="${esc(c.name)}" maxlength="80" />
            </div>
          </div>
          <div class="tc-cs-field">
            <span class="tc-cs-label">Description</span>
            <textarea id="tc-mh-desc" class="tc-cs-textarea" maxlength="250">${esc(c.description || "")}</textarea>
          </div>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Comments</strong><small>Allow subscribers to discuss posts</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-mh-cm" ${c.commentsEnabled !== false ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Sign Messages</strong><small>Add admin name under each post</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-mh-sign" ${c.signMessages ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Reactions</strong><small>Enable emoji reactions on broadcasts</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-mh-react" ${c.reactionsEnabled !== false ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Restrict Saving Content</strong><small>Block forwarding & copying posts</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-mh-prot" ${c.protectContent ? "checked" : ""} />
          </label>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn primary" id="tc-mh-save">Save Changes</button>
          </div>
        `;
        body.querySelector("#tc-mh-file").onchange = async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            const fd = new FormData();
            fd.append("file", f);
            const up = await api("/api/upload", { method: "POST", body: fd });
            const u = up.url || (up.attachment && up.attachment.src); if (u) { draftAvatar = u; renderTab(); }
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-mh-save").onclick = async () => {
          try {
            const res = await api(`/api/chats/${c.id}/profile`, {
              method: "PUT",
              body: {
                title: body.querySelector("#tc-mh-title").value.trim(),
                description: body.querySelector("#tc-mh-desc").value.trim(),
                avatarUrl: draftAvatar,
                commentsEnabled: body.querySelector("#tc-mh-cm").checked,
                signMessages: body.querySelector("#tc-mh-sign").checked,
                reactionsEnabled: body.querySelector("#tc-mh-react").checked,
                protectContent: body.querySelector("#tc-mh-prot").checked
              }
            });
            if (res.chat) patchChatInStore(res.chat);
            toast("Channel settings saved!");
          } catch (err) { toast(err.message); }
        };
      }

      else if (activeTab === "links") {
        const shareUrl = getChannelShareUrl({ ...c, isPublic: draftPublic });
        body.innerHTML = `
          <div class="tc-cs-type-grid">
            <button type="button" class="tc-cs-type-card ${draftPublic ? "active" : ""}" id="tc-lk-pub">
              <strong>Public Channel</strong>
              <small>Searchable via @username</small>
            </button>
            <button type="button" class="tc-cs-type-card ${!draftPublic ? "active" : ""}" id="tc-lk-priv">
              <strong>Private Channel</strong>
              <small>Invite link access only</small>
            </button>
          </div>
          ${draftPublic ? `
            <div class="tc-cs-field">
              <span class="tc-cs-label">Public @username</span>
              <input id="tc-lk-user" class="tc-cs-input" value="${esc(String(c.username || "").replace(/^@/, ""))}" placeholder="channel_username" />
            </div>
          ` : ""}
          <div class="tc-cs-field">
            <span class="tc-cs-label">Direct Invite Link</span>
            <div class="tc-cs-link-box">
              <div class="tc-cs-link-url" id="tc-lk-url">${esc(shareUrl)}</div>
            </div>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-lk-copy">${SVG.copy} Copy Link</button>
            <button type="button" class="tc-cs-btn secondary" id="tc-lk-revoke">${SVG.refresh} Revoke</button>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn primary" id="tc-lk-save">Save Channel Type</button>
          </div>
        `;
        body.querySelector("#tc-lk-pub").onclick = () => { draftPublic = true; renderTab(); };
        body.querySelector("#tc-lk-priv").onclick = () => { draftPublic = false; renderTab(); };
        body.querySelector("#tc-lk-copy").onclick = () => copyText(body.querySelector("#tc-lk-url").textContent, "Channel link copied!");
        body.querySelector("#tc-lk-revoke").onclick = async () => {
          try {
            const res = await api(`/api/chats/${c.id}/invite/revoke`, { method: "POST" });
            c.inviteCode = res.inviteCode;
            patchChatInStore(c);
            renderTab();
            toast("Invite link revoked & regenerated!");
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-lk-save").onclick = async () => {
          const uEl = body.querySelector("#tc-lk-user");
          const uname = uEl ? uEl.value.trim().replace(/^@+/, "") : "";
          if (draftPublic && !uname) { toast("Enter a @username for public channel"); return; }
          try {
            const res = await api(`/api/chats/${c.id}/profile`, {
              method: "PUT",
              body: { isPublic: draftPublic, username: draftPublic ? uname : "" }
            });
            if (res.chat) patchChatInStore(res.chat);
            renderTab();
            toast("Channel type updated!");
          } catch (err) { toast(err.message); }
        };
      }

      else if (activeTab === "members") {
        body.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:16px;">Loading subscribers...</div>`;
        try {
          const info = await api(`/api/chats/${c.id}/info`);
          const members = info.members || (c.members || []);
          body.innerHTML = `
            <div class="tc-cs-btn-row">
              <input id="tc-mb-add-inp" class="tc-cs-input" placeholder="Add subscriber by @username" style="flex:1;" />
              <button type="button" class="tc-cs-btn primary" id="tc-mb-add-btn" style="flex:0 0 auto;padding:0 14px;">Add</button>
            </div>
            <div class="tc-cs-label">${members.length} ${members.length === 1 ? "Subscriber" : "Subscribers"}</div>
            <div id="tc-mb-list" style="display:flex;flex-direction:column;gap:8px;">
              ${members.map((m) => {
                const role = m.role || "member";
                const isOwner = role === "owner";
                const isAdm = role === "admin";
                return `
                  <div class="tc-cs-mem-row">
                    <div class="tc-cs-mem-av" style="background:${esc(m.avatarColor || "#3390ec")}">
                      ${m.avatarUrl ? `<img src="${esc(m.avatarUrl)}" />` : esc((m.name || "U").slice(0, 2).toUpperCase())}
                    </div>
                    <div class="tc-cs-mem-info">
                      <div class="tc-cs-mem-name">${esc(m.name)} ${isOwner || isAdm ? `<span class="tc-cs-role-tag">${role}</span>` : ""}</div>
                      <div class="tc-cs-mem-sub">${esc(m.username || "")}</div>
                    </div>
                    ${!isOwner ? `
                      <button type="button" class="tc-cs-mini-btn" data-role-uid="${m.id}" data-next-role="${isAdm ? "member" : "admin"}">${isAdm ? "Demote" : "Make Admin"}</button>
                      <button type="button" class="tc-cs-mini-btn danger" data-kick-uid="${m.id}">Remove</button>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          `;
          body.querySelector("#tc-mb-add-btn").onclick = async () => {
            const u = body.querySelector("#tc-mb-add-inp").value.trim();
            if (!u) return;
            try {
              await api(`/api/chats/${c.id}/members`, { method: "POST", body: { username: u } });
              toast("Subscriber added!");
              renderTab();
            } catch (err) { toast(err.message); }
          };
          body.querySelectorAll("[data-role-uid]").forEach((btn) => {
            btn.onclick = async () => {
              try {
                await api(`/api/chats/${c.id}/members/${btn.dataset.roleUid}/role`, {
                  method: "PUT",
                  body: { role: btn.dataset.nextRole }
                });
                toast("Role updated!");
                renderTab();
              } catch (err) { toast(err.message); }
            };
          });
          body.querySelectorAll("[data-kick-uid]").forEach((btn) => {
            btn.onclick = async () => {
              try {
                await api(`/api/chats/${c.id}/members/${btn.dataset.kickUid}`, { method: "DELETE" });
                toast("Subscriber removed");
                renderTab();
              } catch (err) { toast(err.message); }
            };
          });
        } catch (err) {
          body.innerHTML = `<div style="color:#ef4444;">${esc(err.message)}</div>`;
        }
      }

      else if (activeTab === "stats") {
        body.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:16px;">Loading channel analytics...</div>`;
        try {
          const data = await api(`/api/chats/${c.id}/stats`);
          const st = data.stats;
          const maxV = Math.max(1, ...(st.dailyViews || []).map((d) => d.views));
          const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
          body.innerHTML = `
            <div class="tc-cs-kpi-grid">
              <div class="tc-cs-kpi">
                <div class="tc-cs-kpi-val">${fmtNum(st.subscribers)}</div>
                <div class="tc-cs-kpi-lbl">Subscribers (${st.admins} admin)</div>
                <div class="tc-cs-kpi-sub">+${st.newSubscribers7d} last 7 days</div>
              </div>
              <div class="tc-cs-kpi">
                <div class="tc-cs-kpi-val">${fmtNum(st.totalViews)}</div>
                <div class="tc-cs-kpi-lbl">Total Post Views</div>
                <div class="tc-cs-kpi-sub">+${fmtNum(st.views7d)} last 7 days</div>
              </div>
              <div class="tc-cs-kpi">
                <div class="tc-cs-kpi-val">${fmtNum(st.avgViewsPerPost)}</div>
                <div class="tc-cs-kpi-lbl">Avg Views / Post</div>
                <div class="tc-cs-kpi-sub">${st.totalPosts} total posts</div>
              </div>
              <div class="tc-cs-kpi">
                <div class="tc-cs-kpi-val">${st.engagementRate}%</div>
                <div class="tc-cs-kpi-lbl">Engagement Rate</div>
                <div class="tc-cs-kpi-sub">${st.totalComments} comments</div>
              </div>
            </div>
            <div class="tc-cs-field">
              <span class="tc-cs-label">7-Day Views Trend</span>
              <div class="tc-cs-chart">
                ${(st.dailyViews || []).map((d) => {
                  const pct = Math.max(6, Math.round((d.views / maxV) * 100));
                  const lbl = days[new Date(d.ts * 1000).getDay()];
                  return `<div class="tc-cs-bar-col" title="${d.views} views"><div class="tc-cs-bar-fill" style="height:${pct}%"></div><span class="tc-cs-bar-day">${lbl}</span></div>`;
                }).join("")}
              </div>
            </div>
            <div class="tc-cs-field">
              <span class="tc-cs-label">Recent Posts Performance</span>
              ${(st.recentPosts || []).length ? st.recentPosts.map((p) => `
                <div class="tc-cs-post-stat">
                  <div class="tc-cs-post-stat-txt">${esc(p.snippet)}</div>
                  <div class="tc-cs-post-stat-meta">
                    <span>${fmtNum(p.views)} views</span>
                    <span>${p.comments} cmts</span>
                  </div>
                </div>
              `).join("") : `<div style="font-size:12.5px;color:var(--text-muted);">No posts yet.</div>`}
            </div>
          `;
        } catch (err) {
          body.innerHTML = `<div style="color:#ef4444;">${esc(err.message)}</div>`;
        }
      }
    }

    tabBtns.forEach((b) => {
      b.onclick = () => { activeTab = b.dataset.tab; renderTab(); };
    });
    renderTab();
  }

  // ==================== 3. INVITE LINK PREVIEW & 1-TAP JOIN ====================
  async function openInvitePreview(code) {
    if (!code) return;
    const ov = createModal(`${SVG.megaphone} Channel Preview`, "Loading channel details...", `<div style="text-align:center;padding:24px;color:var(--text-muted);">Fetching channel...</div>`);
    const body = ov.querySelector("#tc-cs-body");
    try {
      const data = await api(`/api/chats/invite/${encodeURIComponent(code)}`);
      const ch = data.channel;
      const posts = data.previewPosts || [];
      body.innerHTML = `
        <div class="tc-cs-prev-hero">
          <div class="tc-cs-prev-av" style="background:${esc(ch.avatarColor)}">
            ${ch.avatarUrl ? `<img src="${esc(ch.avatarUrl)}" />` : esc((ch.name || "C").slice(0, 2).toUpperCase())}
          </div>
          <div style="font-size:18px;font-weight:700;">${esc(ch.name)}</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px;">
            ${ch.username ? esc(ch.username) + " • " : "Private Channel • "}${fmtNum(ch.subscribersCount)} ${ch.subscribersCount === 1 ? "subscriber" : "subscribers"}
          </div>
          ${ch.description ? `<p style="font-size:13px;margin:10px 0 0;color:var(--text-secondary);">${esc(ch.description)}</p>` : ""}
        </div>
        ${posts.length ? `
          <div class="tc-cs-field">
            <span class="tc-cs-label">Recent Broadcasts</span>
            ${posts.slice(-3).map((p) => `
              <div class="tc-cs-prev-post">
                <div>${esc(p.text)}</div>
                <small>${fmtNum(p.viewsCount)} views • ${p.commentsCount} comments</small>
              </div>
            `).join("")}
          </div>
        ` : ""}
        <div class="tc-cs-btn-row">
          <button type="button" class="tc-cs-btn primary" id="tc-inv-join-btn">
            ${ch.isMember ? "Open Channel" : "JOIN CHANNEL"}
          </button>
        </div>
      `;
      body.querySelector("#tc-inv-join-btn").onclick = async () => {
        if (ch.isMember) {
          closeModal();
          if (window.App) window.App.openChat(String(ch.id));
          return;
        }
        try {
          const res = await api(`/api/chats/invite/${encodeURIComponent(code)}/join`, { method: "POST" });
          closeModal();
          if (res.chat) {
            patchChatInStore(res.chat);
            if (window.App) window.App.openChat(String(res.chat.id));
            toast("Joined channel!");
          }
        } catch (err) { toast(err.message); }
      };
    } catch (err) {
      body.innerHTML = `<div style="text-align:center;color:#ef4444;padding:18px;">${esc(err.message)}</div>`;
    }
  }

  // ==================== 4. LIVE CHANNEL UI ENHANCER (HEADER, BOTTOM BAR, POST CARDS) ====================
  function syncEnhancedUI(chat) {
    const c = chat || getActiveChat();
    const isCh = Boolean(c && c.type === "channel");
    /* TC_CH_JS_FIX_V3 */
    const admin = isAdmin(c);
    document.body.classList.toggle("tc-active-is-channel", isCh);

    // 4a. Channel Header Quick Buttons (Stats / Manage / Copy Invite Link)
    const hdrActions = document.querySelector(".chat-header-actions");
    if (hdrActions) {
      hdrActions.querySelectorAll("button").forEach((b) => {
        const sig = ((b.id || "") + " " + (b.title || "") + " " + (b.getAttribute("aria-label") || "") + " " + (b.dataset.action || "")).toLowerCase();
        const cls = (b.className || "").toLowerCase();
        if (sig.includes("call") || sig.includes("voice") || sig.includes("video") || cls.includes("call")) {
          b.classList.toggle("tc-ch-hide-call", isCh);
        }
      });
    }
    if (hdrActions) {
      let wrap = document.getElementById("tc-ch-hdr-tools");
      if (isCh) {
        if (!wrap) {
          wrap = document.createElement("div");
          wrap.id = "tc-ch-hdr-tools";
          wrap.style.cssText = "display:inline-flex;align-items:center;gap:2px;";
          hdrActions.insertBefore(wrap, hdrActions.firstChild);
        }
        wrap.innerHTML = `
          ${admin ? `<button type="button" class="tc-ch-hdr-btn" id="tc-ch-hdr-stats" title="Channel Statistics">${SVG.stats}</button>` : ""}
          ${admin ? `<button type="button" class="tc-ch-hdr-btn" id="tc-ch-hdr-manage" title="Manage Channel">${SVG.settings}</button>` : ""}
          <button type="button" class="tc-ch-hdr-btn" id="tc-ch-hdr-link" title="Copy Channel Link">${SVG.link}</button>
        `;
        const stBtn = wrap.querySelector("#tc-ch-hdr-stats");
        if (stBtn) stBtn.onclick = (e) => { e.stopPropagation(); openManageHub(c.id, "stats"); };
        const mgBtn = wrap.querySelector("#tc-ch-hdr-manage");
        if (mgBtn) mgBtn.onclick = (e) => { e.stopPropagation(); openManageHub(c.id, "settings"); };
        wrap.querySelector("#tc-ch-hdr-link").onclick = (e) => {
          e.stopPropagation();
          copyText(getChannelShareUrl(c), "Channel invite link copied!");
        };
      } else if (wrap) {
        wrap.remove();
      }
    }

    // 4b. Replace Silent Broadcast Button emoji with crisp SVG
    const silentBtn = document.getElementById("tc-ch-silent-btn");
    if (silentBtn && isCh && admin) {
      const isSil = silentBtn.classList.contains("is-silent");
      silentBtn.innerHTML = isSil ? SVG.bellOff : SVG.bell;
    }

    // 4c. Upgrade Subscriber Bottom Bar (JOIN for visitors, Mute + Share + Leave for subscribers)
    const subBar = document.getElementById("tc-channel-sub-bar");
    if (subBar && isCh && !admin) {
      const isVisitor = Boolean(c.isPreview || c.isMember === false || c.role === "visitor");
      if (isVisitor) {
        subBar.innerHTML = `
          <button type="button" class="tc-ch-sub-btn tc-ch-join-btn" id="tc-ch-join-channel-btn">
            <span>JOIN CHANNEL</span>
          </button>
        `;
        const jBtn = subBar.querySelector("#tc-ch-join-channel-btn");
        if (jBtn) {
          jBtn.onclick = async () => {
            jBtn.disabled = true;
            jBtn.innerHTML = "<span>JOINING...</span>";
            try {
              const res = await api(`/api/chats/${c.id}/join`, { method: "POST" });
              c.isPreview = false;
              c.isMember = true;
              c.role = "member";
              if (res && res.chat) patchChatInStore(Object.assign({}, res.chat, { isPreview: false, isMember: true }));
              if (window.LiveBridge && typeof window.LiveBridge.syncAll === "function") {
                window.LiveBridge.syncAll().catch(() => {});
              }
              syncEnhancedUI(getActiveChat(c.id));
              if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
              toast("Joined channel!");
            } catch (err) {
              jBtn.disabled = false;
              jBtn.innerHTML = "<span>JOIN CHANNEL</span>";
              toast(err.message || "Could not join channel");
            }
          };
        }
      } else {
      const muted = Boolean(c.muted);
      subBar.innerHTML = `
        <button type="button" class="tc-ch-sub-btn" id="tc-ch-mute-toggle">
          ${muted ? SVG.bell : SVG.bellOff}
          <span>${muted ? "UNMUTE" : "MUTE"}</span>
        </button>
        <button type="button" class="tc-ch-sub-icon-btn" id="tc-ch-sub-share" title="Copy Channel Link">${SVG.share}</button>
        <button type="button" class="tc-ch-sub-icon-btn danger" id="tc-ch-sub-leave" title="Leave Channel">${SVG.leave}</button>
      `;
      subBar.querySelector("#tc-ch-mute-toggle").onclick = async () => {
        const nextMuted = !Boolean(c.muted);
        try {
          await api(`/api/chats/${c.id}/state`, { method: "PUT", body: { muted: nextMuted } });
          c.muted = nextMuted;
          syncEnhancedUI(c);
          if (window.App) window.App.renderAll();
          toast(nextMuted ? "Channel muted" : "Channel unmuted");
        } catch (err) { toast(err.message); }
      };
      subBar.querySelector("#tc-ch-sub-share").onclick = () => copyText(getChannelShareUrl(c), "Channel link copied!");
      subBar.querySelector("#tc-ch-sub-leave").onclick = async () => {
        if (!confirm(`Leave "${c.name}"?`)) return;
        try {
          await api(`/api/chats/${c.id}/leave`, { method: "POST" });
          const st = Store.getState();
          if (Array.isArray(st.chats)) {
            st.chats = st.chats.filter((x) => String(x.id) !== String(c.id));
            if (String(st.activeChatId) === String(c.id)) st.activeChatId = null;
          }
          if (window.App) window.App.renderAll();
          toast("Left channel");
        } catch (err) { toast(err.message); }
      };
      }
    }

    // 4d. Floating Share/Forward Button & SVG Comments Icon on Channel Posts
    if (isCh) {
      const container = document.getElementById("messages-container");
      if (container) {
        container.querySelectorAll(".msg-row.channel-post").forEach((row) => {
          // Upgrade Comments Bar icon
          /* TC_CH_JS_FIX_V2 */
          const vwSpan = row.querySelector(".ch-post-views");
          if (vwSpan && !vwSpan.querySelector("svg")) {
            const numTxt = vwSpan.textContent.replace(/[^0-9KMkm.,]/g, "").trim() || "1";
            vwSpan.innerHTML = SVG.eye + "<span>" + esc(numTxt) + "</span>";
          }
          const cmSpan = row.querySelector(".ch-comments-bar span:first-child");
          if (cmSpan && !cmSpan.querySelector("svg")) {
            const cleanTxt = cmSpan.textContent.replace(/💬/g, "").trim();
            cmSpan.innerHTML = SVG.comment + esc(cleanTxt);
          }
          // Add floating Share/Forward button (unless protectContent is ON)
          const existingFab = row.querySelector(".tc-ch-post-share-fab");
          if (c.protectContent) {
            if (existingFab) existingFab.remove();
          } else if (!existingFab) {
            const bubble = row.querySelector(".msg-bubble");
            const msgId = bubble && bubble.dataset ? bubble.dataset.msgId : null;
            if (msgId) {
              const fab = document.createElement("button");
              fab.type = "button";
              fab.className = "tc-ch-post-share-fab";
              fab.title = "Forward / Share Post";
              fab.innerHTML = SVG.share;
              fab.onclick = (e) => {
                e.stopPropagation();
                const link = `${getChannelShareUrl(c)}&post=${encodeURIComponent(msgId)}`;
                copyText(link, "Post link copied! Share anywhere.");
              };
              row.appendChild(fab);
            }
          }
        });
      }
    }
  }


  /* TC_COMMENTS_FIX_V127 */
  async function openCommentsModal(chatId, msgId) {
    const chat = getActiveChat(chatId);
    if (!chat) { toast("Channel not loaded"); return; }
    const cid = String(chat.id);
    const mid = String(msgId || "").trim();
    if (!mid || mid.startsWith("temp_")) { toast("Wait for post to finish sending"); return; }
    const msg = (chat.messages || []).find((m) => String(m.id) === mid);

    const old = document.getElementById("tc-ch-comments-overlay");
    if (old) old.remove();

    const ov = document.createElement("div");
    ov.id = "tc-ch-comments-overlay";
    ov.className = "tc-ch-overlay tc-cm-overlay-v2";
    ov.innerHTML = `
      <div class="tc-ch-sheet tc-cm-sheet-v2">
        <div class="tc-ch-sheet-hdr">
          <div>
            <div class="tc-ch-sheet-title">Comments</div>
            <div class="tc-ch-sheet-sub">${esc(chat.name)}</div>
          </div>
          <button type="button" class="tc-ch-close" id="tc-cm-close">&times;</button>
        </div>
        ${msg && msg.text ? `<div class="tc-cm-post-preview">${esc(msg.text.slice(0, 140))}</div>` : ""}
        <div class="tc-cm-list" id="tc-cm-list">
          <div class="tc-cm-empty">Loading comments...</div>
        </div>
        <form class="tc-cm-form tc-cm-form-v2" id="tc-cm-form">
          <input type="text" id="tc-cm-input" class="tc-cs-input" placeholder="Write a comment..." autocomplete="off" maxlength="1000" />
          <button type="submit" class="tc-cm-send-v2" id="tc-cm-send-btn">Send</button>
        </form>
      </div>
    `;
    const close = () => ov.remove();
    ov.addEventListener("click", (ev) => { if (ev.target === ov) close(); });
    ov.querySelector("#tc-cm-close").onclick = close;
    document.body.appendChild(ov);

    const listEl = ov.querySelector("#tc-cm-list");
    const inp = ov.querySelector("#tc-cm-input");
    const sendBtn = ov.querySelector("#tc-cm-send-btn");

    function updatePostCount(cnt) {
      if (msg) msg.commentsCount = cnt;
      const bar = document.querySelector(`.ch-comments-bar[data-ch-comments="${mid}"] span:first-child`);
      if (bar) {
        const label = cnt > 0 ? `${cnt} ${cnt === 1 ? "Comment" : "Comments"}` : "Leave a comment";
        bar.innerHTML = SVG.comment + esc(label);
      }
    }

    function renderList(items) {
      if (!items || !items.length) {
        listEl.innerHTML = '<div class="tc-cm-empty">No comments yet. Be the first to reply!</div>';
        return;
      }
      listEl.innerHTML = items.map((cm) => `
        <div class="tc-cm-item" data-cm-id="${cm.id}">
          <div class="tc-cm-av" style="background:${esc(cm.avatarColor || "#3390ec")}">
            ${cm.avatarUrl ? `<img src="${esc(cm.avatarUrl)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />` : esc(cm.initials || (cm.name || "U").slice(0, 2).toUpperCase())}
          </div>
          <div class="tc-cm-body-v2">
            <div class="tc-cm-top-v2">
              <span class="tc-cm-name-v2">${esc(cm.name || "User")}</span>
              <span class="tc-cm-time-v2">${esc(cm.time || "")}</span>
              ${cm.canDelete ? `<button type="button" class="tc-cm-del-v2" data-del-cm="${cm.id}" title="Delete">&times;</button>` : ""}
            </div>
            <div class="tc-cm-text-v2">${esc(cm.text || "")}</div>
          </div>
        </div>
      `).join("");
      listEl.scrollTop = listEl.scrollHeight;
    }

    let items = [];
    try {
      const data = await api(`/api/chats/${cid}/messages/${mid}/comments`);
      items = data.comments || [];
      renderList(items);
      updatePostCount(items.length);
    } catch (err) {
      listEl.innerHTML = `<div class="tc-cm-empty" style="color:#ef4444;">${esc(err.message || "Failed to load comments")}</div>`;
    }

    listEl.addEventListener("click", async (ev) => {
      const del = ev.target.closest("[data-del-cm]");
      if (!del) return;
      const cmId = del.getAttribute("data-del-cm");
      try {
        const res = await api(`/api/chats/${cid}/messages/${mid}/comments/${cmId}`, { method: "DELETE" });
        items = items.filter((x) => String(x.id) !== String(cmId));
        renderList(items);
        updatePostCount(res.commentsCount != null ? res.commentsCount : items.length);
      } catch (err) { toast(err.message || "Failed to delete"); }
    });

    ov.querySelector("#tc-cm-form").onsubmit = async (ev) => {
      ev.preventDefault();
      const text = inp.value.trim();
      if (!text) return;
      sendBtn.disabled = true;
      try {
        const res = await api(`/api/chats/${cid}/messages/${mid}/comments`, {
          method: "POST",
          body: { text }
        });
        inp.value = "";
        if (res.comment) items.push(res.comment);
        renderList(items);
        updatePostCount(res.commentsCount != null ? res.commentsCount : items.length);
      } catch (err) {
        toast(err.message || "Failed to post comment");
      } finally {
        sendBtn.disabled = false;
      }
    };
  }

  // ==================== 5. HOOKS & BOOTSTRAP ====================
  function boot() {
    // Wrap TCChannelPro so all existing triggers use the upgraded UI & Hub
    if (window.TCChannelPro) {
      const origSync = window.TCChannelPro.syncChannelUI;
      window.TCChannelPro.syncChannelUI = function (chat) {
        if (typeof origSync === "function") origSync(chat);
        syncEnhancedUI(chat);
      };
      window.TCChannelPro.openCommentsSheet = function (chatId, msgId) {
        openCommentsModal(chatId, msgId);
      };
      window.TCChannelPro.openManageModal = function (chatId) {
        openManageHub(chatId, "settings");
      };
    }

    /* TC_SMOOTH_ANIM_V133 */
    (function bindSmoothTransitionsAndSwipe() {
      if (window._tcSmoothAnimV133) return;
      window._tcSmoothAnimV133 = true;

      const app = document.querySelector(".app-container");
      const sidebar = document.querySelector(".sidebar");
      const workspace = document.querySelector(".chat-workspace");

      // Re-trigger subtle glide animation when switching bottom tabs or folders
      document.addEventListener("click", (e) => {
        const navBtn = e.target && e.target.closest ? e.target.closest(".bottom-nav-item, .folder-tab") : null;
        if (!navBtn) return;
        const target = navBtn.matches(".folder-tab") || navBtn.dataset.btab === "chats"
          ? document.getElementById("chat-list")
          : document.getElementById("sidebar-tab-panel");
        if (!target) return;
        target.classList.remove("tc-anim-glide");
        requestAnimationFrame(() => {
          target.classList.add("tc-anim-glide");
          setTimeout(() => target.classList.remove("tc-anim-glide"), 180);
        });
      }, true);

      if (!app || !sidebar || !workspace) return;

      // Native Telegram-style interactive left-edge swipe-back on mobile
      let tracking = false, locked = false, sx = 0, sy = 0, st = 0, lastDx = 0, rafId = 0;

      const hasBlockingOverlay = () => Boolean(
        document.querySelector(".tc-av-edit-overlay, .tc-crop-overlay, .tc-ch-overlay, .tc-cs-overlay, .modal:not(.hidden)")
      );

      const applyFrame = () => {
        rafId = 0;
        const vw = Math.max(window.innerWidth || 360, 1);
        const p = Math.min(1, Math.max(0, lastDx / vw));
        workspace.style.setProperty("transform", `translate3d(${lastDx}px, 0, 0)`, "important");
        sidebar.style.setProperty("transform", `translate3d(${(-18 * (1 - p)).toFixed(2)}%, 0, 0)`, "important");
        // opacity untouched during swipe for smooth GPU compositing
      };

      const clearInline = () => {
        if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
        app.classList.remove("tc-swiping");
        workspace.style.removeProperty("transform");
        sidebar.style.removeProperty("transform");
        sidebar.style.removeProperty("opacity");
      };

      document.addEventListener("touchstart", (e) => {
        if (window.innerWidth > 768 || !app.classList.contains("mobile-chat-open")) return;
        if (!e.touches || e.touches.length !== 1 || hasBlockingOverlay()) return;
        const t = e.touches[0];
        if (t.clientX > 36) return;
        tracking = true;
        locked = false;
        sx = t.clientX;
        sy = t.clientY;
        st = Date.now();
        lastDx = 0;
      }, { passive: true });

      document.addEventListener("touchmove", (e) => {
        if (!tracking || !e.touches || e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        if (!locked) {
          if (Math.abs(dy) > 16 && Math.abs(dy) > dx) { tracking = false; return; }
          if (dx > 12 && dx > Math.abs(dy) * 1.2) {
            locked = true;
            app.classList.add("tc-swiping");
          } else {
            return;
          }
        }
        lastDx = Math.max(0, dx);
        if (!rafId) rafId = requestAnimationFrame(applyFrame);
      }, { passive: true });

      const finishSwipe = () => {
        if (!tracking) return;
        const wasLocked = locked;
        const dx = lastDx;
        const dt = Math.max(1, Date.now() - st);
        tracking = false;
        locked = false;
        if (!wasLocked) return;

        const vw = Math.max(window.innerWidth || 360, 1);
        const shouldClose = dx > Math.min(125, vw * 0.28) || (dx > 45 && dx / dt > 0.42);
        clearInline();
        if (shouldClose) {
          const backBtn = document.getElementById("back-to-chats-btn");
          if (backBtn) backBtn.click();
          else app.classList.remove("mobile-chat-open");
        }
      };

      document.addEventListener("touchend", finishSwipe, { passive: true });
      document.addEventListener("touchcancel", finishSwipe, { passive: true });
    })();

    /* TC_AVATAR_FALLBACK_V128 */
    document.addEventListener("error", (e) => {
      const img = e.target;
      if (!img || img.tagName !== "IMG") return;
      const box = img.closest(".avatar, .tc-cs-mem-av, .tc-cm-av, .msg-group-avatar, .tc-cs-prev-av, #preview-chat-avatar");
      if (!box) return;
      const src = img.getAttribute("src") || "";
      if (src) box.dataset.failedSrc = src;
      img.remove();
      let init = box.dataset.initials || "";
      if (!init) {
        const row = box.closest(".chat-item, .tc-cs-mem-row, .tc-cm-item, .chat-header");
        const nameEl = row && row.querySelector(".chat-name, .tc-cs-mem-name, .tc-cm-name-v2, #preview-chat-name, .chat-title");
        const nm = nameEl ? nameEl.textContent.trim() : "";
        init = nm ? nm.split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() : "?";
      }
      if (!box.textContent.trim()) box.textContent = init;
    }, true);

    // Capture-phase guard so .msg-bubble touch/tap menus never swallow "Leave a comment"
    ["touchstart", "pointerdown", "touchend"].forEach((evt) => {
      document.addEventListener(evt, (e) => {
        if (e.target && e.target.closest && e.target.closest("[data-ch-comments]")) {
          e.stopPropagation();
        }
      }, true);
    });
    document.addEventListener("click", (e) => {
      const cmBtn = e.target && e.target.closest ? e.target.closest("[data-ch-comments]") : null;
      if (!cmBtn) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const cid = window.Store && Store.getState().activeChatId;
      const mid = cmBtn.getAttribute("data-ch-comments") || (cmBtn.closest("[data-msg-id]") && cmBtn.closest("[data-msg-id]").getAttribute("data-msg-id"));
      if (cid && mid) openCommentsModal(cid, mid);
    }, true);

    // Intercept "New Channel" buttons to launch 2-Step Telegram Channel Wizard
    document.addEventListener("click", (e) => {
      const btn = e.target.closest('[data-action="new-channel"], [data-live-fab="new-channel"]');
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      // Close drawer / FAB menu if open
      const drawer = document.getElementById("nav-drawer");
      if (drawer) drawer.classList.remove("open");
      const fabMenu = document.getElementById("fab-menu");
      if (fabMenu) fabMenu.classList.add("hidden");
      openCreateChannelWizard();
    }, true);

    // Observe message container for live channel post cards
    const msgCont = document.getElementById("messages-container");
    if (msgCont) {
      let raf = false;
      let _tcMoRafV144 = 0;
      const mo = new MutationObserver(() => {
        if (_tcMoRafV144) return;
        _tcMoRafV144 = requestAnimationFrame(() => {
          _tcMoRafV144 = 0;
        if (raf) return;
        raf = true;
        requestAnimationFrame(() => {
          raf = false;
          const c = getActiveChat();
          if (c && c.type === "channel") syncEnhancedUI(c);
        });
      });
      });
      mo.observe(msgCont, { childList: true, subtree: false });
    }

    // Auto-open invite preview if URL has ?join=CODE
    const params = new URLSearchParams(window.location.search);
    const joinCode = params.get("join");
    if (joinCode) {
      setTimeout(() => {
        if (localStorage.getItem(JWT_KEY)) {
          openInvitePreview(joinCode);
          try {
            params.delete("join");
            const cleanUrl = window.location.pathname + (params.toString() ? "?" + params.toString() : "");
            window.history.replaceState({}, "", cleanUrl);
          } catch (_) {}
        }
      }, 1200);
    }

    if (window.App && typeof window.App.renderAll === "function") {
      const _origRA = window.App.renderAll;
      window.App.renderAll = function () { _origRA.apply(this, arguments); syncEnhancedUI(getActiveChat()); };
    }
    window.TCChannelSystem = {
      openCreateChannelWizard,
      openManageHub,
      openInvitePreview,
      syncEnhancedUI
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();

/* === TC_TG_NATIVE_CHANNEL_V134 === */
(function () {
  if (window._tcTgNativeChannelV134) return;
  window._tcTgNativeChannelV134 = true;

  const I = {
    back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    camPlus: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    emoji: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    edit: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    dots: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    live: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><line x1="8" y1="8" x2="8" y2="16"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="16" y1="9" x2="16" y2="15"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    bellOff: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>',
    discuss: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    story: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    qr: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3h-1M14 20h6"/></svg>',
    users: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    userPlus: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polygon points="12 8 13.3 10.6 16.2 11 14.1 13 14.6 15.9 12 14.5 9.4 15.9 9.9 13 7.8 11 10.7 10.6 12 8"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    timer: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" stroke-dasharray="3 2.5"/><polyline points="12 7 12 12 15.5 14"/></svg>',
    stats: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
    leave: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    mega: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a2 2 0 0 0 2 2h2l5 4V5L7 9H5a2 2 0 0 0-2 2z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
    wave: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8a6 6 0 0 0 12 0v-2a2 2 0 0 0-4 0"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function toast(m) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(m);
  }
  async function api(path, opts = {}) {
    if (typeof window._tcChApi === "function") {
      return window._tcChApi(path, opts);
    }
    const keys = ["teleclone_token", "tc_token", "tc_auth_token", "auth_token", "token", "access_token"];
    let token = "";
    for (const k of keys) {
      token = localStorage.getItem(k) || sessionStorage.getItem(k) || "";
      if (token) break;
    }
    const headers = Object.assign({}, opts.headers || {});
    if (token) headers.Authorization = "Bearer " + token;
    let body = opts.body;
    if (body && !(body instanceof FormData) && typeof body === "object") {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(body);
    }
    const res = await fetch(path, { method: opts.method || "GET", headers, body, credentials: "include" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || data.message || `Request failed (${res.status})`);
    return data;
  }
  function getChat(chatId) {
    if (!window.Store) return null;
    const st = Store.getState();
    const id = chatId || st.activeChatId;
    return (st.chats || []).find((c) => String(c.id) === String(id)) || null;
  }
  function syncStoreChat(updated) {
    if (!updated || !window.Store) return;
    const st = Store.getState();
    if (!Array.isArray(st.chats)) st.chats = [];
    const idx = st.chats.findIndex((c) => String(c.id) === String(updated.id));
    if (idx >= 0) st.chats[idx] = Object.assign({}, st.chats[idx], updated);
    else st.chats.unshift(Object.assign({ messages: [] }, updated));
    if (window.App && typeof window.App.renderAll === "function") window.App.renderAll();
  }
  function getShareLink(ch) {
    const origin = window.location.origin.replace(/^https?:\/\//, "");
    if (ch && ch.isPublic !== false && ch.username) {
      return `${origin}/@${String(ch.username).replace(/^@/, "")}`;
    }
    if (ch && ch.inviteCode) return `${origin}/?join=${ch.inviteCode}`;
    return `${origin}/`;
  }
  function getFullShareUrl(ch) {
    const origin = window.location.origin;
    if (ch && ch.isPublic !== false && ch.username) return `${origin}/@${String(ch.username).replace(/^@/, "")}`;
    if (ch && ch.inviteCode) return `${origin}/?join=${ch.inviteCode}`;
    return origin;
  }
  function copyText(txt, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(msg || "Link copied")).catch(() => toast(msg || "Link copied"));
    } else {
      toast(msg || "Link copied");
    }
  }
  function fmtNum(n) {
    const x = Number(n || 0);
    if (x >= 1000000) return (x / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (x >= 1000) return (x / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return x.toLocaleString();
  }
  function fmtJoined(ts) {
    if (!ts) return "subscriber";
    try {
      const d = new Date(ts);
      const mon = d.toLocaleString(undefined, { month: "short" });
      const day = d.getDate();
      const tm = d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
      return `joined ${mon} ${day} at ${tm}`;
    } catch (_) { return "subscriber"; }
  }
  function fmtAdShort(sec) {
    sec = Number(sec || 0);
    if (sec <= 0) return "Off";
    if (sec === 86400) return "1 day";
    if (sec === 604800) return "1 week";
    if (sec === 2592000) return "1 month";
    if (sec < 3600) return `${Math.max(1, Math.round(sec / 60))}m`;
    if (sec < 86400) return `${Math.max(1, Math.round(sec / 3600))}h`;
    return `${Math.max(1, Math.round(sec / 86400))}d`;
  }
  async function uploadAvatarFile(file) {
    let f = file;
    if (window.TCPhotoCropper && typeof window.TCPhotoCropper.openAvatarEditor === "function") {
      try {
        const edited = await window.TCPhotoCropper.openAvatarEditor(file, { title: "Crop & Cover Photo" });
        if (!edited) return ""; // User cancelled cropper
        if (edited instanceof Blob) {
          f = edited;
        } else if (edited.file instanceof Blob) {
          f = edited.file;
        } else if (edited.blob instanceof Blob) {
          f = edited.blob;
        } else if (typeof edited === "string" && edited.startsWith("data:")) {
          f = await (await fetch(edited)).blob();
        } else if (typeof edited.dataUrl === "string" && edited.dataUrl.startsWith("data:")) {
          f = await (await fetch(edited.dataUrl)).blob();
        }
      } catch (cropErr) {
        console.warn("[channel] cropper fallback to original file:", cropErr);
      }
    }
    toast("Uploading photo...");
    const ext = (f.type && f.type.includes("png")) ? ".png" : ((f.type && f.type.includes("webp")) ? ".webp" : ".jpg");
    const fname = (f instanceof File && f.name) ? f.name : ("channel_dp_" + Date.now() + ext);
    const fd = new FormData();
    fd.append("file", f, fname);
    const up = await api("/api/upload", { method: "POST", body: fd });
    return up.url || (up.attachment && up.attachment.src) || "";
  }

  // Screen stack manager so Back works natively across Profile -> Edit -> Subscribers
  const stack = [];
  function pushScreen(id, html) {
    const old = document.getElementById(id);
    if (old) old.remove();
    const el = document.createElement("div");
    el.id = id;
    el.className = "tc-tgch-screen";
    el.style.zIndex = String(100020 + stack.length * 4);
    el.innerHTML = html;
    document.body.appendChild(el);
    stack.push(el);
    requestAnimationFrame(() => el.classList.add("is-open"));
    return el;
  }
  function popScreen(el) {
    if (!el) return;
    el.classList.remove("is-open");
    const i = stack.indexOf(el);
    if (i >= 0) stack.splice(i, 1);
    setTimeout(() => { if (el.parentNode) el.remove(); }, 240);
  }
  function closeAllScreens() {
    while (stack.length) {
      const el = stack.pop();
      if (el && el.parentNode) el.remove();
    }
  }

  // ==================== 1. NATIVE 2-STEP NEW CHANNEL WIZARD ====================
  function openNewChannelWizard() {
    const state = { step: 1, title: "", description: "", avatarUrl: "", isPublic: true, username: "" };
    const scr = pushScreen("tc-tgch-wizard-scr", "");

    function render() {
      if (state.step === 1) {
        scr.innerHTML = `
          <div class="tc-tgch-bar">
            <button type="button" class="tc-tgch-bar-btn" id="tcWBack">${I.back}</button>
            <div class="tc-tgch-bar-title">New Channel</div>
            <button type="button" class="tc-tgch-bar-btn" id="tcWNext">${I.check}</button>
          </div>
          <div class="tc-tgch-scroll tc-tgch-wiz-body">
            <div class="tc-tgch-wiz-top">
              <button type="button" class="tc-tgch-cam-btn" id="tcWCam" title="Set Channel Photo">
                ${state.avatarUrl ? `<img src="${esc(state.avatarUrl)}" alt="" />` : I.camPlus}
              </button>
              <input type="file" id="tcWFile" accept="image/*" style="display:none;" />
              <div class="tc-tgch-line-wrap">
                <input type="text" id="tcWTitle" class="tc-tgch-line-inp" placeholder="Channel name" maxlength="80" value="${esc(state.title)}" autocomplete="off" />
                <button type="button" class="tc-tgch-emoji-btn" id="tcWEmoji" title="Add emoji">${I.emoji}</button>
              </div>
            </div>
            <div class="tc-tgch-desc-wrap">
              <input type="text" id="tcWDesc" class="tc-tgch-line-inp sub" placeholder="Description" maxlength="250" value="${esc(state.description)}" autocomplete="off" />
              <div class="tc-tgch-helper">You can provide an optional description for your channel.</div>
            </div>
          </div>
        `;
        const titleInp = scr.querySelector("#tcWTitle");
        const descInp = scr.querySelector("#tcWDesc");
        setTimeout(() => titleInp && titleInp.focus(), 60);
        scr.querySelector("#tcWBack").onclick = () => popScreen(scr);
        scr.querySelector("#tcWCam").onclick = () => scr.querySelector("#tcWFile").click();
        scr.querySelector("#tcWEmoji").onclick = () => {
          let bar = scr.querySelector("#tcWEmojiBar");
          if (bar) { bar.remove(); return; }
          const picks = ["??","??","??","?","??","??","??","?","??","??","??","??","??","??","?","??","??","??","??","??","??","???","??","??"];
          bar = document.createElement("div");
          bar.id = "tcWEmojiBar";
          bar.className = "tc-tgch-emoji-bar";
          bar.innerHTML = picks.map((em) => `<button type="button" class="tc-tgch-eb-btn" data-eb="${em}">${em}</button>`).join("");
          scr.querySelector(".tc-tgch-wiz-top").insertAdjacentElement("afterend", bar);
          bar.querySelectorAll("[data-eb]").forEach((b) => {
            b.onclick = () => {
              titleInp.value = (titleInp.value + b.dataset.eb).slice(0, 80);
              state.title = titleInp.value;
              titleInp.focus();
            };
          });
        };
        scr.querySelector("#tcWFile").onchange = async (e) => {
          const inp = e.target;
          const f = inp.files && inp.files[0];
          inp.value = "";
          if (!f) return;
          try {
            const url = await uploadAvatarFile(f);
            if (url) { state.avatarUrl = url; render(); toast("Channel photo ready!"); }
          } catch (err) { toast(err.message || "Upload failed"); }
        };
        const goNext = () => {
          state.title = (titleInp.value || "").trim();
          state.description = (descInp.value || "").trim();
          if (!state.title) { toast("Enter a channel name"); titleInp.focus(); return; }
          state.step = 2;
          render();
        };
        scr.querySelector("#tcWNext").onclick = goNext;
        titleInp.onkeydown = (e) => { if (e.key === "Enter") goNext(); };
      } else {
        const hostPrefix = window.location.host.replace(/^www\./, "") + "/@";
        scr.innerHTML = `
          <div class="tc-tgch-bar">
            <button type="button" class="tc-tgch-bar-btn" id="tcWBack2">${I.back}</button>
            <div class="tc-tgch-bar-title">Channel Settings</div>
            <button type="button" class="tc-tgch-bar-btn" id="tcWCreate">${I.check}</button>
          </div>
          <div class="tc-tgch-scroll">
            <div class="tc-tgch-block">
              <div class="tc-tgch-sec-lbl">Channel type</div>
              <label class="tc-tgch-radio-row" data-pub="1">
                <span class="tc-tgch-radio ${state.isPublic ? "on" : ""}"></span>
                <div class="tc-tgch-radio-txt">
                  <div class="tc-tgch-radio-title">Public Channel</div>
                  <div class="tc-tgch-radio-sub">Public channels can be found in search, anyone can join them.</div>
                </div>
              </label>
              <label class="tc-tgch-radio-row" data-pub="0">
                <span class="tc-tgch-radio ${!state.isPublic ? "on" : ""}"></span>
                <div class="tc-tgch-radio-txt">
                  <div class="tc-tgch-radio-title">Private Channel</div>
                  <div class="tc-tgch-radio-sub">Private channels can only be joined via invite link.</div>
                </div>
              </label>
            </div>
            <div class="tc-tgch-gap"></div>
            ${state.isPublic ? `
              <div class="tc-tgch-block">
                <div class="tc-tgch-sec-lbl">Public link</div>
                <div class="tc-tgch-link-input-row">
                  <span class="tc-tgch-link-prefix">${esc(hostPrefix)}</span>
                  <input type="text" id="tcWUser" class="tc-tgch-link-inp" placeholder="link" maxlength="32" value="${esc(state.username)}" autocomplete="off" />
                </div>
                <div id="tcWUserErr" class="tc-tgch-err"></div>
              </div>
              <div class="tc-tgch-helper pad">
                If you set a public link, other people will be able to find and join your channel.<br/><br/>
                You can use a?z, 0?9 and underscores.<br/>Minimum length is 5 characters.
              </div>
            ` : `
              <div class="tc-tgch-block">
                <div class="tc-tgch-sec-lbl">Invite Link</div>
                <div class="tc-tgch-priv-box">Private invite link will be generated automatically after creating the channel.</div>
              </div>
              <div class="tc-tgch-helper pad">People can join your private channel by following this invite link. You can revoke it anytime.</div>
            `}
          </div>
        `;
        scr.querySelector("#tcWBack2").onclick = () => { state.step = 1; render(); };
        scr.querySelectorAll(".tc-tgch-radio-row").forEach((r) => {
          r.onclick = () => { state.isPublic = r.dataset.pub === "1"; render(); };
        });
        const uInp = scr.querySelector("#tcWUser");
        const uErr = scr.querySelector("#tcWUserErr");
        if (uInp) {
          uInp.oninput = () => {
            state.username = uInp.value.replace(/[^a-zA-Z0-9_]/g, "");
            if (uInp.value !== state.username) uInp.value = state.username;
            if (state.username && state.username.length < 5) {
              uErr.textContent = "A username must have at least 5 characters.";
            } else {
              uErr.textContent = "";
            }
          };
        }
        const createBtn = scr.querySelector("#tcWCreate");
        createBtn.onclick = async () => {
          if (state.isPublic && state.username && state.username.length < 5) {
            toast("Public link must be at least 5 characters");
            return;
          }
          createBtn.disabled = true;
          try {
            const res = await api("/api/chats/channel", {
              method: "POST",
              body: {
                name: state.title,
                username: state.isPublic ? (state.username || "") : "",
                description: state.description,
                avatarUrl: state.avatarUrl,
                isPublic: state.isPublic,
                commentsEnabled: true,
                signMessages: false,
                protectContent: false,
                reactionsEnabled: true
              }
            });
            popScreen(scr);
            const created = res && res.chat;
            if (created) syncStoreChat(created);
            if (window.LiveBridge && typeof window.LiveBridge.syncAll === "function") {
              window.LiveBridge.syncAll().catch(() => {});
            }
            if (created && created.id && window.App && typeof window.App.openChat === "function") {
              window.App.openChat(String(created.id));
            }
            toast("Channel created!");
          } catch (err) {
            createBtn.disabled = false;
            const errBox = scr.querySelector("#tcWUserErr");
            if (errBox) errBox.textContent = err.message || "Could not create channel";
            toast(err.message || "Could not create channel");
          }
        };
      }
    }
    render();
  }

  // ==================== 2. 3-DOTS POPUP MENU + AUTO-DELETE SUBMENU ====================
  function openChannelPopupMenu(chatId, anchorEl, onUpdated) {
    const old = document.getElementById("tc-tgch-pop-backdrop");
    if (old) old.remove();

    const chat = getChat(chatId);
    if (!chat) return;
    const isAdmin = chat.role === "owner" || chat.role === "admin";
    const isOwner = chat.role === "owner";

    const bd = document.createElement("div");
    bd.id = "tc-tgch-pop-backdrop";
    bd.className = "tc-tgch-pop-backdrop";
    const pop = document.createElement("div");
    pop.className = "tc-tgch-pop-card";
    bd.appendChild(pop);
    document.body.appendChild(bd);

    const close = () => bd.remove();
    bd.onclick = (e) => { if (e.target === bd) close(); };

    let currentAdSec = Number(chat.autoDeleteSeconds || 0);
    api(`/api/chats/${chat.id}/channel-details`).then((d) => {
      if (d && d.channel) {
        currentAdSec = Number(d.channel.autoDeleteSeconds || 0);
        const badge = pop.querySelector("#tcPopAdSub");
        if (badge) badge.textContent = currentAdSec > 0 ? fmtAdShort(currentAdSec) : "";
      }
    }).catch(() => {});

    function renderMain() {
      pop.innerHTML = `
        ${isAdmin ? `
          <button type="button" class="tc-tgch-pop-item" id="tcPopAd">
            <span class="tc-tgch-pop-ic">${I.timer}</span>
            <span class="tc-tgch-pop-lbl">Auto-Delete</span>
            <span class="tc-tgch-pop-meta" id="tcPopAdSub">${currentAdSec > 0 ? esc(fmtAdShort(currentAdSec)) : ""}</span>
            <span class="tc-tgch-pop-chev">${I.chev}</span>
          </button>
          <button type="button" class="tc-tgch-pop-item" id="tcPopStats">
            <span class="tc-tgch-pop-ic">${I.stats}</span>
            <span class="tc-tgch-pop-lbl">Statistics</span>
          </button>
        ` : ""}
        <button type="button" class="tc-tgch-pop-item" id="tcPopShare">
          <span class="tc-tgch-pop-ic">${I.share}</span>
          <span class="tc-tgch-pop-lbl">Share</span>
        </button>
        <button type="button" class="tc-tgch-pop-item" id="tcPopInfo">
          <span class="tc-tgch-pop-ic">${I.discuss}</span>
          <span class="tc-tgch-pop-lbl">Channel Info</span>
        </button>
        <div class="tc-tgch-pop-div"></div>
        ${!isOwner ? `
          <button type="button" class="tc-tgch-pop-item" id="tcPopLeave">
            <span class="tc-tgch-pop-ic">${I.leave}</span>
            <span class="tc-tgch-pop-lbl">Leave Channel</span>
          </button>
        ` : ""}
        ${isOwner ? `
          <button type="button" class="tc-tgch-pop-item danger" id="tcPopDel">
            <span class="tc-tgch-pop-ic">${I.trash}</span>
            <span class="tc-tgch-pop-lbl">Delete Channel</span>
          </button>
        ` : ""}
      `;
      const adBtn = pop.querySelector("#tcPopAd");
      if (adBtn) adBtn.onclick = () => renderAutoDelete();
      const stBtn = pop.querySelector("#tcPopStats");
      if (stBtn) stBtn.onclick = () => { close(); openChannelStats(chat.id); };
      pop.querySelector("#tcPopShare").onclick = () => {
        copyText(getFullShareUrl(chat), "Channel link copied!");
        close();
      };
      pop.querySelector("#tcPopInfo").onclick = () => { close(); openChannelProfile(chat.id); };
      const lvBtn = pop.querySelector("#tcPopLeave");
      if (lvBtn) lvBtn.onclick = async () => {
        if (!confirm(`Leave "${chat.name}"?`)) return;
        close();
        try {
          await api(`/api/chats/${chat.id}/leave`, { method: "POST" });
          closeAllScreens();
          if (window.LiveBridge) await window.LiveBridge.syncAll();
          toast("Left channel");
        } catch (err) { toast(err.message || "Failed"); }
      };
      const delBtn = pop.querySelector("#tcPopDel");
      if (delBtn) delBtn.onclick = async () => {
        if (!confirm(`Delete "${chat.name}" permanently for all subscribers?`)) return;
        close();
        try {
          await api(`/api/chats/${chat.id}`, { method: "DELETE" });
          closeAllScreens();
          if (window.LiveBridge) await window.LiveBridge.syncAll();
          toast("Channel deleted");
        } catch (err) { toast(err.message || "Failed"); }
      };
    }

    function renderAutoDelete() {
      const opts = [
        { sec: 0, badge: "OFF", label: "Off" },
        { sec: 86400, badge: "1D", label: "1 day" },
        { sec: 604800, badge: "1W", label: "1 week" },
        { sec: 2592000, badge: "1M", label: "1 month" }
      ];
      pop.innerHTML = `
        <button type="button" class="tc-tgch-pop-item" id="tcAdBack">
          <span class="tc-tgch-pop-ic">${I.back}</span>
          <span class="tc-tgch-pop-lbl">Back</span>
        </button>
        ${opts.map((o) => `
          <button type="button" class="tc-tgch-pop-item ${currentAdSec === o.sec ? "active" : ""}" data-ad-sec="${o.sec}">
            <span class="tc-tgch-ad-badge">${o.badge}</span>
            <span class="tc-tgch-pop-lbl">${o.label}</span>
            ${currentAdSec === o.sec ? `<span class="tc-tgch-pop-chk">${I.check}</span>` : ""}
          </button>
        `).join("")}
        <button type="button" class="tc-tgch-pop-item" id="tcAdCustom">
          <span class="tc-tgch-pop-ic">${I.sliders}</span>
          <span class="tc-tgch-pop-lbl">Custom</span>
        </button>
        <div class="tc-tgch-pop-note">Automatically delete new messages sent in this chat after a certain period of time.</div>
      `;
      pop.querySelector("#tcAdBack").onclick = () => renderMain();
      const applySec = async (sec) => {
        close();
        try {
          const res = await api(`/api/chats/${chat.id}/auto-delete`, { method: "POST", body: { seconds: sec } });
          chat.autoDeleteSeconds = res.autoDeleteSeconds;
          if (onUpdated) onUpdated(res.autoDeleteSeconds);
          toast(sec > 0 ? `Auto-delete set to ${res.label}` : "Auto-delete turned off");
        } catch (err) { toast(err.message || "Failed to set Auto-Delete"); }
      };
      pop.querySelectorAll("[data-ad-sec]").forEach((b) => {
        b.onclick = () => applySec(Number(b.dataset.adSec));
      });
      pop.querySelector("#tcAdCustom").onclick = () => {
        const hrs = prompt("Auto-delete after how many hours? (Enter 0 to turn off)", "48");
        if (hrs === null) return;
        const n = Math.max(0, Math.round(Number(hrs) * 3600));
        if (!Number.isFinite(n)) return;
        applySec(n);
      };
    }

    renderMain();
  }

  // ==================== 3. CHANNEL PROFILE / INFO SCREEN ====================
  async function openChannelProfile(chatId) {
    const baseChat = getChat(chatId);
    if (!baseChat) return;

    const cache = window._tcChCache;
    const scr = pushScreen("tc-tgch-profile-scr", "");
    let lastSig = "";

    function renderData(data) {
      if (!data || !data.channel || !scr.isConnected) return;
      const sig = JSON.stringify([data.channel, (data.sharedMedia || []).length, data._isFallback ? 1 : 0]);
      if (sig === lastSig) return;
      lastSig = sig;

      const prevScrollEl = scr.querySelector(".tc-tgch-prof-scroll");
      const prevTop = prevScrollEl ? prevScrollEl.scrollTop : 0;

      const ch = data.channel;
      const media = data.sharedMedia || [];
      const isAdmin = ch.role === "owner" || ch.role === "admin";
      const linkText = getShareLink(ch);

      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcPBack">${I.back}</button>
          <div class="tc-tgch-pill-group">
            ${isAdmin ? `<button type="button" class="tc-tgch-pill-btn" id="tcPEdit" title="Edit Channel">${I.edit}</button>` : ""}
            <button type="button" class="tc-tgch-pill-btn" id="tcPMore" title="More">${I.dots}</button>
          </div>
        </div>

        <div class="tc-tgch-scroll tc-tgch-prof-scroll">
          <div class="tc-tgch-prof-hero">
            <div class="tc-tgch-prof-av" style="background:${esc(ch.avatarColor)}">
              ${ch.avatarUrl ? `<img src="${esc(ch.avatarUrl)}" alt="" referrerpolicy="no-referrer" />` : esc(ch.initials)}
            </div>
            <div class="tc-tgch-prof-name">${esc(ch.title)}</div>
            <div class="tc-tgch-prof-sub">${ch.isPublic ? "public channel" : "private channel"}</div>
            ${ch.description ? `<div class="tc-tgch-prof-desc">${esc(ch.description)}</div>` : ""}
          </div>

          <div class="tc-tgch-act-grid">
            <button type="button" class="tc-tgch-act-card" id="tcActMute">
              ${ch.muted ? I.bellOff : I.bell}<span>${ch.muted ? "Unmute" : "Mute"}</span>
            </button>
            <button type="button" class="tc-tgch-act-card" id="tcActDiscuss">
              ${I.discuss}<span>Discuss</span>
            </button>
            <button type="button" class="tc-tgch-act-card" id="tcActShare">
              ${I.share}<span>Share</span>
            </button>
            <button type="button" class="tc-tgch-act-card" id="tcActBoost">
              ${isAdmin ? I.stats : I.story}<span>${isAdmin ? "Statistics" : "Boost"}</span>
            </button>
          </div>

          <div class="tc-tgch-card tc-tgch-link-card" id="tcPLinkCard">
            <div class="tc-tgch-link-meta">
              <div class="tc-tgch-link-val">${esc(linkText)}</div>
              <div class="tc-tgch-link-sub">Invite Link</div>
            </div>
            <button type="button" class="tc-tgch-qr-btn" id="tcPQr" title="Show QR">${I.qr}</button>
          </div>

          <div class="tc-tgch-card tc-tgch-list-card">
            <button type="button" class="tc-tgch-row" id="tcRowSubs">
              <span class="tc-tgch-row-ic">${I.users}</span>
              <span class="tc-tgch-row-lbl">Subscribers</span>
              <span class="tc-tgch-row-val">${Number(ch.subscriberCount || 0).toLocaleString()}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcRowAdmins">
              <span class="tc-tgch-row-ic">${I.shield}</span>
              <span class="tc-tgch-row-lbl">Administrators</span>
              <span class="tc-tgch-row-val">${Number(ch.adminCount || 0).toLocaleString()}</span>
            </button>
            ${isAdmin ? `
              <button type="button" class="tc-tgch-row" id="tcRowSettings">
                <span class="tc-tgch-row-ic">${I.sliders}</span>
                <span class="tc-tgch-row-lbl">Channel Settings</span>
              </button>
            ` : ""}
          </div>

          <div class="tc-tgch-media-sec">
            <div class="tc-tgch-media-pill-wrap">
              <span class="tc-tgch-media-pill">Shared Media</span>
            </div>
            ${media.length ? `
              <div class="tc-tgch-media-grid">
                ${media.map((m) => `
                  <div class="tc-tgch-media-tile" data-media-src="${esc(m.src)}" data-media-type="${esc(m.type)}">
                    ${m.type === "video"
                      ? `<video src="${esc(m.src)}" muted playsinline preload="none"></video><span class="tc-tgch-vid-tag">VIDEO</span>`
                      : `<img src="${esc(m.src)}" loading="lazy" alt="" />`}
                  </div>
                `).join("")}
              </div>
            ` : `<div class="tc-tgch-media-empty">No shared media yet</div>`}
          </div>
        </div>
      `;

      const nextScrollEl = scr.querySelector(".tc-tgch-prof-scroll");
      if (nextScrollEl && prevTop) nextScrollEl.scrollTop = prevTop;

      scr.querySelector("#tcPBack").onclick = () => popScreen(scr);
      const editBtn = scr.querySelector("#tcPEdit");
      if (editBtn) editBtn.onclick = () => openEditChannelScreen(ch.id, refreshSilent);
      scr.querySelector("#tcPMore").onclick = (e) => openChannelPopupMenu(ch.id, e.currentTarget, refreshSilent);

      scr.querySelector("#tcActMute").onclick = () => {
        if (window.Store && typeof Store.toggleMute === "function") {
          Store.toggleMute(ch.id);
          if (cache) cache.patchChannel(ch.id, { muted: !ch.muted });
          renderData(cache ? cache.getDetailsSync(ch.id) : data);
          setTimeout(refreshSilent, 250);
        }
      };
      scr.querySelector("#tcActDiscuss").onclick = async () => {
        if (ch.discussionChatId && Number(ch.discussionChatId) > 0) {
          popScreen(scr);
          if (window.App && typeof window.App.openChat === "function") {
            const exists = getChat(ch.discussionChatId);
            if (!exists && window.LiveBridge && typeof window.LiveBridge.syncAll === "function") {
              await window.LiveBridge.syncAll().catch(() => {});
            }
            window.App.openChat(String(ch.discussionChatId));
          }
          return;
        }
        if (isAdmin && window.TCChannelSystem.openDiscussionScreen) {
          window.TCChannelSystem.openDiscussionScreen(ch.id, () => refreshSilent());
          return;
        }
        popScreen(scr);
        const lastBar = Array.from(document.querySelectorAll("#messages-container .ch-comments-bar")).pop();
        if (lastBar) lastBar.click();
        else toast(ch.commentsEnabled ? "Tap 'Leave a comment' on any post" : "Comments are turned off");
      };
      scr.querySelector("#tcActShare").onclick = () => {
        const url = getFullShareUrl(ch);
        api(`/api/chats/${ch.id}/share-hit`, { method: "POST" }).catch(() => {});
        if (navigator.share) {
          navigator.share({ title: ch.title, url }).catch(() => copyText(url, "Channel link copied!"));
        } else {
          copyText(url, "Channel link copied!");
        }
      };
      scr.querySelector("#tcActBoost").onclick = async () => {
        if (isAdmin) {
          openChannelStats(ch.id);
          return;
        }
        try {
          const r = await api(`/api/chats/${ch.id}/boost`, { method: "POST" });
          toast(r.boosted ? `? Channel boosted! (${r.boostCount} boosts)` : "Boost removed");
          if (cache) cache.refreshAnalytics(ch.id, true).catch(() => {});
        } catch (err) {
          toast(err.message || "Could not boost channel");
        }
      };
      scr.querySelector("#tcPLinkCard").onclick = (e) => {
        if (e.target.closest("#tcPQr")) return;
        copyText(getFullShareUrl(ch), "Invite link copied!");
      };
      scr.querySelector("#tcPQr").onclick = () => {
        const url = getFullShareUrl(ch);
        const qrScr = pushScreen("tc-tgch-qr-scr", `
          <div class="tc-tgch-float-bar">
            <button type="button" class="tc-tgch-pill-btn" id="tcQrBack">${I.back}</button>
            <div class="tc-tgch-bar-title center">Channel QR Code</div>
            <div style="width:42px;"></div>
          </div>
          <div class="tc-tgch-qr-center">
            <div class="tc-tgch-qr-card">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(url)}" alt="QR" />
              <div class="tc-tgch-qr-name">${esc(ch.title)}</div>
              <div class="tc-tgch-qr-url">${esc(linkText)}</div>
              <button type="button" class="tc-tgch-green-btn" id="tcQrCopy">Copy Invite Link</button>
            </div>
          </div>
        `);
        qrScr.querySelector("#tcQrBack").onclick = () => popScreen(qrScr);
        qrScr.querySelector("#tcQrCopy").onclick = () => copyText(url, "Link copied!");
      };

      scr.querySelector("#tcRowSubs").onclick = () => openSubscribersScreen(ch.id, "all", refreshSilent);
      scr.querySelector("#tcRowAdmins").onclick = () => openSubscribersScreen(ch.id, "admins", refreshSilent);
      const setRow = scr.querySelector("#tcRowSettings");
      if (setRow) setRow.onclick = () => openEditChannelScreen(ch.id, refreshSilent);

      scr.querySelectorAll(".tc-tgch-media-tile").forEach((tile) => {
        tile.onclick = () => window.open(tile.dataset.mediaSrc, "_blank");
      });
    }

    async function refreshSilent() {
      try {
        const fresh = cache
          ? await cache.refreshDetails(baseChat.id, true)
          : await api(`/api/chats/${baseChat.id}/channel-details`);
        renderData(fresh);
      } catch (_) {}
    }

    // 1) Render immediately in 0ms from cache or local Store
    renderData(cache ? cache.getDetailsSync(baseChat.id) : null);
    // 2) Silently refresh details & warm sub-screens (Discussion + Stats) in background
    refreshSilent();
    if (cache) setTimeout(() => cache.prefetchSubscreens(baseChat.id), 120);
  }

  // ==================== 4. EDIT CHANNEL SCREEN ====================
  async function openEditChannelScreen(chatId, onSaved) {
    const cache = window._tcChCache;
    const scr = pushScreen("tc-tgch-edit-scr", "");
    let data = cache ? cache.getDetailsSync(chatId) : null;
    if (!data || !data.channel) {
      try { data = await api(`/api/chats/${chatId}/channel-details`); }
      catch (err) { toast(err.message || "Could not load channel settings"); popScreen(scr); return; }
    }

    let ch = data.channel;
    let dirty = false;
    const draft = {
      title: ch.title,
      description: ch.description,
      avatarUrl: ch.avatarUrl,
      isPublic: ch.isPublic,
      username: ch.username,
      commentsEnabled: ch.commentsEnabled,
      signMessages: ch.signMessages,
      protectContent: ch.protectContent,
      reactionsEnabled: ch.reactionsEnabled,
      welcomeMessage: ch.welcomeMessage || "",
      autoDeleteSeconds: ch.autoDeleteSeconds || 0
    };

    function render() {
      if (!scr.isConnected) return;
      const isOwner = ch.role === "owner";
      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcEBack">${I.back}</button>
          <div class="tc-tgch-bar-title center">Edit</div>
          <button type="button" class="tc-tgch-pill-btn text" id="tcESave">Save</button>
        </div>

        <div class="tc-tgch-scroll tc-tgch-edit-scroll">
          <div class="tc-tgch-card tc-tgch-edit-card">
            <div class="tc-tgch-edit-head">
              <div class="tc-tgch-edit-av" style="background:${esc(ch.avatarColor)}">
                ${draft.avatarUrl ? `<img src="${esc(draft.avatarUrl)}" alt="" />` : esc(ch.initials)}
              </div>
              <div class="tc-tgch-line-wrap">
                <input type="text" id="tcETitle" class="tc-tgch-line-inp" value="${esc(draft.title)}" maxlength="80" placeholder="Channel name" />
              </div>
            </div>
            <button type="button" class="tc-tgch-row accent" id="tcESetPhoto">
              <span class="tc-tgch-row-ic">${I.camPlus}</span>
              <span class="tc-tgch-row-lbl">Set Photo</span>
            </button>
            <input type="file" id="tcEFile" accept="image/*" style="display:none;" />
            <div class="tc-tgch-edit-desc">
              <input type="text" id="tcEDesc" class="tc-tgch-plain-inp" value="${esc(draft.description)}" maxlength="250" placeholder="Description (optional)" />
            </div>
          </div>

          <div class="tc-tgch-card tc-tgch-list-card">
            <button type="button" class="tc-tgch-row" id="tcEType">
              <span class="tc-tgch-row-ic">${I.mega}</span>
              <span class="tc-tgch-row-lbl">Channel Type</span>
              <span class="tc-tgch-row-val">${draft.isPublic ? "Public" : "Private"}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEDiscuss">
              <span class="tc-tgch-row-ic">${I.discuss}</span>
              <span class="tc-tgch-row-lbl">Discussion & Comments</span>
              <span class="tc-tgch-row-val">${draft.commentsEnabled ? "On" : "Off"}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEAd">
              <span class="tc-tgch-row-ic">${I.timer}</span>
              <span class="tc-tgch-row-lbl">Auto-Delete Messages</span>
              <span class="tc-tgch-row-val">${esc(fmtAdShort(draft.autoDeleteSeconds))}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEProtect">
              <span class="tc-tgch-row-ic">${I.lock}</span>
              <span class="tc-tgch-row-lbl">Protect Content</span>
              <span class="tc-tgch-row-val">${draft.protectContent ? "On" : "Off"}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcESign">
              <span class="tc-tgch-row-ic">${I.edit}</span>
              <span class="tc-tgch-row-lbl">Sign Messages</span>
              <span class="tc-tgch-row-val">${draft.signMessages ? "On" : "Off"}</span>
            </button>
          </div>

          <div class="tc-tgch-card tc-tgch-list-card">
            <button type="button" class="tc-tgch-row" id="tcEReact">
              <span class="tc-tgch-row-ic">${I.heart}</span>
              <span class="tc-tgch-row-lbl">Reactions</span>
              <span class="tc-tgch-row-val">${draft.reactionsEnabled ? "All" : "Off"}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEWelcome">
              <span class="tc-tgch-row-ic">${I.wave}</span>
              <span class="tc-tgch-row-lbl">Welcome Message</span>
              <span class="tc-tgch-row-val">${draft.welcomeMessage ? "On" : "Off"}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEAdmins">
              <span class="tc-tgch-row-ic">${I.shield}</span>
              <span class="tc-tgch-row-lbl">Administrators</span>
              <span class="tc-tgch-row-val">${ch.adminCount}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcESubs">
              <span class="tc-tgch-row-ic">${I.users}</span>
              <span class="tc-tgch-row-lbl">Subscribers</span>
              <span class="tc-tgch-row-val">${ch.subscriberCount}</span>
            </button>
            <button type="button" class="tc-tgch-row" id="tcEStats">
              <span class="tc-tgch-row-ic">${I.stats}</span>
              <span class="tc-tgch-row-lbl">Statistics</span>
            </button>
          </div>

          ${isOwner ? `
            <div class="tc-tgch-card tc-tgch-list-card">
              <button type="button" class="tc-tgch-row danger" id="tcEDel">
                <span class="tc-tgch-row-lbl">Delete Channel</span>
              </button>
            </div>
          ` : ""}
        </div>
      `;

      const titleInp = scr.querySelector("#tcETitle");
      const descInp = scr.querySelector("#tcEDesc");
      titleInp.oninput = () => { dirty = true; draft.title = titleInp.value; };
      descInp.oninput = () => { dirty = true; draft.description = descInp.value; };

      scr.querySelector("#tcEBack").onclick = () => popScreen(scr);
      const openFilePick = () => scr.querySelector("#tcEFile").click();
      scr.querySelector("#tcESetPhoto").onclick = openFilePick;
      const avBtn = scr.querySelector(".tc-tgch-edit-av");
      if (avBtn) avBtn.onclick = openFilePick;
      scr.querySelector("#tcEFile").onchange = async (e) => {
        const inp = e.target;
        const f = inp.files && inp.files[0];
        inp.value = "";
        if (!f) return;
        try {
          const url = await uploadAvatarFile(f);
          if (!url) return;
          dirty = true;
          draft.avatarUrl = url;
          render();
          const res = await api(`/api/chats/${ch.id}/profile`, {
            method: "PUT",
            body: { avatarUrl: url }
          });
          if (cache) cache.patchChannel(ch.id, { avatarUrl: url });
          if (res && res.chat) syncStoreChat(res.chat);
          if (onSaved) onSaved();
          toast("Channel photo updated!");
        } catch (err) {
          toast(err.message || "Could not set channel photo");
        }
      };

      scr.querySelector("#tcEType").onclick = () => {
        const nextPub = !draft.isPublic;
        if (nextPub) {
          const u = prompt("Enter public channel username (min 5 chars, a-z 0-9 _):", draft.username || "");
          if (u === null) return;
          const clean = u.replace(/[^a-zA-Z0-9_]/g, "");
          if (clean && clean.length < 5) { toast("Username must be at least 5 characters"); return; }
          draft.username = clean;
        }
        dirty = true;
        draft.isPublic = nextPub;
        render();
      };
      scr.querySelector("#tcEDiscuss").onclick = () => {
        if (window.TCChannelSystem.openDiscussionScreen) {
          window.TCChannelSystem.openDiscussionScreen(ch.id, (p) => { Object.assign(draft, p); render(); });
        }
      };
      scr.querySelector("#tcEProtect").onclick = () => { dirty = true; draft.protectContent = !draft.protectContent; render(); };
      scr.querySelector("#tcESign").onclick = () => { dirty = true; draft.signMessages = !draft.signMessages; render(); };
      scr.querySelector("#tcEReact").onclick = () => {
        if (window.TCChannelSystem.openReactionsScreen) {
          window.TCChannelSystem.openReactionsScreen(ch.id, (p) => { Object.assign(draft, p); render(); });
        }
      };
      scr.querySelector("#tcEWelcome").onclick = () => {
        if (window.TCChannelSystem.openWelcomeMessageScreen) {
          window.TCChannelSystem.openWelcomeMessageScreen(ch.id, (p) => { Object.assign(draft, p); render(); });
        }
      };
      scr.querySelector("#tcEAd").onclick = (e) => {
        openChannelPopupMenu(ch.id, e.currentTarget, (sec) => {
          draft.autoDeleteSeconds = sec;
          if (cache) cache.patchChannel(ch.id, { autoDeleteSeconds: sec });
          render();
        });
      };
      scr.querySelector("#tcEAdmins").onclick = () => openSubscribersScreen(ch.id, "admins", onSaved);
      scr.querySelector("#tcESubs").onclick = () => openSubscribersScreen(ch.id, "all", onSaved);
      scr.querySelector("#tcEStats").onclick = () => openChannelStats(ch.id);

      const delBtn = scr.querySelector("#tcEDel");
      if (delBtn) delBtn.onclick = async () => {
        if (!confirm(`Delete "${draft.title}" permanently?`)) return;
        try {
          await api(`/api/chats/${ch.id}`, { method: "DELETE" });
          closeAllScreens();
          if (window.LiveBridge) await window.LiveBridge.syncAll();
          toast("Channel deleted");
        } catch (err) { toast(err.message || "Delete failed"); }
      };

      const saveBtn = scr.querySelector("#tcESave");
      saveBtn.onclick = async () => {
        if (!draft.title.trim()) { toast("Channel name cannot be empty"); return; }
        saveBtn.disabled = true;
        try {
          const payload = {
            title: draft.title.trim(),
            description: draft.description.trim(),
            avatarUrl: draft.avatarUrl,
            username: draft.isPublic ? (draft.username || "") : "",
            isPublic: draft.isPublic,
            commentsEnabled: draft.commentsEnabled,
            signMessages: draft.signMessages,
            protectContent: draft.protectContent,
            reactionsEnabled: draft.reactionsEnabled,
            welcomeMessage: draft.welcomeMessage
          };
          const res = await api(`/api/chats/${ch.id}/profile`, { method: "PUT", body: payload });
          if (cache) cache.patchChannel(ch.id, payload);
          if (res.chat) syncStoreChat(res.chat);
          toast("Channel saved!");
          popScreen(scr);
          if (onSaved) onSaved();
        } catch (err) {
          saveBtn.disabled = false;
          toast(err.message || "Could not save changes");
        }
      };
    }

    // 1) Open immediately in 0ms
    render();
    // 2) If opened from fallback cache, refresh silently without interrupting typing
    if (cache && data._isFallback) {
      cache.refreshDetails(chatId, true).then((fresh) => {
        if (!fresh || !fresh.channel || !scr.isConnected || dirty) return;
        if (document.activeElement && scr.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return;
        ch = fresh.channel;
        Object.assign(draft, {
          title: ch.title,
          description: ch.description,
          avatarUrl: ch.avatarUrl,
          isPublic: ch.isPublic,
          username: ch.username,
          commentsEnabled: ch.commentsEnabled,
          signMessages: ch.signMessages,
          protectContent: ch.protectContent,
          reactionsEnabled: ch.reactionsEnabled,
          welcomeMessage: ch.welcomeMessage || "",
          autoDeleteSeconds: ch.autoDeleteSeconds || 0
        });
        render();
      }).catch(() => {});
    }
  }

  // ==================== 5. SUBSCRIBERS / ADMINISTRATORS SCREEN ====================
  async function openSubscribersScreen(chatId, mode = "all", onChanged) {
    const cache = window._tcChCache;
    const scr = pushScreen("tc-tgch-subs-scr", "");
    let searchOpen = false;
    let query = "";
    let data = cache ? cache.getDetailsSync(chatId) : null;
    let lastMembersSig = "";

    function memberRowHtml(m, canManage, isOwner) {
      const subText = m.online
        ? `<span class="tc-tgch-online">online</span>`
        : (m.role === "owner" ? "owner" : (m.role === "admin" ? "admin" : esc(fmtJoined(m.joinedAt))));
      return `
        <div class="tc-tgch-sub-row" data-uid="${m.id}">
          <div class="tc-tgch-sub-av" style="background:${esc(m.avatarColor)}">
            ${m.avatarUrl ? `<img src="${esc(m.avatarUrl)}" alt="" referrerpolicy="no-referrer" />` : esc(m.initials)}
          </div>
          <div class="tc-tgch-sub-info">
            <div class="tc-tgch-sub-name">${esc(m.name)} ${m.role === "owner" ? '<span class="tc-tgch-role-tag">owner</span>' : (m.role === "admin" ? '<span class="tc-tgch-role-tag">admin</span>' : "")}</div>
            <div class="tc-tgch-sub-meta">${subText}</div>
          </div>
          ${canManage && m.role !== "owner" && (isOwner || m.role !== "admin") ? `
            <button type="button" class="tc-tgch-sub-dots" data-sub-menu="${m.id}" title="Manage">${I.dots}</button>
          ` : ""}
        </div>
      `;
    }

    function render() {
      if (!data || !data.channel || !scr.isConnected) return;
      const ch = data.channel;
      const isAdmin = ch.role === "owner" || ch.role === "admin";
      const isOwner = ch.role === "owner";
      const q = query.trim().toLowerCase();
      const list = (data.members || []).filter((m) => {
        if (mode === "admins" && m.role !== "owner" && m.role !== "admin") return false;
        if (!q) return true;
        return (m.name || "").toLowerCase().includes(q) || (m.username || "").toLowerCase().includes(q);
      });
      const contacts = list.filter((m) => m.isContact);
      const others = list.filter((m) => !m.isContact);
      const titleText = mode === "admins" ? "Administrators" : "Subscribers";

      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcSBack">${I.back}</button>
          ${searchOpen
            ? `<input type="text" id="tcSSearchInp" class="tc-tgch-search-pill" placeholder="Search ${titleText.toLowerCase()}..." value="${esc(query)}" autocomplete="off" />`
            : `<div class="tc-tgch-bar-title center">${titleText}</div>`}
          <button type="button" class="tc-tgch-pill-btn" id="tcSSearchBtn">${I.search}</button>
        </div>

        <div class="tc-tgch-scroll tc-tgch-edit-scroll">
          ${isAdmin && mode !== "admins" ? `
            <div class="tc-tgch-card tc-tgch-list-card">
              <button type="button" class="tc-tgch-row accent" id="tcSAdd">
                <span class="tc-tgch-row-ic">${I.userPlus}</span>
                <span class="tc-tgch-row-lbl">Add subscribers</span>
              </button>
              <button type="button" class="tc-tgch-row accent" id="tcSInvite">
                <span class="tc-tgch-row-ic">${I.link}</span>
                <span class="tc-tgch-row-lbl">Invite via Link</span>
              </button>
            </div>
          ` : ""}

          ${contacts.length ? `
            <div class="tc-tgch-group-lbl">Contacts in this channel</div>
            <div class="tc-tgch-card tc-tgch-list-card">
              ${contacts.map((m) => memberRowHtml(m, isAdmin, isOwner)).join("")}
            </div>
          ` : ""}

          ${others.length ? `
            <div class="tc-tgch-group-lbl">${mode === "admins" ? "Channel Administrators" : (contacts.length ? "Other subscribers" : "Subscribers")}</div>
            <div class="tc-tgch-card tc-tgch-list-card">
              ${others.map((m) => memberRowHtml(m, isAdmin, isOwner)).join("")}
            </div>
          ` : (!contacts.length ? `<div class="tc-tgch-media-empty">${data._isFallback ? "Syncing list..." : "No matching users"}</div>` : "")}
        </div>
      `;

      scr.querySelector("#tcSBack").onclick = () => popScreen(scr);
      scr.querySelector("#tcSSearchBtn").onclick = () => {
        searchOpen = !searchOpen;
        if (!searchOpen) query = "";
        render();
        if (searchOpen) { const i = scr.querySelector("#tcSSearchInp"); if (i) i.focus(); }
      };
      const sInp = scr.querySelector("#tcSSearchInp");
      if (sInp) {
        sInp.focus();
        sInp.setSelectionRange(sInp.value.length, sInp.value.length);
        sInp.oninput = () => { query = sInp.value; render(); };
      }

      const invBtn = scr.querySelector("#tcSInvite");
      if (invBtn) invBtn.onclick = () => copyText(getFullShareUrl(ch), "Invite link copied!");

      const addBtn = scr.querySelector("#tcSAdd");
      if (addBtn) addBtn.onclick = () => openAddSubscriberModal(ch.id, () => { load(true); if (onChanged) onChanged(); });

      scr.querySelectorAll("[data-sub-menu]").forEach((btn) => {
        btn.onclick = (e) => {
          e.stopPropagation();
          const uid = btn.dataset.subMenu;
          const m = (data.members || []).find((x) => String(x.id) === String(uid));
          if (!m) return;
          const bd = document.createElement("div");
          bd.className = "tc-tgch-pop-backdrop";
          bd.innerHTML = `
            <div class="tc-tgch-pop-card">
              ${isOwner ? `
                <button type="button" class="tc-tgch-pop-item" id="tcSubRole">
                  <span class="tc-tgch-pop-ic">${I.shield}</span>
                  <span class="tc-tgch-pop-lbl">${m.role === "admin" ? "Dismiss Admin" : "Promote to Admin"}</span>
                </button>
              ` : ""}
              <button type="button" class="tc-tgch-pop-item danger" id="tcSubRem">
                <span class="tc-tgch-pop-ic">${I.trash}</span>
                <span class="tc-tgch-pop-lbl">Remove from channel</span>
              </button>
            </div>
          `;
          bd.onclick = (ev) => { if (ev.target === bd) bd.remove(); };
          document.body.appendChild(bd);

          const roleBtn = bd.querySelector("#tcSubRole");
          if (roleBtn) roleBtn.onclick = async () => {
            bd.remove();
            try {
              await api(`/api/chats/${ch.id}/members/${uid}/role`, {
                method: "PUT",
                body: { role: m.role === "admin" ? "member" : "admin" }
              });
              toast(m.role === "admin" ? "Admin dismissed" : "Promoted to admin");
              load(true);
              if (onChanged) onChanged();
            } catch (err) { toast(err.message || "Failed"); }
          };
          bd.querySelector("#tcSubRem").onclick = async () => {
            bd.remove();
            try {
              await api(`/api/chats/${ch.id}/members/${uid}`, { method: "DELETE" });
              toast("Removed from channel");
              load(true);
              if (onChanged) onChanged();
            } catch (err) { toast(err.message || "Failed"); }
          };
        };
      });
    }

    async function load(force = false) {
      try {
        const fresh = cache
          ? await cache.refreshDetails(chatId, force)
          : await api(`/api/chats/${chatId}/channel-details`);
        const sig = JSON.stringify((fresh.members || []).map((x) => `${x.id}:${x.role}:${x.online}`));
        data = fresh;
        if (sig !== lastMembersSig || !searchOpen) {
          lastMembersSig = sig;
          render();
        }
      } catch (_) {}
    }

    // 1) Instant 0ms render from cache
    if (data) {
      lastMembersSig = JSON.stringify((data.members || []).map((x) => `${x.id}:${x.role}:${x.online}`));
      render();
    }
    // 2) Silent refresh in background
    load(true);
  }

  function openAddSubscriberModal(chatId, onAdded) {
    const scr = pushScreen("tc-tgch-addsub-scr", `
      <div class="tc-tgch-float-bar">
        <button type="button" class="tc-tgch-pill-btn" id="tcAsBack">${I.back}</button>
        <input type="text" id="tcAsInp" class="tc-tgch-search-pill" placeholder="Search users by name or @username..." autocomplete="off" />
      </div>
      <div class="tc-tgch-scroll tc-tgch-edit-scroll" id="tcAsList">
        <div class="tc-tgch-media-empty">Type a name or @username to add</div>
      </div>
    `);
    scr.querySelector("#tcAsBack").onclick = () => popScreen(scr);
    const inp = scr.querySelector("#tcAsInp");
    const listEl = scr.querySelector("#tcAsList");
    setTimeout(() => inp.focus(), 60);
    let timer = null;
    inp.oninput = () => {
      clearTimeout(timer);
      const q = inp.value.trim();
      if (!q) { listEl.innerHTML = '<div class="tc-tgch-media-empty">Type a name or @username to add</div>'; return; }
      timer = setTimeout(async () => {
        try {
          const res = await api(`/api/search?q=${encodeURIComponent(q)}`);
          const users = (res.users || []).slice(0, 20);
          if (!users.length) { listEl.innerHTML = '<div class="tc-tgch-media-empty">No users found</div>'; return; }
          listEl.innerHTML = `<div class="tc-tgch-card tc-tgch-list-card">${users.map((u) => `
            <div class="tc-tgch-sub-row">
              <div class="tc-tgch-sub-av" style="background:${esc(u.avatarColor || "#3390ec")}">
                ${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="" />` : esc((u.name || "U").slice(0, 2).toUpperCase())}
              </div>
              <div class="tc-tgch-sub-info">
                <div class="tc-tgch-sub-name">${esc(u.name || "User")}</div>
                <div class="tc-tgch-sub-meta">${esc(u.username || "")}</div>
              </div>
              <button type="button" class="tc-tgch-add-pill" data-add-uid="${u.id}">Add</button>
            </div>
          `).join("")}</div>`;
          listEl.querySelectorAll("[data-add-uid]").forEach((b) => {
            b.onclick = async () => {
              b.disabled = true;
              try {
                await api(`/api/chats/${chatId}/members`, { method: "POST", body: { userIds: [Number(b.dataset.addUid)] } });
                b.textContent = "Added";
                toast("Subscriber added!");
                if (onAdded) onAdded();
              } catch (err) {
                b.disabled = false;
                toast(err.message || "Could not add user");
              }
            };
          });
        } catch (err) {
          listEl.innerHTML = `<div class="tc-tgch-media-empty">${esc(err.message || "Search error")}</div>`;
        }
      }, 240);
    };
  }

  // ==================== 6. CHANNEL STATISTICS SCREEN ====================
  async function openChannelStats(chatId) {
    if (typeof window._tcOpenRichChannelStats === "function") return window._tcOpenRichChannelStats(chatId);
    const scr = pushScreen("tc-tgch-stats-scr", `<div class="tc-tgch-loading">Loading statistics...</div>`);
    try {
      const st = await api(`/api/chats/${chatId}/stats`);
      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcStBack">${I.back}</button>
          <div class="tc-tgch-bar-title center">Statistics</div>
          <div style="width:42px;"></div>
        </div>
        <div class="tc-tgch-scroll tc-tgch-edit-scroll">
          <div class="tc-tgch-stat-grid">
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.subscribers)}</div><div class="tc-tgch-stat-lbl">Subscribers</div></div>
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.totalPosts)}</div><div class="tc-tgch-stat-lbl">Total Posts</div></div>
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.totalViews)}</div><div class="tc-tgch-stat-lbl">Total Views</div></div>
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.avgViewsPerPost)}</div><div class="tc-tgch-stat-lbl">Avg Views/Post</div></div>
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.totalComments)}</div><div class="tc-tgch-stat-lbl">Comments</div></div>
            <div class="tc-tgch-stat-box"><div class="tc-tgch-stat-num">${fmtNum(st.totalReactions)}</div><div class="tc-tgch-stat-lbl">Reactions</div></div>
          </div>
          ${(st.recentPosts || []).length ? `
            <div class="tc-tgch-group-lbl">Recent Posts Performance</div>
            <div class="tc-tgch-card tc-tgch-list-card">
              ${st.recentPosts.map((p) => `
                <div class="tc-tgch-sub-row">
                  <div class="tc-tgch-sub-info">
                    <div class="tc-tgch-sub-name">${esc((p.text || "Media post").slice(0, 56))}</div>
                    <div class="tc-tgch-sub-meta">${esc(p.time || "")}</div>
                  </div>
                  <div class="tc-tgch-row-val">?? ${fmtNum(p.views)}</div>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
      scr.querySelector("#tcStBack").onclick = () => popScreen(scr);
    } catch (err) {
      toast(err.message || "Could not load stats");
      popScreen(scr);
    }
  }

  // ==================== 7. CHANNEL FEED ENHANCER (SERVICE PILLS + COMPOSER + HEADER ?) ====================
  function enhanceChannelFeedDOM() {
    const ch = getChat();
    const isCh = Boolean(ch && ch.type === "channel");
    document.body.classList.toggle("tc-active-is-channel", isCh);

    // Hide Voice/Video Call buttons inside Channel header (keep only 3-dots menu)
    const hdr = document.querySelector("#active-chat-shell .chat-header, #chat-header, header.chat-header");
    if (hdr) {
      const actions = hdr.querySelector(".chat-header-actions") || hdr;
      actions.querySelectorAll("button").forEach((btn) => {
        if (btn.id === "back-to-chats-btn" || btn.closest(".chat-header-info")) return;
        const sig = `${btn.id || ""} ${btn.className || ""} ${btn.title || ""} ${btn.getAttribute("aria-label") || ""} ${btn.dataset.action || ""}`.toLowerCase();
        const isMore = sig.includes("more") || sig.includes("menu") || btn.id === "chat-more-btn" || btn.querySelectorAll("circle").length === 3;
        if (isCh && !isMore) {
          btn.style.setProperty("display", "none", "important");
          btn.dataset.tcChHidden = "1";
        } else if (!isCh && btn.dataset.tcChHidden === "1") {
          btn.style.removeProperty("display");
          delete btn.dataset.tcChHidden;
        }
      });
    }
    if (!isCh) return;

    if (window._tcChCache) window._tcChCache.prefetchDetails(ch.id);

    // Style Auto-Delete / Channel service messages as centered Telegram pills
    document.querySelectorAll("#messages-container .msg-row").forEach((row) => {
      const txtEl = row.querySelector(".msg-text");
      const txt = txtEl ? txtEl.textContent.trim() : "";
      if (txt.startsWith("Messages in this channel will ")) {
        row.classList.add("tc-ch-service-row");
      }
    });

    // Update Admin Broadcast composer placeholder & silent mode state
    const inp = document.getElementById("message-input");
    if (inp && (ch.role === "owner" || ch.role === "admin")) {
      const silent = window.TCChannelPro && typeof window.TCChannelPro.isSilentMode === "function" && window.TCChannelPro.isSilentMode();
      inp.placeholder = silent ? "Silent Broadcast" : "Broadcast";
    }
  }

  // Wire into existing systems & capture-phase intercepts
  function wireNativeChannelSystem() {
    window._tcNativeNewChannelWizard = openNewChannelWizard;
    window.TCChannelSystem = Object.assign(window.TCChannelSystem || {}, {
      openCreateChannelWizard: openNewChannelWizard,
      openChannelProfile,
      openEditChannelScreen,
      openSubscribersScreen,
      openChannelPopupMenu,
      openChannelStats,
      openManageHub: (chatId, tab) => {
        if (tab === "stats") openChannelStats(chatId);
        else if (tab === "subscribers" || tab === "admins") openSubscribersScreen(chatId, tab === "admins" ? "admins" : "all");
        else openChannelProfile(chatId);
      }
    });

    if (window.TCChannelPro) {
      window.TCChannelPro.openManageModal = (chatId) => openEditChannelScreen(chatId);
    }

    // Intercept "New Channel" clicks globally -> Native 2-Step Wizard
    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest
        ? e.target.closest("#fab-new-channel, [data-action='new-channel'], [data-live-fab='new-channel'], [data-fab='channel'], .tc-new-channel-btn")
        : null;
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      const dr = document.getElementById("nav-drawer"); if (dr) dr.classList.remove("open");
      const fm = document.getElementById("fab-menu"); if (fm) fm.classList.add("hidden");
      openNewChannelWizard();
    }, true);

    // Intercept 3-dots button in Channel chat header -> Native Telegram Channel Menu
    document.addEventListener("click", (e) => {
      const ch = getChat();
      if (!ch || ch.type !== "channel") return;
      const moreBtn = e.target && e.target.closest
        ? e.target.closest(".chat-header-actions #chat-more-btn, .chat-header-actions [title*='More'], .chat-header-actions [aria-label*='More'], .chat-header-actions button:last-child")
        : null;
      if (!moreBtn) return;
      if (moreBtn.id === "tc-ch-hdr-stats" || moreBtn.id === "tc-ch-hdr-manage") return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openChannelPopupMenu(ch.id, moreBtn);
    }, true);

    /* TC_RAF_FEED_SCHED_V144 */
    let _enhRaf = 0;
    const scheduleEnhanceFeed = () => {
      if (_enhRaf) return;
      _enhRaf = requestAnimationFrame(() => {
        _enhRaf = 0;
        enhanceChannelFeedDOM();
      });
    };

    if (window.App && typeof window.App.renderAll === "function") {
      const _orig = window.App.renderAll;
      window.App.renderAll = function () {
        const out = _orig.apply(this, arguments);
        scheduleEnhanceFeed();
        return out;
      };
    }
    const msgWrap = document.getElementById("messages-container");
    if (msgWrap && window.MutationObserver) {
      new MutationObserver(scheduleEnhanceFeed).observe(msgWrap, { childList: true });
    }
    if (window.Store && typeof Store.subscribe === "function") {
      Store.subscribe(scheduleEnhanceFeed);
    }
    document.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest(".chat-item, #back-to-chats-btn")) {
        scheduleEnhanceFeed();
      }
    }, true);
    scheduleEnhanceFeed();
  }

  if (document.readyState === "loading") window.addEventListener("DOMContentLoaded", wireNativeChannelSystem);
  else setTimeout(wireNativeChannelSystem, 40);
})();

/* === TC_TG_CHANNEL_SUBSCREENS_V138 === */
(function () {
  if (window._tcTgChannelSubscreensV138) return;
  window._tcTgChannelSubscreensV138 = true;

  const DEFAULT_EMOJIS = [
    "??","??","??","??","??","??","??","??","??","??","??",
    "??","??","??","??","??","??","??","???","??","??","??",
    "??","??","?????","??","??","??","??","?","??","??","??",
    "??","??","??","??","??","??","??","??","??","??","??",
    "?????","??","??","??"
  ];

  const IC = {
    back: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    clip: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    send: '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
    waveBubble: '<svg viewBox="0 0 64 64" width="64" height="64"><path fill="#ffffff" d="M32 6C17.6 6 6 16.5 6 29.5c0 6.1 2.6 11.6 6.8 15.8L10 56l12.4-4.2c3 .9 6.2 1.4 9.6 1.4 14.4 0 26-10.5 26-23.5S46.4 6 32 6z"/><path fill="#1b1d1e" d="M37.5 18.5c-1.1 0-2 .9-2 2v9h-1v-12c0-1.1-.9-2-2-2s-2 .9-2 2v12h-1v-10.5c0-1.1-.9-2-2-2s-2 .9-2 2V31h-1.2l-2.3-4.1c-.6-1-1.8-1.3-2.8-.7-1 .6-1.3 1.8-.7 2.8l4.7 8.4c1.7 3 4.8 4.8 8.3 4.8h2c5 0 9-4 9-9V20.5c0-1.1-.9-2-2-2z"/></svg>',
    minusCircle: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    plusCircle: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
    statTab: '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><rect x="4" y="4" width="16" height="16" rx="4" opacity="0.22"/><rect x="7" y="12" width="2.4" height="5" rx="1"/><rect x="10.8" y="8" width="2.4" height="9" rx="1"/><rect x="14.6" y="10" width="2.4" height="7" rx="1"/></svg>',
    boostTab: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    moneyTab: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.2A2.6 2.6 0 0 0 12 7.5c-1.5 0-2.6.8-2.6 2.1 0 2.6 5.2 1.6 5.2 4.3 0 1.3-1.1 2.2-2.6 2.2a2.8 2.8 0 0 1-2.8-1.8M12 6v1.5M12 16.5V18"/></svg>'
  };

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function toast(m) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(m);
  }
  async function api(path, opts = {}) {
    if (typeof window._tcChApi === "function") return window._tcChApi(path, opts);
    const res = await fetch(path, Object.assign({ credentials: "include" }, opts));
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }
  function fmtNum(n) {
    const x = Number(n || 0);
    if (x >= 1000000) return (x / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (x >= 1000) return (x / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return x.toLocaleString();
  }
  function openSubScreen(id, cls = "") {
    const old = document.getElementById(id);
    if (old) old.remove();
    const el = document.createElement("div");
    el.id = id;
    el.className = "tc-tgch-screen " + cls;
    el.style.zIndex = String(100060 + document.querySelectorAll(".tc-tgch-screen").length * 4);
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-open"));
    return el;
  }
  function closeSubScreen(el) {
    if (!el) return;
    el.classList.remove("is-open");
    setTimeout(() => { if (el.parentNode) el.remove(); }, 240);
  }

  // ==================== 1. WELCOME MESSAGE SCREEN ====================
  async function openWelcomeMessageScreen(chatId, onSaved) {
    const cache = window._tcChCache;
    const scr = openSubScreen("tc-tgch-welcome-scr", "tc-tgch-doodle-bg");
    const init = cache ? cache.getDetailsSync(chatId) : null;
    let msg = (init && init.channel && init.channel.welcomeMessage) || "";
    let att = (init && init.channel && init.channel.welcomeAttachment) || null;
    let touched = false;

    function render() {
      if (!scr.isConnected) return;
      scr.innerHTML = `
        <div class="tc-tgch-float-bar transparent">
          <button type="button" class="tc-tgch-pill-btn" id="tcWmBack">${IC.back}</button>
          <div class="tc-tgch-title-pill">Welcome Message</div>
          <div style="width:42px;"></div>
        </div>
        <div class="tc-tgch-wm-stage">
          ${msg || att ? `
            <div class="tc-tgch-wm-bubble-wrap">
              <div class="tc-tgch-wm-bubble">
                ${att && att.src ? `<img class="tc-tgch-wm-media" src="${esc(att.src)}" alt="" />` : ""}
                ${msg ? `<div class="tc-tgch-wm-txt">${esc(msg)}</div>` : ""}
                <div class="tc-tgch-wm-meta">
                  <span>Auto-sent to new subscribers</span>
                  <button type="button" class="tc-tgch-wm-clear" id="tcWmClear">Remove</button>
                </div>
              </div>
            </div>
          ` : `
            <div class="tc-tgch-wm-empty-card">
              <div class="tc-tgch-wm-ic">${IC.waveBubble}</div>
              <div class="tc-tgch-wm-h">Create a Welcome Message</div>
              <div class="tc-tgch-wm-p">Automatically greet new members when they join.</div>
            </div>
          `}
        </div>
        <div class="tc-tgch-wm-composer">
          <div class="tc-tgch-wm-pill">
            <button type="button" class="tc-tgch-wm-emo-btn" id="tcWmEmoBtn" title="Add emoji">??</button>
            <input type="text" id="tcWmInp" class="tc-tgch-wm-inp" placeholder="Add a message" maxlength="500" value="${esc(msg)}" autocomplete="off" />
            <button type="button" class="tc-tgch-wm-clip" id="tcWmClip" title="Attach image">${IC.clip}</button>
            <input type="file" id="tcWmFile" accept="image/*" style="display:none;" />
          </div>
          <button type="button" class="tc-tgch-wm-send" id="tcWmSend" title="Save Welcome Message">${IC.send}</button>
        </div>
      `;

      scr.querySelector("#tcWmBack").onclick = () => closeSubScreen(scr);
      const clr = scr.querySelector("#tcWmClear");
      if (clr) {
        clr.onclick = async () => {
          touched = true;
          try {
            await api(`/api/chats/${chatId}/profile`, { method: "PUT", body: { welcomeMessage: "", welcomeAttachment: {} } });
            msg = "";
            att = null;
            if (cache) cache.patchChannel(chatId, { welcomeMessage: "", welcomeAttachment: null });
            toast("Welcome message removed");
            if (onSaved) onSaved({ welcomeMessage: "" });
            render();
          } catch (err) { toast(err.message || "Failed"); }
        };
      }
      scr.querySelector("#tcWmEmoBtn").onclick = () => {
        let eb = scr.querySelector("#tcWmEmoBar");
        if (eb) { eb.remove(); return; }
        const ems = ["??","??","??","??","??","??","?","??","?","??","??","??","??","??","??","??"];
        eb = document.createElement("div");
        eb.id = "tcWmEmoBar";
        eb.className = "tc-tgch-emoji-bar bottom";
        eb.innerHTML = ems.map((e) => `<button type="button" class="tc-tgch-eb-btn" data-wm-e="${e}">${e}</button>`).join("");
        scr.querySelector(".tc-tgch-wm-composer").insertAdjacentElement("beforebegin", eb);
        eb.querySelectorAll("[data-wm-e]").forEach((b) => {
          b.onclick = () => {
            touched = true;
            const i = scr.querySelector("#tcWmInp");
            i.value = (i.value + b.dataset.wmE).slice(0, 500);
            i.focus();
          };
        });
      };
      scr.querySelector("#tcWmClip").onclick = () => scr.querySelector("#tcWmFile").click();
      scr.querySelector("#tcWmFile").onchange = async (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        touched = true;
        toast("Uploading media...");
        try {
          const fd = new FormData();
          fd.append("file", f);
          const up = await api("/api/upload", { method: "POST", body: fd });
          const src = up.url || (up.attachment && up.attachment.src);
          if (src) {
            att = { type: "photo", src };
            await api(`/api/chats/${chatId}/profile`, { method: "PUT", body: { welcomeMessage: msg, welcomeAttachment: att } });
            if (cache) cache.patchChannel(chatId, { welcomeMessage: msg, welcomeAttachment: att });
            toast("Media attached to Welcome Message");
            if (onSaved) onSaved({ welcomeMessage: msg || "Media" });
            render();
          }
        } catch (err) { toast(err.message || "Upload failed"); }
      };
      const inp = scr.querySelector("#tcWmInp");
      inp.oninput = () => { touched = true; };
      const saveMsg = async () => {
        touched = true;
        const val = (inp.value || "").trim();
        try {
          await api(`/api/chats/${chatId}/profile`, {
            method: "PUT",
            body: { welcomeMessage: val, welcomeAttachment: att || {} }
          });
          msg = val;
          if (cache) cache.patchChannel(chatId, { welcomeMessage: val, welcomeAttachment: att });
          toast(val ? "Welcome message saved!" : "Welcome message turned off");
          if (onSaved) onSaved({ welcomeMessage: val });
          render();
        } catch (err) { toast(err.message || "Failed to save"); }
      };
      scr.querySelector("#tcWmSend").onclick = saveMsg;
      inp.onkeydown = (e) => { if (e.key === "Enter") saveMsg(); };
    }

    render();
    if (cache && (!init || init._isFallback)) {
      cache.refreshDetails(chatId, true).then((d) => {
        if (touched || !d || !d.channel) return;
        msg = d.channel.welcomeMessage || "";
        att = d.channel.welcomeAttachment || null;
        render();
      }).catch(() => {});
    }
  }

  // ==================== 2. REACTIONS SCREEN ====================
  async function openReactionsScreen(chatId, onSaved) {
    const cache = window._tcChCache;
    const scr = openSubScreen("tc-tgch-rx-scr");
    const init = cache ? cache.getDetailsSync(chatId) : null;
    const ch0 = (init && init.channel) || {};
    let enabled = ch0.reactionsEnabled !== false;
    let selected = new Set(Array.isArray(ch0.allowedReactions) && ch0.allowedReactions.length ? ch0.allowedReactions : DEFAULT_EMOJIS);
    let maxRx = Number(ch0.maxReactions || 11);
    let paidRx = Boolean(ch0.paidReactionsEnabled);
    let touched = false;

    function render() {
      if (!scr.isConnected) return;
      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcRxBack">${IC.back}</button>
          <div class="tc-tgch-bar-title center">Reactions</div>
          <div style="width:42px;"></div>
        </div>
        <div class="tc-tgch-scroll tc-tgch-edit-scroll tc-tgch-rx-scroll">
          <div class="tc-tgch-rx-banner ${enabled ? "on" : ""}" id="tcRxToggleRow">
            <span>Enable Reactions</span>
            <label class="tc-tg-switch">
              <input type="checkbox" id="tcRxEnabled" ${enabled ? "checked" : ""} />
              <span class="tc-tg-slider"></span>
            </label>
          </div>
          <div class="tc-tgch-rx-hint">You can add emoji from any emoji set as reactions.</div>

          <div class="tc-tgch-card tc-tgch-rx-box ${enabled ? "" : "dimmed"}">
            <div class="tc-tgch-sec-lbl">Available reactions</div>
            <div class="tc-tgch-emoji-grid">
              ${DEFAULT_EMOJIS.map((em) => `
                <button type="button" class="tc-tgch-em-chip ${selected.has(em) ? "on" : ""}" data-em="${esc(em)}">${em}</button>
              `).join("")}
            </div>
          </div>
          <div class="tc-tgch-rx-hint">Tap any emoji above to enable or disable it for subscribers in this channel.</div>

          <div class="tc-tgch-card tc-tgch-rx-box ${enabled ? "" : "dimmed"}">
            <div class="tc-tgch-sec-lbl">Maximum number of reactions</div>
            <div class="tc-tgch-slider-meta">
              <span>1</span>
              <span id="tcRxMaxLbl">${maxRx} ${maxRx === 1 ? "reaction" : "reactions"} per post</span>
              <span>11</span>
            </div>
            <input type="range" id="tcRxRange" class="tc-tgch-range" min="1" max="11" value="${maxRx}" />
          </div>
          <div class="tc-tgch-rx-hint">Limit the number of different reactions that can be added to a post, including already published ones.</div>


        </div>

        <div class="tc-tgch-sticky-foot">
          <button type="button" class="tc-tgch-green-pill-btn" id="tcRxSave">Update Reactions</button>
        </div>
      `;

      scr.querySelector("#tcRxBack").onclick = () => closeSubScreen(scr);
      scr.querySelector("#tcRxEnabled").onchange = (e) => { touched = true; enabled = e.target.checked; render(); };
      
      scr.querySelector("#tcRxRange").oninput = (e) => {
        touched = true;
        maxRx = Number(e.target.value);
        const lbl = scr.querySelector("#tcRxMaxLbl");
        if (lbl) lbl.textContent = `${maxRx} ${maxRx === 1 ? "reaction" : "reactions"} per post`;
      };
      scr.querySelectorAll("[data-em]").forEach((btn) => {
        btn.onclick = () => {
          touched = true;
          const em = btn.dataset.em;
          if (selected.has(em)) {
            if (selected.size > 1) selected.delete(em);
          } else {
            selected.add(em);
          }
          btn.classList.toggle("on", selected.has(em));
        };
      });
      const saveBtn = scr.querySelector("#tcRxSave");
      saveBtn.onclick = async () => {
        saveBtn.disabled = true;
        const arr = Array.from(selected);
        try {
          await api(`/api/chats/${chatId}/profile`, {
            method: "PUT",
            body: { reactionsEnabled: enabled, allowedReactions: arr, maxReactions: maxRx, paidReactionsEnabled: paidRx }
          });
          if (cache) cache.patchChannel(chatId, { reactionsEnabled: enabled, allowedReactions: arr, maxReactions: maxRx, paidReactionsEnabled: paidRx });
          toast("Reactions updated!");
          if (onSaved) onSaved({ reactionsEnabled: enabled });
          closeSubScreen(scr);
        } catch (err) {
          saveBtn.disabled = false;
          toast(err.message || "Failed to update reactions");
        }
      };
    }

    render();
    if (cache && (!init || init._isFallback)) {
      cache.refreshDetails(chatId, true).then((d) => {
        if (touched || !d || !d.channel) return;
        const c = d.channel;
        enabled = c.reactionsEnabled !== false;
        if (Array.isArray(c.allowedReactions) && c.allowedReactions.length) selected = new Set(c.allowedReactions);
        maxRx = Number(c.maxReactions || 11);
        paidRx = Boolean(c.paidReactionsEnabled);
        render();
      }).catch(() => {});
    }
  }

  // ==================== 3. DISCUSSION SCREEN ====================
  async function openDiscussionScreen(chatId, onSaved) {
    const cache = window._tcChCache;
    const scr = openSubScreen("tc-tgch-disc-scr");
    let lastSig = "";

    function render(data) {
      if (!data || !scr.isConnected) return;
      const sig = JSON.stringify(data);
      if (sig === lastSig) return;
      lastSig = sig;

      const grp = data.linkedGroup;
      const membersOnly = Boolean(data.membersOnly);
      const eligible = data.eligibleGroups || [];

      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcDBack">${IC.back}</button>
          <div class="tc-tgch-bar-title center">Discussion</div>
          <div style="width:42px;"></div>
        </div>
        <div class="tc-tgch-scroll tc-tgch-edit-scroll">
          <div class="tc-tgch-disc-hero">
            <div class="tc-tgch-disc-art">??</div>
            <div class="tc-tgch-disc-sub">
              ${grp
                ? `<strong>${esc(grp.title)}</strong> is selected as the group that hosts comments for your channel.`
                : `Add a discussion group so subscribers can leave comments on every post in <strong>${esc(data.channelTitle || "this channel")}</strong>.`}
            </div>
          </div>

          ${grp ? `
            <div class="tc-tgch-card tc-tgch-list-card">
              <div class="tc-tgch-sub-row">
                <div class="tc-tgch-sub-av" style="background:${esc(grp.avatarColor)}">
                  ${grp.avatarUrl ? `<img src="${esc(grp.avatarUrl)}" alt="" />` : esc(grp.initials)}
                </div>
                <div class="tc-tgch-sub-info">
                  <div class="tc-tgch-sub-name">${esc(grp.title)}</div>
                  <div class="tc-tgch-sub-meta">${grp.memberCount} ${grp.memberCount === 1 ? "member" : "members"}</div>
                </div>
              </div>
              <button type="button" class="tc-tgch-row danger" id="tcDUnlink">
                <span class="tc-tgch-row-ic" style="color:#ef5350;">${IC.minusCircle}</span>
                <span class="tc-tgch-row-lbl">Unlink Group</span>
              </button>
            </div>
            <div class="tc-tgch-rx-hint">Everything you post in the channel will be forwarded to this group.</div>

            <div class="tc-tgch-card tc-tgch-rx-box">
              <div class="tc-tgch-sec-lbl">Who can send messages?</div>
              <div class="tc-tgch-disc-tog-row">
                <span>Only members</span>
                <label class="tc-tg-switch">
                  <input type="checkbox" id="tcDMemOnly" ${membersOnly ? "checked" : ""} />
                  <span class="tc-tg-slider"></span>
                </label>
              </div>
            </div>
            <div class="tc-tgch-rx-hint">Turn this on if you expect users to join your group before being able to send messages.</div>
          ` : `
            <div class="tc-tgch-card tc-tgch-list-card">
              <button type="button" class="tc-tgch-row accent" id="tcDCreate">
                <span class="tc-tgch-row-ic">${IC.plusCircle}</span>
                <span class="tc-tgch-row-lbl">Create a New Group</span>
              </button>
              ${eligible.map((g) => `
                <button type="button" class="tc-tgch-row" data-link-gid="${g.id}">
                  <div class="tc-tgch-sub-av" style="width:36px;height:36px;font-size:13px;background:${esc(g.avatarColor)}">
                    ${g.avatarUrl ? `<img src="${esc(g.avatarUrl)}" alt="" />` : esc(g.initials)}
                  </div>
                  <div class="tc-tgch-sub-info">
                    <div class="tc-tgch-sub-name">${esc(g.title)}</div>
                    <div class="tc-tgch-sub-meta">${g.memberCount} members</div>
                  </div>
                </button>
              `).join("")}
            </div>
          `}
        </div>
      `;

      scr.querySelector("#tcDBack").onclick = () => closeSubScreen(scr);
      const unlinkBtn = scr.querySelector("#tcDUnlink");
      if (unlinkBtn) {
        unlinkBtn.onclick = async () => {
          try {
            await api(`/api/chats/${chatId}/profile`, { method: "PUT", body: { discussionChatId: 0, commentsEnabled: false } });
            if (cache) cache.patchChannel(chatId, { discussionChatId: 0, commentsEnabled: false });
            toast("Discussion group unlinked");
            if (onSaved) onSaved({ commentsEnabled: false });
            refresh(true);
          } catch (err) { toast(err.message || "Failed"); }
        };
      }
      const memChk = scr.querySelector("#tcDMemOnly");
      if (memChk) {
        memChk.onchange = async () => {
          try {
            await api(`/api/chats/${chatId}/profile`, { method: "PUT", body: { discussionMembersOnly: memChk.checked } });
            if (cache) cache.patchChannel(chatId, { discussionMembersOnly: memChk.checked });
            toast(memChk.checked ? "Only group members can comment" : "Anyone can comment");
          } catch (err) { toast(err.message || "Failed"); }
        };
      }
      const createBtn = scr.querySelector("#tcDCreate");
      if (createBtn) {
        createBtn.onclick = async () => {
          createBtn.disabled = true;
          try {
            await api(`/api/chats/${chatId}/discussion/create`, { method: "POST" });
            toast("Discussion group created & linked!");
            if (onSaved) onSaved({ commentsEnabled: true });
            if (window.LiveBridge && typeof window.LiveBridge.syncAll === "function") window.LiveBridge.syncAll().catch(() => {});
            refresh(true);
          } catch (err) {
            createBtn.disabled = false;
            toast(err.message || "Failed");
          }
        };
      }
      scr.querySelectorAll("[data-link-gid]").forEach((b) => {
        b.onclick = async () => {
          try {
            await api(`/api/chats/${chatId}/profile`, { method: "PUT", body: { discussionChatId: Number(b.dataset.linkGid), commentsEnabled: true } });
            if (cache) cache.patchChannel(chatId, { discussionChatId: Number(b.dataset.linkGid), commentsEnabled: true });
            toast("Discussion group linked!");
            if (onSaved) onSaved({ commentsEnabled: true });
            refresh(true);
          } catch (err) { toast(err.message || "Failed"); }
        };
      });
    }

    async function refresh(force = false) {
      try {
        const fresh = cache ? await cache.refreshDiscussion(chatId, force) : await api(`/api/chats/${chatId}/discussion`);
        render(fresh);
      } catch (_) {}
    }

    render(cache ? cache.getDiscussionSync(chatId) : { channelTitle: "Channel", linkedGroup: null, membersOnly: false, eligibleGroups: [] });
    refresh(true);
  }

  // ==================== 4. RICH TELEGRAM STATISTICS HUB ====================
  function buildLineSvg(seriesList, labels, height = 160) {
    const W = 320, H = height, padL = 34, padR = 10, padT = 14, padB = 26;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const allVals = seriesList.flatMap((s) => s.visible === false ? [] : s.values);
    const maxV = Math.max(4, ...allVals);
    const gridSteps = 4;

    let grid = "";
    for (let i = 0; i <= gridSteps; i++) {
      const y = padT + (plotH * i) / gridSteps;
      const val = Math.round(maxV * (1 - i / gridSteps));
      grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
      grid += `<text x="2" y="${(y + 3).toFixed(1)}" fill="#7f858b" font-size="9.5">${esc(fmtNum(val))}</text>`;
    }

    const n = Math.max(2, labels.length);
    let paths = "";
    seriesList.forEach((s) => {
      if (s.visible === false) return;
      const pts = s.values.map((v, idx) => {
        const x = padL + (plotW * idx) / Math.max(1, s.values.length - 1);
        const y = padT + plotH - (plotH * Math.max(0, v)) / maxV;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      paths += `<polyline fill="none" stroke="${s.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" points="${pts.join(" ")}"/>`;
    });

    const stepIdx = labels.length > 8 ? Math.ceil(labels.length / 5) : Math.max(1, Math.floor(labels.length / 4));
    let xLbls = "";
    labels.forEach((lb, idx) => {
      if (idx % stepIdx !== 0 && idx !== labels.length - 1) return;
      const x = padL + (plotW * idx) / Math.max(1, n - 1);
      xLbls += `<text x="${x.toFixed(1)}" y="${H - 6}" fill="#7f858b" font-size="9.5" text-anchor="${idx === 0 ? "start" : (idx === labels.length - 1 ? "end" : "middle")}">${esc(lb)}</text>`;
    });

    return `<svg viewBox="0 0 ${W} ${H}" class="tc-stat-svg">${grid}${paths}${xLbls}</svg>`;
  }

  async function openRichChannelStats(chatId) {
    const cache = window._tcChCache;
    const scr = openSubScreen("tc-tgch-stats-scr");
    let daysCount = 7;
    let data = cache ? cache.getAnalyticsSync(chatId) : null;
    if (!data) {
      try { data = await api(`/api/chats/${chatId}/channel-analytics?days_count=${daysCount}`); }
      catch (err) { toast(err.message || "Could not load statistics"); closeSubScreen(scr); return; }
    }

    let tab = "stats";
    const vis = { joined: true, left: true, muted: true, unmuted: true, curW: true, prevW: true };
    const srcVis = { URL: true, Invite: true, Search: true, Added: true };

    async function loadRange(dCnt) {
      daysCount = dCnt;
      try {
        const fresh = await api(`/api/chats/${chatId}/channel-analytics?days_count=${daysCount}`);
        if (fresh && scr.isConnected) {
          data = fresh;
          render();
        }
      } catch (err) {
        toast(err.message || "Could not update range");
      }
    }

    function render() {
      if (!data || !scr.isConnected) return;
      const ch = data.channel || { title: "Channel", initials: "CH", avatarColor: "#5fa8d3" };
      const ov = data.overview || {};
      const boosts = data.boosts || { count: 0, level: 0, nextLevelAt: 4, boostedByMe: false, boosters: [] };
      const lastGrowth = (data.growthSeries || []).slice(-1)[0] || { fullDate: "Today", total: ov.followers || 0 };
      const gLabels = (data.growthSeries || []).map((x) => x.label);
      const hrLabels = Array.from({ length: 24 }, (_, h) => `${String(h).padStart(2, "0")}:00`);

      const srcColors = { URL: "#4da3ff", Invite: "#f59e0b", Search: "#a86cf0", Added: "#46c25b" };
      const srcData = data.sources || {};
      const activeSrcEntries = ["URL", "Invite", "Search", "Added"]
        .filter((k) => srcVis[k] && Number(srcData[k] || 0) > 0)
        .map((k) => [k, Number(srcData[k] || 0)]);
      const srcTotal = Math.max(1, activeSrcEntries.reduce((a, [, v]) => a + v, 0));

      let bodyHtml = "";
      if (tab === "stats") {
        bodyHtml = `
          <div class="tc-stat-range-row">
            ${[7, 14, 30].map((d) => `<button type="button" class="tc-stat-range-btn ${daysCount === d ? "active" : ""}" data-days="${d}">${d} Days</button>`).join("")}
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Overview</span><span class="tc-stat-date">${esc(data.dateRange)}</span></div>
            <div class="tc-stat-ov-grid">
              <div>
                <div class="tc-stat-big">${fmtNum(ov.followers)} <span class="tc-stat-delta">+${fmtNum(ov.growthDelta)} (${ov.growthPct || 0}%)</span></div>
                <div class="tc-stat-sub">Followers</div>
              </div>
              <div>
                <div class="tc-stat-big">${ov.enabledNotificationsPct || 100}%</div>
                <div class="tc-stat-sub">Enabled Notifications</div>
              </div>
              <div>
                <div class="tc-stat-big">${fmtNum(ov.viewsPerPost)}</div>
                <div class="tc-stat-sub">Views Per Post</div>
              </div>
              <div>
                <div class="tc-stat-big">${ov.sharesPerPost || 0}</div>
                <div class="tc-stat-sub">Shares Per Post</div>
              </div>
              <div>
                <div class="tc-stat-big">${fmtNum(ov.reactionsPerPost)}</div>
                <div class="tc-stat-sub">Reactions Per Post</div>
              </div>
              <div>
                <div class="tc-stat-big">${ov.engagementRate || 0}%</div>
                <div class="tc-stat-sub">Engagement Rate</div>
              </div>
            </div>
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Growth</span><span class="tc-stat-date">${esc(data.dateRange)}</span></div>
            <div class="tc-stat-chart-wrap">
              ${buildLineSvg([{ color: "#4da3ff", values: (data.growthSeries || []).map((x) => x.total) }], gLabels)}
              <div class="tc-stat-tooltip">
                <div class="tc-stat-tt-d">${esc(lastGrowth.fullDate)}</div>
                <div class="tc-stat-tt-row"><span>Total followers</span><strong>${Number(lastGrowth.total || 0).toLocaleString()}</strong></div>
              </div>
            </div>
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Followers</span><span class="tc-stat-date">${esc(data.dateRange)}</span></div>
            ${buildLineSvg([
              { color: "#34c759", visible: vis.joined, values: (data.joinedLeft || []).map((x) => x.joined) },
              { color: "#ef5350", visible: vis.left, values: (data.joinedLeft || []).map((x) => x.left) }
            ], gLabels)}
            <div class="tc-stat-pills">
              <button type="button" class="tc-stat-pill ${vis.joined ? "on" : ""}" style="--pc:#34c759" data-t="joined">${vis.joined ? "? " : ""}Joined</button>
              <button type="button" class="tc-stat-pill ${vis.left ? "on" : ""}" style="--pc:#ef5350" data-t="left">${vis.left ? "? " : ""}Left</button>
            </div>
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Notifications</span><span class="tc-stat-date">${esc(data.dateRange)}</span></div>
            ${buildLineSvg([
              { color: "#ef5350", visible: vis.muted, values: (data.notificationsSeries || []).map((x) => x.muted) },
              { color: "#34c759", visible: vis.unmuted, values: (data.notificationsSeries || []).map((x) => x.unmuted) }
            ], gLabels)}
            <div class="tc-stat-pills">
              <button type="button" class="tc-stat-pill ${vis.muted ? "on" : ""}" style="--pc:#ef5350" data-t="muted">${vis.muted ? "? " : ""}Muted</button>
              <button type="button" class="tc-stat-pill ${vis.unmuted ? "on" : ""}" style="--pc:#34c759" data-t="unmuted">${vis.unmuted ? "? " : ""}Unmuted</button>
            </div>
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Views by hours (UTC)</span></div>
            ${buildLineSvg([
              { color: "#4da3ff", visible: vis.curW, values: (data.viewsByHour && data.viewsByHour.current) || [] },
              { color: "#7dbaff", visible: vis.prevW, values: (data.viewsByHour && data.viewsByHour.prev) || [] }
            ], hrLabels)}
            <div class="tc-stat-pills">
              <button type="button" class="tc-stat-pill ${vis.curW ? "on" : ""}" style="--pc:#4da3ff" data-t="curW">${vis.curW ? "? " : ""}${esc(data.viewsByHour.currentLabel)}</button>
              <button type="button" class="tc-stat-pill ${vis.prevW ? "on" : ""}" style="--pc:#62adff" data-t="prevW">${vis.prevW ? "? " : ""}${esc(data.viewsByHour.prevLabel)}</button>
            </div>
          </div>

          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>New subscribers by source</span></div>
            <div class="tc-stat-bar-stack">
              ${activeSrcEntries.length ? activeSrcEntries.map(([k, v]) => `
                <div class="tc-stat-bar-seg" style="width:${Math.max(8, Math.round((v / srcTotal) * 100))}%;background:${srcColors[k]}" title="${k}: ${v}"></div>
              `).join("") : '<div class="tc-tgch-media-empty" style="width:100%;">No tracked joins yet</div>'}
            </div>
            <div class="tc-stat-pills">
              ${["URL", "Invite", "Search", "Added"].map((k) => `
                <button type="button" class="tc-stat-pill ${srcVis[k] ? "on" : ""}" style="--pc:${srcColors[k]}" data-src="${k}">${srcVis[k] ? "? " : ""}${k} (${Number(srcData[k] || 0)})</button>
              `).join("")}
            </div>
          </div>
        `;
      } else if (tab === "boosts") {
        const pct = Math.min(100, Math.round(((boosts.count % 4) / 4) * 100));
        bodyHtml = `
          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Channel Boosts</span><span class="tc-stat-date">Level ${boosts.level}</span></div>
            <div class="tc-stat-big" style="margin-bottom:8px;">${boosts.count} / ${boosts.nextLevelAt} boosts</div>
            <div class="tc-boost-track"><div class="tc-boost-fill" style="width:${boosts.count > 0 ? Math.max(12, pct || 100) : 0}%"></div></div>
            <div class="tc-stat-sub" style="margin:10px 0 14px;">Every 4 boosts raises your channel level and highlights top supporters.</div>
            <button type="button" class="tc-tgch-green-pill-btn" id="tcBoostToggleBtn">
              ${boosts.boostedByMe ? "? Boosted (Tap to Remove)" : "? Boost This Channel"}
            </button>
          </div>
          <div class="tc-tgch-group-lbl">Boosters (${boosts.count})</div>
          <div class="tc-tgch-card tc-tgch-list-card">
            ${(boosts.boosters || []).length ? boosts.boosters.map((b) => `
              <div class="tc-tgch-sub-row">
                <div class="tc-tgch-sub-av" style="background:${esc(b.avatarColor)}">
                  ${b.avatarUrl ? `<img src="${esc(b.avatarUrl)}" alt="" />` : esc(b.initials)}
                </div>
                <div class="tc-tgch-sub-info">
                  <div class="tc-tgch-sub-name">${esc(b.name)}</div>
                  <div class="tc-tgch-sub-meta">? Boosted channel</div>
                </div>
              </div>
            `).join("") : '<div class="tc-tgch-media-empty">No boosts yet ? be the first to boost!</div>'}
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="tc-tgch-card tc-stat-card">
            <div class="tc-stat-card-hdr"><span>Engagement Summary</span><span class="tc-stat-date">${ov.engagementRate || 0}%</span></div>
            <div class="tc-stat-ov-grid">
              <div><div class="tc-stat-big">${fmtNum(ov.totalViews)}</div><div class="tc-stat-sub">Total Views</div></div>
              <div><div class="tc-stat-big">${fmtNum(ov.totalReactions)}</div><div class="tc-stat-sub">Total Reactions</div></div>
              <div><div class="tc-stat-big">${fmtNum(ov.totalComments)}</div><div class="tc-stat-sub">Total Comments</div></div>
              <div><div class="tc-stat-big">${fmtNum(ov.totalShares)}</div><div class="tc-stat-sub">Total Shares</div></div>
            </div>
          </div>
          <div class="tc-tgch-group-lbl">Recent Posts Performance</div>
          <div class="tc-tgch-card tc-tgch-list-card">
            ${(data.recentPosts || []).length ? data.recentPosts.map((p) => `
              <div class="tc-tgch-sub-row">
                <div class="tc-tgch-sub-info">
                  <div class="tc-tgch-sub-name">${esc(p.text || "Media post")}</div>
                  <div class="tc-tgch-sub-meta">${esc(p.time || "")} ? ?? ${fmtNum(p.reactions || 0)}</div>
                </div>
                <div class="tc-tgch-row-val">?? ${fmtNum(p.views || 0)}</div>
              </div>
            `).join("") : '<div class="tc-tgch-media-empty">No posts published yet</div>'}
          </div>
        `;
      }

      scr.innerHTML = `
        <div class="tc-tgch-float-bar">
          <button type="button" class="tc-tgch-pill-btn" id="tcStBack">${IC.back}</button>
          <div class="tc-tgch-bar-title center">${esc(ch.title)}</div>
          <div class="tc-tgch-st-av" style="background:${esc(ch.avatarColor)}">
            ${ch.avatarUrl ? `<img src="${esc(ch.avatarUrl)}" alt="" />` : esc(ch.initials)}
          </div>
        </div>
        <div class="tc-tgch-scroll tc-tgch-edit-scroll tc-stat-scroll">
          ${bodyHtml}
        </div>
        <div class="tc-stat-bottom-tabs">
          <button type="button" class="tc-stat-btab ${tab === "stats" ? "active" : ""}" data-tab="stats">${IC.statTab}<span>Statistics</span></button>
          <button type="button" class="tc-stat-btab ${tab === "boosts" ? "active" : ""}" data-tab="boosts">${IC.boostTab}<span>Boosts</span></button>
          <button type="button" class="tc-stat-btab ${tab === "engage" ? "active" : ""}" data-tab="engage">${IC.moneyTab}<span>Engagement</span></button>
        </div>
      `;

      scr.querySelector("#tcStBack").onclick = () => closeSubScreen(scr);
      scr.querySelectorAll("[data-tab]").forEach((b) => { b.onclick = () => { tab = b.dataset.tab; render(); }; });
      scr.querySelectorAll("[data-days]").forEach((b) => { b.onclick = () => loadRange(Number(b.dataset.days)); });
      scr.querySelectorAll("[data-t]").forEach((b) => { b.onclick = () => { vis[b.dataset.t] = !vis[b.dataset.t]; render(); }; });
      scr.querySelectorAll("[data-src]").forEach((b) => { b.onclick = () => { srcVis[b.dataset.src] = !srcVis[b.dataset.src]; render(); }; });

      const boostBtn = scr.querySelector("#tcBoostToggleBtn");
      if (boostBtn) {
        boostBtn.onclick = async () => {
          boostBtn.disabled = true;
          try {
            const res = await api(`/api/chats/${chatId}/boost`, { method: "POST" });
            toast(res.boosted ? `? Boosted! (${res.boostCount} boosts)` : "Boost removed");
            await loadRange(daysCount);
          } catch (err) {
            boostBtn.disabled = false;
            toast(err.message || "Boost failed");
          }
        };
      }
    }

    render();
    if (cache) {
      cache.refreshAnalytics(chatId, true).then((fresh) => {
        if (!fresh || !scr.isConnected || daysCount !== 7) return;
        data = fresh;
        render();
      }).catch(() => {});
    }
  }

  window._tcOpenRichChannelStats = openRichChannelStats;
  window.TCChannelSystem = Object.assign(window.TCChannelSystem || {}, {
    openWelcomeMessageScreen,
    openReactionsScreen,
    openDiscussionScreen,
    openChannelStats: openRichChannelStats
  });
})();

/* === TC_TG_INSTANT_CACHE_V139 === */
(function () {
  if (window._tcChCache) return;

  const detailsMap = new Map();
  const detailsTs = new Map();
  const detailsInflight = new Map();
  const discMap = new Map();
  const discInflight = new Map();
  const statsMap = new Map();
  const statsInflight = new Map();

  function getStoreChat(chatId) {
    if (!window.Store) return null;
    const st = Store.getState();
    return (st.chats || []).find((c) => String(c.id) === String(chatId)) || null;
  }

  async function apiGet(path) {
    if (typeof window._tcChApi === "function") return window._tcChApi(path);
    const res = await fetch(path, { credentials: "include" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

  function buildFallbackDetails(chatId) {
    const c = getStoreChat(chatId) || {};
    const title = c.name || c.title || "Channel";
    const init = c.initials || title.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || "").join("").toUpperCase() || "CH";
    const sharedMedia = [];
    const msgs = Array.isArray(c.messages) ? c.messages : [];
    for (let i = msgs.length - 1; i >= 0 && sharedMedia.length < 30; i--) {
      const a = msgs[i] && msgs[i].attachment;
      if (a && (a.type === "photo" || a.type === "video") && a.src) {
        sharedMedia.push({ id: msgs[i].id, type: a.type, src: a.src, createdAt: msgs[i].createdAt || 0 });
      }
    }
    const rawMembers = Array.isArray(c.members) ? c.members : [];
    const subCount = Number(c.subscriberCount || c.membersCount || c.memberCount || rawMembers.length || 1);
    return {
      ok: true,
      _isFallback: true,
      channel: {
        id: c.id || chatId,
        type: c.type || "channel",
        title,
        username: String(c.username || "").replace(/^@/, ""),
        description: c.description || c.bio || "",
        avatarUrl: c.avatarUrl || "",
        avatarColor: c.avatarColor || c.color || "#5fa8d3",
        initials: init,
        isPublic: c.isPublic !== false,
        inviteCode: c.inviteCode || "",
        commentsEnabled: c.commentsEnabled !== false,
        signMessages: Boolean(c.signMessages),
        protectContent: Boolean(c.protectContent),
        reactionsEnabled: c.reactionsEnabled !== false,
        autoDeleteSeconds: Number(c.autoDeleteSeconds || 0),
        welcomeMessage: c.welcomeMessage || "",
        welcomeAttachment: c.welcomeAttachment || null,
        allowedReactions: c.allowedReactions || null,
        maxReactions: Number(c.maxReactions || 11),
        paidReactionsEnabled: Boolean(c.paidReactionsEnabled),
        discussionChatId: Number(c.discussionChatId || 0),
        discussionMembersOnly: Boolean(c.discussionMembersOnly),
        role: c.role || "owner",
        muted: Boolean(c.muted),
        subscriberCount: subCount,
        adminCount: Number(c.adminCount || 1)
      },
      members: rawMembers,
      sharedMedia
    };
  }

  function getDetailsSync(chatId) {
    const k = String(chatId);
    return detailsMap.get(k) || buildFallbackDetails(chatId);
  }

  function refreshDetails(chatId, force = false) {
    const k = String(chatId);
    const now = Date.now();
    if (!force && detailsMap.has(k) && now - (detailsTs.get(k) || 0) < 15000) {
      return Promise.resolve(detailsMap.get(k));
    }
    if (detailsInflight.has(k)) return detailsInflight.get(k);
    const p = apiGet(`/api/chats/${k}/channel-details`).then((d) => {
      if (d && d.channel) {
        d._isFallback = false;
        detailsMap.set(k, d);
        detailsTs.set(k, Date.now());
      }
      return d;
    }).finally(() => { detailsInflight.delete(k); });
    detailsInflight.set(k, p);
    return p;
  }

  function patchChannel(chatId, patch) {
    const k = String(chatId);
    const cur = detailsMap.get(k) || buildFallbackDetails(chatId);
    if (cur && cur.channel) {
      cur.channel = Object.assign({}, cur.channel, patch);
      detailsMap.set(k, cur);
    }
  }

  function getDiscussionSync(chatId) {
    const k = String(chatId);
    if (discMap.has(k)) return discMap.get(k);
    const d = getDetailsSync(chatId);
    return {
      ok: true,
      _isFallback: true,
      channelTitle: (d.channel && d.channel.title) || "Channel",
      linkedGroup: null,
      membersOnly: Boolean(d.channel && d.channel.discussionMembersOnly),
      eligibleGroups: []
    };
  }

  function refreshDiscussion(chatId, force = false) {
    const k = String(chatId);
    if (!force && discMap.has(k)) return Promise.resolve(discMap.get(k));
    if (discInflight.has(k)) return discInflight.get(k);
    const p = apiGet(`/api/chats/${k}/discussion`).then((d) => {
      if (d) { d._isFallback = false; discMap.set(k, d); }
      return d;
    }).finally(() => { discInflight.delete(k); });
    discInflight.set(k, p);
    return p;
  }

  function getAnalyticsSync(chatId) {
    const k = String(chatId);
    if (statsMap.has(k)) return statsMap.get(k);
    const d = getDetailsSync(chatId);
    const ch = d.channel || {};
    const subs = Number(ch.subscriberCount || 1);
    return {
      ok: true,
      _isFallback: true,
      channel: {
        id: ch.id || chatId,
        title: ch.title || "Channel",
        initials: ch.initials || "CH",
        avatarColor: ch.avatarColor || "#5fa8d3",
        avatarUrl: ch.avatarUrl || "",
        paidReactionsEnabled: Boolean(ch.paidReactionsEnabled)
      },
      dateRange: "Last 7 days",
      overview: {
        followers: subs,
        growthDelta: 0,
        growthPct: 0,
        enabledNotificationsPct: 100,
        viewsPerPost: 0,
        sharesPerPost: 0,
        reactionsPerPost: 0,
        totalPosts: 0,
        totalViews: 0,
        totalComments: 0
      },
      growthSeries: [{ label: "Start", fullDate: "Today", total: subs }, { label: "Now", fullDate: "Today", total: subs }],
      joinedLeft: [{ label: "Start", joined: 0, left: 0 }, { label: "Now", joined: 0, left: 0 }],
      notificationsSeries: [{ label: "Start", muted: 0, unmuted: subs }, { label: "Now", muted: 0, unmuted: subs }],
      viewsByHour: { currentLabel: "This week", prevLabel: "Last week", current: new Array(24).fill(0), prev: new Array(24).fill(0) },
      sources: { URL: subs, PM: 0, Search: 0, Groups: 0, Followers: subs },
      recentPosts: []
    };
  }

  function refreshAnalytics(chatId, force = false) {
    const k = String(chatId);
    if (!force && statsMap.has(k)) return Promise.resolve(statsMap.get(k));
    if (statsInflight.has(k)) return statsInflight.get(k);
    const p = apiGet(`/api/chats/${k}/channel-analytics`).then((d) => {
      if (d) { d._isFallback = false; statsMap.set(k, d); }
      return d;
    }).finally(() => { statsInflight.delete(k); });
    statsInflight.set(k, p);
    return p;
  }

  window._tcChCache = {
    getDetailsSync,
    refreshDetails,
    patchChannel,
    getDiscussionSync,
    refreshDiscussion,
    getAnalyticsSync,
    refreshAnalytics,
    prefetchDetails: (chatId) => { refreshDetails(chatId, false).catch(() => {}); },
    prefetchSubscreens: (chatId) => {
      refreshDiscussion(chatId, false).catch(() => {});
      refreshAnalytics(chatId, false).catch(() => {});
    }
  };
})();

/* === TC_WELCOME_GREET_HOOK_V142 === */
(function () {
  if (window._tcWelcomeGreetV142) return;
  window._tcWelcomeGreetV142 = true;

  function showWelcomeBanner(welcome) {
    if (!welcome || (!welcome.text && !(welcome.attachment && welcome.attachment.src))) return;
    const old = document.getElementById("tc-welcome-greet-modal");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "tc-welcome-greet-modal";
    ov.className = "tc-tgch-pop-backdrop tc-wm-greet-ov";
    const escH = (s) => String(s || "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    ov.innerHTML = `
      <div class="tc-wm-greet-card">
        <div class="tc-wm-greet-head">?? Welcome to ${escH(welcome.channelTitle || "Channel")}</div>
        ${welcome.attachment && welcome.attachment.src ? `<img class="tc-tgch-wm-media" src="${escH(welcome.attachment.src)}" alt="" />` : ""}
        ${welcome.text ? `<div class="tc-tgch-wm-txt">${escH(welcome.text)}</div>` : ""}
        <button type="button" class="tc-tgch-green-pill-btn" id="tcWmGreetOk" style="margin-top:14px;">Got it</button>
      </div>
    `;
    ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
    document.body.appendChild(ov);
    ov.querySelector("#tcWmGreetOk").onclick = () => ov.remove();
  }

  window._tcShowChannelWelcome = showWelcomeBanner;

  // Intercept /join responses globally so both Search-join and Invite-join trigger the real Welcome Greeting
  const _origFetch = window.fetch;
  if (typeof _origFetch === "function") {
    window.fetch = async function (input, init) {
      const res = await _origFetch.apply(this, arguments);
      try {
        const url = typeof input === "string" ? input : (input && input.url) || "";
        if (res.ok && /\/api\/chats\/(\d+|invite\/[^/]+)\/join/.test(url)) {
          res.clone().json().then((d) => {
            if (d && d.welcome) setTimeout(() => showWelcomeBanner(d.welcome), 350);
          }).catch(() => {});
        }
      } catch (_) {}
      return res;
    };
  }
})();
