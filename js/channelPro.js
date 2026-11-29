(() => {
  "use strict";
  const JWT_KEY = "teleclone_live_jwt";
  const silentMap = new Map();

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  async function apiReq(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = "Bearer " + token;
    const isFD = options.body instanceof FormData;
    if (!isFD && options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: isFD ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

  function getChat(chatId) {
    if (!window.Store) return null;
    const id = chatId || Store.getState().activeChatId;
    return id ? Store.getChatById(String(id)) : null;
  }

  function isChannelAdmin(chat) {
    return Boolean(chat && chat.type === "channel" && (chat.myRole === "owner" || chat.myRole === "admin"));
  }

  function isChannelReadOnly(chat) {
    return Boolean(chat && chat.type === "channel" && !isChannelAdmin(chat));
  }

  function isSilentMode(chatId) {
    return Boolean(silentMap.get(String(chatId || "")));
  }

  // ===== 1. Sync Subscriber Mute Bar + Admin Silent Broadcast Button + Header Avatar =====
  function syncChannelUI(chat) {
    const c = chat || getChat();
    const composer = document.getElementById("chat-composer");
    const msgInput = document.getElementById("msg-input");
    const activeView = document.getElementById("active-chat-view");

    if (activeView) {
      activeView.classList.toggle("is-channel-view", Boolean(c && c.type === "channel"));
    }

    // Channel DP in active chat header if avatarUrl is set
    if (c && c.type === "channel" && c.avatarUrl) {
      const hdrAv = document.getElementById("preview-chat-avatar") || document.querySelector(".chat-header .avatar");
      if (hdrAv) {
        let img = hdrAv.querySelector("img.tc-ch-av-img");
        if (!img) {
          hdrAv.innerHTML = "";
          img = document.createElement("img");
          img.className = "tc-ch-av-img";
          img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;";
          hdrAv.appendChild(img);
        }
        if (img.getAttribute("src") !== c.avatarUrl) img.src = c.avatarUrl;
      }
    }

    // Admin Silent Broadcast toggle inside composer
    let silentBtn = document.getElementById("tc-ch-silent-btn");
    if (c && isChannelAdmin(c) && composer) {
      if (!silentBtn) {
        silentBtn = document.createElement("button");
        silentBtn.type = "button";
        silentBtn.id = "tc-ch-silent-btn";
        silentBtn.className = "icon-btn tc-ch-silent-btn";
        const actionBtn = document.getElementById("composer-action-btn");
        if (actionBtn && actionBtn.parentNode) actionBtn.parentNode.insertBefore(silentBtn, actionBtn);
        else composer.appendChild(silentBtn);
        silentBtn.onclick = () => {
          const cur = getChat();
          if (!cur) return;
          const next = !isSilentMode(cur.id);
          silentMap.set(String(cur.id), next);
          syncChannelUI(cur);
          toast(next ? "Silent broadcast ON (subscribers won't get sound)" : "Broadcast with sound ON");
        };
      }
      const isSil = isSilentMode(c.id);
      silentBtn.classList.remove("hidden");
      silentBtn.classList.toggle("is-silent", isSil);
      silentBtn.title = isSil ? "Broadcast silently" : "Broadcast with sound";
      silentBtn.innerHTML = isSil ? "&#128277;" : "&#128276;";
      if (msgInput) msgInput.placeholder = isSil ? "Silent broadcast..." : "Broadcast a message...";
    } else {
      if (silentBtn) silentBtn.classList.add("hidden");
      if (msgInput && (!c || c.type !== "channel")) {
        if (msgInput.placeholder.includes("broadcast") || msgInput.placeholder.includes("Broadcast")) {
          msgInput.placeholder = "Message";
        }
      }
    }

    // Subscriber Bottom Bar (MUTE / UNMUTE)
    let subBar = document.getElementById("tc-channel-sub-bar");
    if (c && isChannelReadOnly(c) && composer && composer.parentNode) {
      if (!subBar) {
        subBar = document.createElement("div");
        subBar.id = "tc-channel-sub-bar";
        subBar.className = "tc-channel-sub-bar";
        composer.parentNode.insertBefore(subBar, composer);
      }
      subBar.classList.remove("hidden");
      const muted = Boolean(c.muted);
      subBar.innerHTML = `
        <button type="button" class="tc-ch-sub-btn" id="tc-ch-mute-toggle">
          <span>${muted ? "&#128276; UNMUTE" : "&#128277; MUTE"}</span>
        </button>
      `;
      subBar.querySelector("#tc-ch-mute-toggle").onclick = async () => {
        const nextMuted = !Boolean(c.muted);
        try {
          await apiReq(`/api/chats/${c.id}/state`, { method: "PUT", body: { muted: nextMuted } });
          c.muted = nextMuted;
          syncChannelUI(c);
          if (window.App) window.App.renderAll();
          toast(nextMuted ? "Channel muted" : "Channel unmuted");
        } catch (err) {
          toast(err.message || "Failed to update mute");
        }
      };
    } else if (subBar) {
      subBar.classList.add("hidden");
    }
  }

  // ===== 2. Channel Post Comments Drawer =====
  async function openCommentsSheet(chatId, msgId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const msg = (chat.messages || []).find((m) => String(m.id) === String(msgId));

    const old = document.getElementById("tc-ch-comments-overlay");
    if (old) old.remove();

    const ov = document.createElement("div");
    ov.id = "tc-ch-comments-overlay";
    ov.className = "tc-ch-overlay";
    ov.innerHTML = `
      <div class="tc-ch-sheet">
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
        <form class="tc-cm-form" id="tc-cm-form">
          <input type="text" id="tc-cm-input" placeholder="Write a comment..." autocomplete="off" maxlength="1000" />
          <button type="submit" class="tc-cm-send">Send</button>
        </form>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-cm-close").onclick = close;
    document.body.appendChild(ov);

    const listEl = ov.querySelector("#tc-cm-list");
    const inp = ov.querySelector("#tc-cm-input");

    function updatePostCount(cnt) {
      if (msg) msg.commentsCount = cnt;
      const btn = document.querySelector(`.ch-comments-bar[data-ch-comments="${CSS.escape(String(msgId))}"] span:first-child`);
      if (btn) {
        btn.innerHTML = cnt > 0
          ? `&#128172; ${cnt} ${cnt === 1 ? "Comment" : "Comments"}`
          : "&#128172; Leave a comment";
      }
    }

    function renderComments(items) {
      if (!items || !items.length) {
        listEl.innerHTML = '<div class="tc-cm-empty">No comments yet. Be the first to reply!</div>';
        return;
      }
      listEl.innerHTML = items.map((cm) => `
        <div class="tc-cm-item" data-cm-id="${cm.id}">
          <div class="tc-cm-av" style="background:${esc(cm.avatarColor || "#3390ec")}">
            ${cm.avatarUrl ? `<img src="${esc(cm.avatarUrl)}" alt="" />` : esc(cm.initials || "U")}
          </div>
          <div class="tc-cm-body">
            <div class="tc-cm-top">
              <span class="tc-cm-name">${esc(cm.name)}</span>
              <span class="tc-cm-time">${esc(cm.time)}</span>
              ${cm.canDelete ? `<button type="button" class="tc-cm-del" data-del-cm="${cm.id}" title="Delete">&times;</button>` : ""}
            </div>
            <div class="tc-cm-text">${esc(cm.text)}</div>
          </div>
        </div>
      `).join("");
      listEl.scrollTop = listEl.scrollHeight;
    }

    let currentItems = [];
    try {
      const data = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments`);
      currentItems = data.comments || [];
      renderComments(currentItems);
      updatePostCount(currentItems.length);
    } catch (err) {
      listEl.innerHTML = `<div class="tc-cm-empty">${esc(err.message || "Failed to load comments")}</div>`;
    }

    listEl.addEventListener("click", async (e) => {
      const del = e.target.closest("[data-del-cm]");
      if (!del) return;
      const cmId = del.getAttribute("data-del-cm");
      try {
        const res = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments/${cmId}`, { method: "DELETE" });
        currentItems = currentItems.filter((x) => String(x.id) !== String(cmId));
        renderComments(currentItems);
        updatePostCount(res.commentsCount ?? currentItems.length);
      } catch (err) {
        toast(err.message || "Failed to delete comment");
      }
    });

    ov.querySelector("#tc-cm-form").onsubmit = async (e) => {
      e.preventDefault();
      const text = inp.value.trim();
      if (!text) return;
      inp.value = "";
      try {
        const res = await apiReq(`/api/chats/${chat.id}/messages/${msgId}/comments`, {
          method: "POST",
          body: { text }
        });
        if (res.comment) currentItems.push(res.comment);
        renderComments(currentItems);
        updatePostCount(res.commentsCount ?? currentItems.length);
      } catch (err) {
        toast(err.message || "Failed to post comment");
      }
    };
  }

  // ===== 3. Manage Channel Modal (Edit Info, Avatar, Comments/Sign, Admins & Subscribers) =====
  function openManageModal(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type !== "channel") return;
    if (!isChannelAdmin(chat)) {
      toast("Only channel admins can manage this channel");
      return;
    }

    const old = document.getElementById("tc-ch-manage-overlay");
    if (old) old.remove();

    const isOwner = chat.myRole === "owner";
    let pendingAvatarUrl = chat.avatarUrl || "";
    const unameClean = String(chat.username || "").replace(/^@/, "");

    const ov = document.createElement("div");
    ov.id = "tc-ch-manage-overlay";
    ov.className = "tc-ch-overlay";

    const renderMembersHtml = (members) => {
      const list = members || [];
      if (!list.length) return '<div class="tc-cm-empty">No subscribers yet</div>';
      return list.map((m) => {
        const roleLow = String(m.role || "Member").toLowerCase();
        const isOwnRow = roleLow === "owner";
        const isAdmRow = roleLow === "admin";
        return `
          <div class="tc-mg-member" data-uid="${m.id}">
            <div class="tc-cm-av" style="background:${esc(m.color || "#3390ec")}">
              ${m.avatarUrl ? `<img src="${esc(m.avatarUrl)}" alt="" />` : esc(m.initials || "U")}
            </div>
            <div class="tc-mg-m-info">
              <div class="tc-mg-m-name">${esc(m.name)} <span class="tc-mg-badge ${roleLow}">${esc(isOwnRow ? "Owner" : isAdmRow ? "Admin" : "Subscriber")}</span></div>
              <div class="tc-mg-m-sub">${esc(m.username || "")}</div>
            </div>
            ${!isOwnRow ? `
              <div class="tc-mg-m-acts">
                ${isOwner ? `<button type="button" class="tc-mg-mini" data-role-uid="${m.id}" data-next-role="${isAdmRow ? "member" : "admin"}">${isAdmRow ? "Dismiss" : "Admin"}</button>` : ""}
                ${(isOwner || !isAdmRow) ? `<button type="button" class="tc-mg-mini danger" data-kick-uid="${m.id}">Remove</button>` : ""}
              </div>
            ` : ""}
          </div>
        `;
      }).join("");
    };

    ov.innerHTML = `
      <div class="tc-ch-sheet tc-mg-sheet">
        <div class="tc-ch-sheet-hdr">
          <div class="tc-ch-sheet-title">Manage Channel</div>
          <button type="button" class="tc-ch-close" id="tc-mg-close">&times;</button>
        </div>
        <div class="tc-mg-scroll">
          <div class="tc-mg-av-row">
            <div class="tc-mg-av" id="tc-mg-av-preview" style="background:${esc(chat.avatarColor || "#3390ec")}">
              ${pendingAvatarUrl ? `<img src="${esc(pendingAvatarUrl)}" alt="" />` : esc(chat.initials || "CH")}
            </div>
            <div>
              <input type="file" id="tc-mg-av-file" accept="image/*" style="display:none" />
              <button type="button" class="tc-mg-btn-sec" id="tc-mg-av-btn">Upload Channel Photo</button>
              ${unameClean ? `<button type="button" class="tc-mg-btn-sec" id="tc-mg-copy-link">Copy @${esc(unameClean)}</button>` : ""}
            </div>
          </div>

          <label class="tc-mg-lbl">Channel Name</label>
          <input type="text" class="tc-mg-inp" id="tc-mg-title" value="${esc(chat.name)}" maxlength="80" />

          <label class="tc-mg-lbl">Public Link (@username)</label>
          <input type="text" class="tc-mg-inp" id="tc-mg-uname" value="${esc(unameClean)}" placeholder="my_channel" maxlength="40" />

          <label class="tc-mg-lbl">Description</label>
          <textarea class="tc-mg-inp" id="tc-mg-desc" rows="2" maxlength="250">${esc(chat.description || "")}</textarea>

          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-mg-comments" ${chat.commentsEnabled !== false ? "checked" : ""} />
            <span>Enable comments under channel posts</span>
          </label>
          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-mg-sign" ${chat.signMessages ? "checked" : ""} />
            <span>Sign messages (show admin name on posts)</span>
          </label>

          <button type="button" class="tc-mg-save" id="tc-mg-save">Save Changes</button>

          <div class="tc-mg-sec-title">Subscribers (${(chat.members || []).length})</div>
          <div id="tc-mg-members">${renderMembersHtml(chat.members)}</div>

          ${isOwner ? '<button type="button" class="tc-mg-del-ch" id="tc-mg-del-ch">Delete Channel</button>' : ""}
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-mg-close").onclick = close;
    document.body.appendChild(ov);

    const avFile = ov.querySelector("#tc-mg-av-file");
    ov.querySelector("#tc-mg-av-btn").onclick = () => avFile.click();
    avFile.onchange = async () => {
      const f = avFile.files && avFile.files[0];
      if (!f) return;
      try {
        const fd = new FormData();
        fd.append("file", f, f.name || "channel.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const url = (up.attachment && up.attachment.src) || up.url || "";
        if (!url) throw new Error("Upload failed");
        pendingAvatarUrl = url;
        ov.querySelector("#tc-mg-av-preview").innerHTML = `<img src="${esc(url)}" alt="" />`;
        toast("Photo uploaded! Tap Save Changes.");
      } catch (err) {
        toast(err.message || "Photo upload failed");
      }
    };

    const copyBtn = ov.querySelector("#tc-mg-copy-link");
    if (copyBtn) {
      copyBtn.onclick = () => {
        const link = "@" + unameClean;
        if (navigator.clipboard) navigator.clipboard.writeText(link).catch(() => {});
        toast("Copied " + link);
      };
    }

    function applyUpdatedChat(updated) {
      if (!updated) return;
      Object.assign(chat, {
        name: updated.name,
        username: updated.username,
        description: updated.description,
        avatarUrl: updated.avatarUrl || "",
        statusText: updated.statusText,
        members: updated.members || chat.members,
        commentsEnabled: updated.commentsEnabled !== false,
        signMessages: Boolean(updated.signMessages),
        myRole: updated.myRole || chat.myRole
      });
      if (window.App) window.App.renderAll();
      if (String(Store.getState().activeChatId) === String(chat.id) && window.ChatUI) {
        window.ChatUI.renderActiveChat(true);
      }
      syncChannelUI(chat);
    }

    ov.querySelector("#tc-mg-save").onclick = async () => {
      const btn = ov.querySelector("#tc-mg-save");
      btn.disabled = true;
      try {
        const res = await apiReq(`/api/chats/${chat.id}/profile`, {
          method: "PUT",
          body: {
            title: ov.querySelector("#tc-mg-title").value.trim(),
            username: ov.querySelector("#tc-mg-uname").value.trim(),
            description: ov.querySelector("#tc-mg-desc").value.trim(),
            avatarUrl: pendingAvatarUrl,
            commentsEnabled: ov.querySelector("#tc-mg-comments").checked,
            signMessages: ov.querySelector("#tc-mg-sign").checked
          }
        });
        applyUpdatedChat(res.chat);
        toast("Channel updated!");
        close();
      } catch (err) {
        btn.disabled = false;
        toast(err.message || "Failed to update channel");
      }
    };

    const memBox = ov.querySelector("#tc-mg-members");
    memBox.addEventListener("click", async (e) => {
      const roleBtn = e.target.closest("[data-role-uid]");
      if (roleBtn) {
        const uid = roleBtn.getAttribute("data-role-uid");
        const nextRole = roleBtn.getAttribute("data-next-role");
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${uid}/role`, {
            method: "PUT",
            body: { role: nextRole }
          });
          applyUpdatedChat(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          toast(nextRole === "admin" ? "Promoted to Admin" : "Admin dismissed");
        } catch (err) {
          toast(err.message || "Failed to update role");
        }
        return;
      }

      const kickBtn = e.target.closest("[data-kick-uid]");
      if (kickBtn) {
        const uid = kickBtn.getAttribute("data-kick-uid");
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${uid}`, { method: "DELETE" });
          applyUpdatedChat(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          ov.querySelector(".tc-mg-sec-title").textContent = `Subscribers (${(chat.members || []).length})`;
          toast("Subscriber removed");
        } catch (err) {
          toast(err.message || "Failed to remove subscriber");
        }
      }
    });

    const delChBtn = ov.querySelector("#tc-mg-del-ch");
    if (delChBtn) {
      delChBtn.onclick = () => {
        close();
        if (window.TCChatActions) window.TCChatActions.deleteChat(chat.id);
      };
    }
  }

  // ===== 4. Delegated Click Handler for Comments & Share Buttons (Zero Observers) =====
  function bindDelegates() {
    document.addEventListener("click", (e) => {
      const cmBtn = e.target && e.target.closest ? e.target.closest("[data-ch-comments]") : null;
      if (cmBtn) {
        e.preventDefault();
        e.stopPropagation();
        const cid = Store && Store.getState().activeChatId;
        const mid = cmBtn.getAttribute("data-ch-comments");
        if (cid && mid) openCommentsSheet(cid, mid);
        return;
      }

      const shareBtn = e.target && e.target.closest ? e.target.closest("[data-ch-share]") : null;
      if (shareBtn) {
        e.preventDefault();
        e.stopPropagation();
        const cid = Store && Store.getState().activeChatId;
        const mid = shareBtn.getAttribute("data-ch-share");
        if (cid && mid) {
          if (window.TCChatEnhancements && typeof window.TCChatEnhancements.openForwardModal === "function") {
            window.TCChatEnhancements.openForwardModal(cid, mid);
          } else {
            const c = getChat(cid);
            const m = c && (c.messages || []).find((x) => String(x.id) === String(mid));
            if (m && m.text && navigator.clipboard) {
              navigator.clipboard.writeText(m.text).catch(() => {});
              toast("Post text copied!");
            }
          }
        }
      }
    });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bindDelegates);
  } else {
    bindDelegates();
  }

  window.TCChannelPro = {
    syncChannelUI,
    openCommentsSheet,
    openManageModal,
    isChannelAdmin,
    isChannelReadOnly,
    isSilentMode
  };
})();
