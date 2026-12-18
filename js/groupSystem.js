(() => {
  "use strict";

  const JWT_KEY = "teleclone_live_jwt";
  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const SVG = {
    users: `<svg ${S}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    settings: `<svg ${S}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
    link: `<svg ${S}><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
    leave: `<svg ${S}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    camera: `<svg ${S}><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
    copy: `<svg ${S}><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    refresh: `<svg ${S}><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    lock: `<svg ${S}><rect x="4" y="11" width="16" height="10" rx="2.5"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`
  };

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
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

  function isGroupAdmin(c) {
    return Boolean(c && c.type === "group" && (c.myRole === "owner" || c.myRole === "admin"));
  }

  function getGroupShareUrl(chat) {
    const base = window.location.origin + window.location.pathname;
    if (chat && chat.isPublic && chat.username) {
      return `${base}?join=${encodeURIComponent(String(chat.username).replace(/^@/, ""))}`;
    }
    return `${base}?join=${encodeURIComponent(chat && chat.inviteCode ? chat.inviteCode : "")}`;
  }

  function copyText(txt, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast(okMsg || "Copied!")).catch(() => toast(txt));
    } else {
      toast(txt);
    }
  }

  function closeModal() {
    const el = document.getElementById("tc-gs-overlay");
    if (el) el.remove();
  }

  function createModal(titleHtml, subText, bodyHtml, tabsHtml) {
    closeModal();
    const ov = document.createElement("div");
    ov.id = "tc-gs-overlay";
    ov.className = "tc-cs-overlay";
    ov.innerHTML = `
      <div class="tc-cs-modal">
        <div class="tc-cs-hdr">
          <div>
            <div class="tc-cs-hdr-title">${titleHtml}</div>
            ${subText ? `<div class="tc-cs-hdr-sub">${esc(subText)}</div>` : ""}
          </div>
          <button type="button" class="tc-cs-close" id="tc-gs-close">&times;</button>
        </div>
        ${tabsHtml || ""}
        <div class="tc-cs-body" id="tc-gs-body">${bodyHtml || ""}</div>
      </div>
    `;
    ov.addEventListener("click", (e) => { if (e.target === ov) closeModal(); });
    ov.querySelector("#tc-gs-close").onclick = closeModal;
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
    syncGroupUI(getActiveChat());
  }

  // ==================== 1. 2-STEP TELEGRAM GROUP CREATION WIZARD ====================
  function openCreateGroupWizard() {
    let state = {
      step: 1,
      name: "",
      description: "",
      avatarUrl: "",
      isPublic: false,
      username: "",
      slowModeSeconds: 0,
      sendMessages: true,
      sendMedia: true,
      addMembers: true
    };

    const ov = createModal(`${SVG.users} New Group`, "Create a Telegram-style group with permissions & invite link", "");
    const body = ov.querySelector("#tc-gs-body");

    function render() {
      if (state.step === 1) {
        body.innerHTML = `
          <div class="tc-cs-av-row">
            <label class="tc-cs-av-pick" style="background:linear-gradient(135deg,#f093fb,#f5576c);" title="Upload Group Photo">
              ${state.avatarUrl ? `<img src="${esc(state.avatarUrl)}" alt="Group DP" />` : SVG.camera}
              <input type="file" id="tc-gw-file" accept="image/*" style="display:none;" />
            </label>
            <div style="flex:1;" class="tc-cs-field">
              <span class="tc-cs-label">Group Name</span>
              <input id="tc-gw-name" class="tc-cs-input" placeholder="e.g. Developers Hub" maxlength="80" value="${esc(state.name)}" />
            </div>
          </div>
          <div class="tc-cs-field">
            <span class="tc-cs-label">Description (Optional)</span>
            <textarea id="tc-gw-desc" class="tc-cs-textarea" placeholder="Group rules or topic..." maxlength="250">${esc(state.description)}</textarea>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-gw-cancel">Cancel</button>
            <button type="button" class="tc-cs-btn primary" id="tc-gw-next">Next: Type & Permissions</button>
          </div>
        `;
        body.querySelector("#tc-gw-cancel").onclick = closeModal;
        body.querySelector("#tc-gw-file").onchange = async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            toast("Uploading group photo...");
            const fd = new FormData();
            fd.append("file", f);
            const up = await api("/api/upload", { method: "POST", body: fd });
            const u = up.url || (up.attachment && up.attachment.src); if (u) { state.avatarUrl = u; render(); }
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-gw-next").onclick = () => {
          state.name = body.querySelector("#tc-gw-name").value.trim();
          state.description = body.querySelector("#tc-gw-desc").value.trim();
          if (!state.name) { toast("Please enter a group name"); return; }
          state.step = 2;
          render();
        };
      } else {
        body.innerHTML = `
          <div class="tc-cs-field">
            <span class="tc-cs-label">Group Type</span>
            <div class="tc-cs-type-grid">
              <button type="button" class="tc-cs-type-card ${!state.isPublic ? "active" : ""}" id="tc-gw-priv">
                <strong>Private Group</strong>
                <small>Join only via invite link</small>
              </button>
              <button type="button" class="tc-cs-type-card ${state.isPublic ? "active" : ""}" id="tc-gw-pub">
                <strong>Public Group</strong>
                <small>Findable via @username</small>
              </button>
            </div>
          </div>
          ${state.isPublic ? `
            <div class="tc-cs-field">
              <span class="tc-cs-label">Public @username</span>
              <input id="tc-gw-user" class="tc-cs-input" placeholder="e.g. dev_group" maxlength="32" value="${esc(state.username)}" />
            </div>
          ` : ""}
          <div class="tc-cs-field">
            <span class="tc-cs-label">Slow Mode</span>
            <select id="tc-gw-slow" class="tc-cs-input">
              <option value="0" ${state.slowModeSeconds === 0 ? "selected" : ""}>Off</option>
              <option value="10" ${state.slowModeSeconds === 10 ? "selected" : ""}>10 seconds</option>
              <option value="30" ${state.slowModeSeconds === 30 ? "selected" : ""}>30 seconds</option>
              <option value="60" ${state.slowModeSeconds === 60 ? "selected" : ""}>1 minute</option>
              <option value="300" ${state.slowModeSeconds === 300 ? "selected" : ""}>5 minutes</option>
            </select>
          </div>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Send Messages</strong><small>Allow members to chat</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gw-sm" ${state.sendMessages ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Send Media</strong><small>Photos, videos & files</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gw-med" ${state.sendMedia ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Add Members</strong><small>Members can invite others</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gw-add" ${state.addMembers ? "checked" : ""} />
          </label>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-gw-back">Back</button>
            <button type="button" class="tc-cs-btn primary" id="tc-gw-create">Create Group</button>
          </div>
        `;
        body.querySelector("#tc-gw-priv").onclick = () => { state.isPublic = false; render(); };
        body.querySelector("#tc-gw-pub").onclick = () => { state.isPublic = true; render(); };
        body.querySelector("#tc-gw-back").onclick = () => { state.step = 1; render(); };
        body.querySelector("#tc-gw-create").onclick = async () => {
          const btn = body.querySelector("#tc-gw-create");
          const uEl = body.querySelector("#tc-gw-user");
          state.username = uEl ? uEl.value.trim().replace(/^@+/, "") : "";
          state.slowModeSeconds = Number(body.querySelector("#tc-gw-slow").value || 0);
          state.sendMessages = body.querySelector("#tc-gw-sm").checked;
          state.sendMedia = body.querySelector("#tc-gw-med").checked;
          state.addMembers = body.querySelector("#tc-gw-add").checked;
          if (state.isPublic && !state.username) {
            toast("Enter a @username or switch to Private Group");
            return;
          }
          btn.disabled = true;
          btn.textContent = "Creating...";
          try {
            const res = await api("/api/chats/group", {
              method: "POST",
              body: {
                name: state.name,
                description: state.description,
                memberIds: [],
                username: state.isPublic ? state.username : "",
                avatarUrl: state.avatarUrl,
                isPublic: state.isPublic,
                slowModeSeconds: state.slowModeSeconds,
                permissions: {
                  sendMessages: state.sendMessages,
                  sendMedia: state.sendMedia,
                  addMembers: state.addMembers
                }
              }
            });
            closeModal();
            if (res.chat) {
              patchChatInStore(res.chat);
              if (window.App && typeof window.App.openChat === "function") {
                window.App.openChat(String(res.chat.id));
              }
              toast("Group created!");
            }
          } catch (err) {
            btn.disabled = false;
            btn.textContent = "Create Group";
            toast(err.message || "Failed to create group");
          }
        };
      }
    }
    render();
  }

  // ==================== 2. 4-TAB MANAGE GROUP HUB ====================
  function openManageGroupHub(chatId, initialTab = "settings") {
    const chat = getActiveChat(chatId);
    if (!chat || chat.type !== "group") return;
    let activeTab = initialTab;
    let draftAvatar = chat.avatarUrl || "";
    let draftPublic = Boolean(chat.isPublic !== undefined ? chat.isPublic : chat.username);

    const tabsHtml = `
      <div class="tc-cs-tabs">
        <button type="button" class="tc-cs-tab" data-tab="settings">Settings</button>
        <button type="button" class="tc-cs-tab" data-tab="links">Type & Link</button>
        <button type="button" class="tc-cs-tab" data-tab="perms">Permissions</button>
        <button type="button" class="tc-cs-tab" data-tab="members">Members</button>
      </div>
    `;
    const ov = createModal(`${SVG.settings} Manage Group`, chat.name, "", tabsHtml);
    const body = ov.querySelector("#tc-gs-body");
    const tabBtns = Array.from(ov.querySelectorAll(".tc-cs-tab"));

    async function renderTab() {
      tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === activeTab));
      const c = getActiveChat(chat.id) || chat;
      const perms = c.permissions || { sendMessages: true, sendMedia: true, addMembers: true };

      if (activeTab === "settings") {
        body.innerHTML = `
          <div class="tc-cs-av-row">
            <label class="tc-cs-av-pick" style="background:linear-gradient(135deg,#f093fb,#f5576c);" title="Change Group Photo">
              ${draftAvatar ? `<img src="${esc(draftAvatar)}" />` : SVG.camera}
              <input type="file" id="tc-gm-file" accept="image/*" style="display:none;" />
            </label>
            <div style="flex:1;" class="tc-cs-field">
              <span class="tc-cs-label">Group Name</span>
              <input id="tc-gm-title" class="tc-cs-input" value="${esc(c.name)}" maxlength="80" />
            </div>
          </div>
          <div class="tc-cs-field">
            <span class="tc-cs-label">Description</span>
            <textarea id="tc-gm-desc" class="tc-cs-textarea" maxlength="250">${esc(c.description || "")}</textarea>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn primary" id="tc-gm-save">Save Info</button>
          </div>
        `;
        body.querySelector("#tc-gm-file").onchange = async (e) => {
          const f = e.target.files && e.target.files[0];
          if (!f) return;
          try {
            const fd = new FormData();
            fd.append("file", f);
            const up = await api("/api/upload", { method: "POST", body: fd });
            const u = up.url || (up.attachment && up.attachment.src); if (u) { draftAvatar = u; renderTab(); }
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-gm-save").onclick = async () => {
          try {
            const res = await api(`/api/chats/${c.id}/profile`, {
              method: "PUT",
              body: {
                title: body.querySelector("#tc-gm-title").value.trim(),
                description: body.querySelector("#tc-gm-desc").value.trim(),
                avatarUrl: draftAvatar
              }
            });
            if (res.chat) patchChatInStore(res.chat);
            toast("Group info saved!");
          } catch (err) { toast(err.message); }
        };
      }

      else if (activeTab === "links") {
        const shareUrl = getGroupShareUrl({ ...c, isPublic: draftPublic });
        body.innerHTML = `
          <div class="tc-cs-type-grid">
            <button type="button" class="tc-cs-type-card ${!draftPublic ? "active" : ""}" id="tc-gl-priv">
              <strong>Private Group</strong><small>Invite link only</small>
            </button>
            <button type="button" class="tc-cs-type-card ${draftPublic ? "active" : ""}" id="tc-gl-pub">
              <strong>Public Group</strong><small>Searchable @username</small>
            </button>
          </div>
          ${draftPublic ? `
            <div class="tc-cs-field">
              <span class="tc-cs-label">Public @username</span>
              <input id="tc-gl-user" class="tc-cs-input" value="${esc(String(c.username || "").replace(/^@/, ""))}" placeholder="group_username" />
            </div>
          ` : ""}
          <div class="tc-cs-field">
            <span class="tc-cs-label">Group Invite Link</span>
            <div class="tc-cs-link-box"><div class="tc-cs-link-url" id="tc-gl-url">${esc(shareUrl)}</div></div>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn secondary" id="tc-gl-copy">${SVG.copy} Copy Link</button>
            <button type="button" class="tc-cs-btn secondary" id="tc-gl-revoke">${SVG.refresh} Revoke</button>
          </div>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn primary" id="tc-gl-save">Save Group Type</button>
          </div>
        `;
        body.querySelector("#tc-gl-priv").onclick = () => { draftPublic = false; renderTab(); };
        body.querySelector("#tc-gl-pub").onclick = () => { draftPublic = true; renderTab(); };
        body.querySelector("#tc-gl-copy").onclick = () => copyText(body.querySelector("#tc-gl-url").textContent, "Group link copied!");
        body.querySelector("#tc-gl-revoke").onclick = async () => {
          try {
            const res = await api(`/api/chats/${c.id}/invite/revoke`, { method: "POST" });
            c.inviteCode = res.inviteCode;
            patchChatInStore(c);
            renderTab();
            toast("Invite link revoked!");
          } catch (err) { toast(err.message); }
        };
        body.querySelector("#tc-gl-save").onclick = async () => {
          const uEl = body.querySelector("#tc-gl-user");
          const uname = uEl ? uEl.value.trim().replace(/^@+/, "") : "";
          if (draftPublic && !uname) { toast("Enter a @username"); return; }
          try {
            const res = await api(`/api/chats/${c.id}/profile`, {
              method: "PUT",
              body: { isPublic: draftPublic, username: draftPublic ? uname : "" }
            });
            if (res.chat) patchChatInStore(res.chat);
            renderTab();
            toast("Group type updated!");
          } catch (err) { toast(err.message); }
        };
      }

      else if (activeTab === "perms") {
        const sm = Number(c.slowModeSeconds || 0);
        body.innerHTML = `
          <div class="tc-cs-field">
            <span class="tc-cs-label">Slow Mode (Cooldown between messages)</span>
            <select id="tc-gp-slow" class="tc-cs-input">
              <option value="0" ${sm === 0 ? "selected" : ""}>Off</option>
              <option value="10" ${sm === 10 ? "selected" : ""}>10 seconds</option>
              <option value="30" ${sm === 30 ? "selected" : ""}>30 seconds</option>
              <option value="60" ${sm === 60 ? "selected" : ""}>1 minute</option>
              <option value="300" ${sm === 300 ? "selected" : ""}>5 minutes</option>
            </select>
          </div>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Send Messages</strong><small>Regular members can send text</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gp-sm" ${perms.sendMessages !== false ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Send Media</strong><small>Regular members can upload files</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gp-med" ${perms.sendMedia !== false ? "checked" : ""} />
          </label>
          <label class="tc-cs-toggle-row">
            <div class="tc-cs-toggle-meta"><strong>Add Members</strong><small>Regular members can add users</small></div>
            <input type="checkbox" class="tc-cs-switch" id="tc-gp-add" ${perms.addMembers !== false ? "checked" : ""} />
          </label>
          <div class="tc-cs-btn-row">
            <button type="button" class="tc-cs-btn primary" id="tc-gp-save">Save Permissions</button>
          </div>
        `;
        body.querySelector("#tc-gp-save").onclick = async () => {
          try {
            const res = await api(`/api/chats/${c.id}/profile`, {
              method: "PUT",
              body: {
                slowModeSeconds: Number(body.querySelector("#tc-gp-slow").value || 0),
                permissions: {
                  sendMessages: body.querySelector("#tc-gp-sm").checked,
                  sendMedia: body.querySelector("#tc-gp-med").checked,
                  addMembers: body.querySelector("#tc-gp-add").checked
                }
              }
            });
            if (res.chat) patchChatInStore(res.chat);
            toast("Group permissions saved!");
          } catch (err) { toast(err.message); }
        };
      }

      else if (activeTab === "members") {
        body.innerHTML = `<div style="text-align:center;color:var(--text-muted);padding:16px;">Loading members...</div>`;
        try {
          const info = await api(`/api/chats/${c.id}/info`);
          const members = info.members || [];
          body.innerHTML = `
            <div class="tc-cs-btn-row">
              <input id="tc-gmb-add-inp" class="tc-cs-input" placeholder="Add member by @username" style="flex:1;" />
              <button type="button" class="tc-cs-btn primary" id="tc-gmb-add-btn" style="flex:0 0 auto;padding:0 14px;">Add</button>
            </div>
            <div class="tc-cs-label">${members.length} ${members.length === 1 ? "Member" : "Members"}</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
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
                      <button type="button" class="tc-cs-mini-btn" data-grole-uid="${m.id}" data-gnext-role="${isAdm ? "member" : "admin"}">${isAdm ? "Demote" : "Make Admin"}</button>
                      <button type="button" class="tc-cs-mini-btn danger" data-gkick-uid="${m.id}">Remove</button>
                    ` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          `;
          body.querySelector("#tc-gmb-add-btn").onclick = async () => {
            const u = body.querySelector("#tc-gmb-add-inp").value.trim();
            if (!u) return;
            try {
              await api(`/api/chats/${c.id}/members`, { method: "POST", body: { username: u } });
              toast("Member added!");
              renderTab();
            } catch (err) { toast(err.message); }
          };
          body.querySelectorAll("[data-grole-uid]").forEach((btn) => {
            btn.onclick = async () => {
              try {
                await api(`/api/chats/${c.id}/members/${btn.dataset.groleUid}/role`, {
                  method: "PUT",
                  body: { role: btn.dataset.gnextRole }
                });
                toast("Role updated!");
                renderTab();
              } catch (err) { toast(err.message); }
            };
          });
          body.querySelectorAll("[data-gkick-uid]").forEach((btn) => {
            btn.onclick = async () => {
              try {
                await api(`/api/chats/${c.id}/members/${btn.dataset.gkickUid}`, { method: "DELETE" });
                toast("Member removed");
                renderTab();
              } catch (err) { toast(err.message); }
            };
          });
        } catch (err) {
          body.innerHTML = `<div style="color:#ef4444;">${esc(err.message)}</div>`;
        }
      }
    }

    tabBtns.forEach((b) => { b.onclick = () => { activeTab = b.dataset.tab; renderTab(); }; });
    renderTab();
  }

  // ==================== 3. LIVE GROUP UI SYNC (HEADER & PERMISSIONS) ====================
  function syncGroupUI(chat) {
    const c = chat || getActiveChat();
    const isGrp = Boolean(c && c.type === "group");
    const admin = isGroupAdmin(c);

    // Header tools for Groups
    const hdrActions = document.querySelector(".chat-header-actions");
    if (hdrActions) {
      let wrap = document.getElementById("tc-grp-hdr-tools");
      if (isGrp) {
        if (!wrap) {
          wrap = document.createElement("div");
          wrap.id = "tc-grp-hdr-tools";
          wrap.style.cssText = "display:inline-flex;align-items:center;gap:2px;";
          hdrActions.insertBefore(wrap, hdrActions.firstChild);
        }
        wrap.innerHTML = `
          ${admin ? `<button type="button" class="tc-ch-hdr-btn" id="tc-grp-hdr-manage" title="Manage Group">${SVG.settings}</button>` : ""}
          <button type="button" class="tc-ch-hdr-btn" id="tc-grp-hdr-link" title="Copy Group Link">${SVG.link}</button>
          ${!admin ? `<button type="button" class="tc-ch-hdr-btn" id="tc-grp-hdr-leave" title="Leave Group">${SVG.leave}</button>` : ""}
        `;
        const mg = wrap.querySelector("#tc-grp-hdr-manage");
        if (mg) mg.onclick = (e) => { e.stopPropagation(); openManageGroupHub(c.id, "settings"); };
        wrap.querySelector("#tc-grp-hdr-link").onclick = (e) => {
          e.stopPropagation();
          copyText(getGroupShareUrl(c), "Group invite link copied!");
        };
        const lv = wrap.querySelector("#tc-grp-hdr-leave");
        if (lv) lv.onclick = async (e) => {
          e.stopPropagation();
          if (!confirm(`Leave "${c.name}"?`)) return;
          try {
            await api(`/api/chats/${c.id}/leave`, { method: "POST" });
            const st = Store.getState();
            if (Array.isArray(st.chats)) {
              st.chats = st.chats.filter((x) => String(x.id) !== String(c.id));
              if (String(st.activeChatId) === String(c.id)) st.activeChatId = null;
            }
            if (window.App) window.App.renderAll();
            toast("Left group");
          } catch (err) { toast(err.message); }
        };
      } else if (wrap) {
        wrap.remove();
      }
    }

    // Group Permissions Enforcement (Lock composer if sendMessages === false for regular members)
    const composer = document.getElementById("chat-composer");
    let lockBar = document.getElementById("tc-grp-lock-bar");
    const perms = (c && c.permissions) || { sendMessages: true, sendMedia: true, addMembers: true };
    const isLocked = isGrp && !admin && perms.sendMessages === false;

    if (isLocked && composer && composer.parentNode) {
      composer.classList.add("hidden");
      if (!lockBar) {
        lockBar = document.createElement("div");
        lockBar.id = "tc-grp-lock-bar";
        lockBar.className = "tc-channel-sub-bar";
        lockBar.style.cssText = "justify-content:center;color:var(--text-muted);font-size:13px;gap:8px;";
        composer.parentNode.insertBefore(lockBar, composer);
      }
      lockBar.classList.remove("hidden");
      lockBar.innerHTML = `${SVG.lock} <span>Sending messages is disabled by group admins</span>`;
    } else {
      if (lockBar) lockBar.classList.add("hidden");
      if (isGrp && composer) {
        composer.classList.remove("hidden");
        const msgInput = document.getElementById("msg-input");
        if (msgInput && c.slowModeSeconds > 0 && !admin) {
          msgInput.placeholder = `Slow mode (${c.slowModeSeconds}s)...`;
        }
      }
    }
  }

  function boot() {
    // Intercept "New Group" triggers to launch 2-Step Group Wizard
    document.addEventListener("click", (e) => {
      const btn = e.target.closest('[data-action="new-group"], [data-live-fab="new-group"]');
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const drawer = document.getElementById("nav-drawer");
      if (drawer) drawer.classList.remove("open");
      const fabMenu = document.getElementById("fab-menu");
      if (fabMenu) fabMenu.classList.add("hidden");
      openCreateGroupWizard();
    }, true);

    // Sync whenever active chat switches
    if (window.TCChannelPro && typeof window.TCChannelPro.syncChannelUI === "function") {
      const prev = window.TCChannelPro.syncChannelUI;
      window.TCChannelPro.syncChannelUI = function (chat) {
        prev(chat);
        syncGroupUI(chat);
      };
    }

    window.TCGroupSystem = { openCreateGroupWizard, openManageGroupHub, syncGroupUI };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
