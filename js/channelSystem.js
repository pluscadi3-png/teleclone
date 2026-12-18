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
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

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

    // 4c. Upgrade Subscriber Bottom Bar (SVG Mute + Share + Leave)
    const subBar = document.getElementById("tc-channel-sub-bar");
    if (subBar && isCh && !admin) {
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
        void target.offsetWidth;
        target.classList.add("tc-anim-glide");
        setTimeout(() => target.classList.remove("tc-anim-glide"), 260);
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
        sidebar.style.setProperty("opacity", (0.76 + 0.24 * p).toFixed(3), "important");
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
      const mo = new MutationObserver(() => {
        if (raf) return;
        raf = true;
        requestAnimationFrame(() => {
          raf = false;
          const c = getActiveChat();
          if (c && c.type === "channel") syncEnhancedUI(c);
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
