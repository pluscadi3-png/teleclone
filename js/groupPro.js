(() => {
  "use strict";
  const JWT_KEY = "teleclone_live_jwt";
  const NAME_COLORS = [
    "#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c",
    "#38d9a9", "#4dabf7", "#748ffc", "#da77f2", "#f783ac"
  ];

  function toast(msg) {
    if (window.App && typeof window.App.showToast === "function") window.App.showToast(msg);
  }

  function esc(s) {
    return String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function senderColor(idOrName) {
    const str = String(idOrName || "0");
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return NAME_COLORS[h % NAME_COLORS.length];
  }

  function fmtSlow(sec) {
    const s = Number(sec || 0);
    if (!s) return "";
    if (s >= 60) return Math.round(s / 60) + "m";
    return s + "s";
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

  function isGroupAdmin(chat) {
    return Boolean(chat && chat.type === "group" && (chat.myRole === "owner" || chat.myRole === "admin"));
  }

  function isGroupReadOnly(chat) {
    return Boolean(chat && chat.type === "group" && !isGroupAdmin(chat) && chat.membersCanSend === false);
  }

  // ===== 1. Sync Group Header DP, Restrict Bar, Media Lock & Slow Mode Indicator =====
  function syncGroupUI(chat) {
    const c = chat || getChat();
    const composer = document.getElementById("chat-composer");
    const msgInput = document.getElementById("msg-input");
    const activeView = document.getElementById("active-chat-view");

    if (activeView) {
      activeView.classList.toggle("is-group-view", Boolean(c && c.type === "group"));
    }

    // Group DP in header if set
    if (c && c.type === "group" && c.avatarUrl) {
      const hdrAv = document.getElementById("preview-chat-avatar") || document.querySelector(".chat-header .avatar");
      if (hdrAv) {
        let img = hdrAv.querySelector("img.tc-grp-av-img");
        if (!img) {
          hdrAv.innerHTML = "";
          img = document.createElement("img");
          img.className = "tc-grp-av-img";
          img.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;";
          hdrAv.appendChild(img);
        }
        if (img.getAttribute("src") !== c.avatarUrl) img.src = c.avatarUrl;
      }
    }

    // Hide/show media attach buttons for non-admins when membersCanMedia is OFF
    const hideMedia = Boolean(c && c.type === "group" && !isGroupAdmin(c) && c.membersCanMedia === false);
    ["plus-attach-btn", "attach-btn"].forEach((id) => {
      const b = document.getElementById(id);
      if (!b) return;
      if (hideMedia) {
        if (!b.classList.contains("hidden")) {
          b.classList.add("hidden");
          b.dataset.tcGrpMediaHidden = "1";
        }
      } else if (b.dataset.tcGrpMediaHidden === "1") {
        b.classList.remove("hidden");
        delete b.dataset.tcGrpMediaHidden;
      }
    });

    // Slow mode pill inside composer
    let slowPill = document.getElementById("tc-grp-slow-pill");
    const showSlow = Boolean(c && c.type === "group" && Number(c.slowModeSeconds || 0) > 0 && !isGroupReadOnly(c));
    if (showSlow && composer) {
      if (!slowPill) {
        slowPill = document.createElement("span");
        slowPill.id = "tc-grp-slow-pill";
        slowPill.className = "tc-grp-slow-pill";
        const actionBtn = document.getElementById("composer-action-btn");
        if (actionBtn && actionBtn.parentNode) actionBtn.parentNode.insertBefore(slowPill, actionBtn);
        else composer.appendChild(slowPill);
      }
      slowPill.classList.remove("hidden");
      slowPill.textContent = fmtSlow(c.slowModeSeconds);
      slowPill.title = "Slow mode: " + c.slowModeSeconds + "s between messages";
      if (msgInput && !isGroupAdmin(c)) {
        msgInput.placeholder = "Message (Slow mode: " + fmtSlow(c.slowModeSeconds) + ")";
      }
    } else {
      if (slowPill) slowPill.classList.add("hidden");
      if (msgInput && msgInput.placeholder.includes("Slow mode")) {
        msgInput.placeholder = "Message";
      }
    }

    // Restricted composer banner when membersCanSend is OFF
    let rBar = document.getElementById("tc-group-restrict-bar");
    if (c && isGroupReadOnly(c) && composer && composer.parentNode) {
      if (!rBar) {
        rBar = document.createElement("div");
        rBar.id = "tc-group-restrict-bar";
        rBar.className = "tc-group-restrict-bar";
        composer.parentNode.insertBefore(rBar, composer);
      }
      rBar.classList.remove("hidden");
      rBar.innerHTML = "<span>&#128274; Only admins can send messages in this group</span>";
    } else if (rBar) {
      rBar.classList.add("hidden");
    }

    hideMentionPopup();
  }

  // ===== 2. @Mention Picker for Group Members =====
  let mentionPopup = null;

  function hideMentionPopup() {
    if (mentionPopup) mentionPopup.classList.add("hidden");
  }

  function ensureMentionPopup() {
    if (mentionPopup && document.body.contains(mentionPopup)) return mentionPopup;
    const composer = document.getElementById("chat-composer");
    if (!composer || !composer.parentNode) return null;
    mentionPopup = document.createElement("div");
    mentionPopup.id = "tc-mention-popup";
    mentionPopup.className = "tc-mention-popup hidden";
    composer.parentNode.insertBefore(mentionPopup, composer);
    return mentionPopup;
  }

  function handleMentionInput() {
    const inp = document.getElementById("msg-input");
    const chat = getChat();
    if (!inp || !chat || chat.type !== "group" || !Array.isArray(chat.members) || !chat.members.length) {
      hideMentionPopup();
      return;
    }
    const pos = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
    const before = inp.value.slice(0, pos);
    const m = before.match(/(?:^|\s)@([a-zA-Z0-9_]{0,24})$/);
    if (!m) {
      hideMentionPopup();
      return;
    }
    const q = m[1].toLowerCase();
    const matches = chat.members
      .filter((mem) => {
        const un = String(mem.username || "").replace(/^@/, "").toLowerCase();
        const nm = String(mem.name || "").toLowerCase();
        return !q || un.includes(q) || nm.includes(q);
      })
      .slice(0, 6);

    if (!matches.length) {
      hideMentionPopup();
      return;
    }

    const pop = ensureMentionPopup();
    if (!pop) return;
    pop.innerHTML = matches.map((mem) => {
      const uname = String(mem.username || "").replace(/^@/, "");
      return `
        <button type="button" class="tc-mention-item" data-mention-un="${esc(uname || mem.name)}">
          <div class="tc-cm-av" style="width:28px;height:28px;font-size:11px;background:${esc(mem.color || "#3390ec")}">
            ${mem.avatarUrl ? `<img src="${esc(mem.avatarUrl)}" alt="" />` : esc(mem.initials || "U")}
          </div>
          <div class="tc-mention-meta">
            <span class="tc-mention-name">${esc(mem.name)}</span>
            <span class="tc-mention-un">${uname ? "@" + esc(uname) : ""}</span>
          </div>
        </button>
      `;
    }).join("");
    pop.classList.remove("hidden");

    pop.onclick = (e) => {
      const btn = e.target.closest("[data-mention-un]");
      if (!btn) return;
      const picked = btn.getAttribute("data-mention-un");
      const curPos = inp.selectionStart != null ? inp.selectionStart : inp.value.length;
      const bStr = inp.value.slice(0, curPos);
      const aStr = inp.value.slice(curPos);
      const replaced = bStr.replace(/@([a-zA-Z0-9_]{0,24})$/, "@" + picked + " ");
      inp.value = replaced + aStr;
      inp.focus();
      hideMentionPopup();
    };
  }

  // ===== 3. Member Quick Card (Tap Avatar/Name in Group) =====
  function openMemberQuickCard(chatId, userId) {
    const chat = getChat(chatId);
    if (!chat) return;
    const mem = (chat.members || []).find((m) => String(m.id) === String(userId));
    if (!mem) return;

    const old = document.getElementById("tc-grp-member-card");
    if (old) old.remove();

    const roleLow = String(mem.role || "Member").toLowerCase();
    const isOwner = chat.myRole === "owner";
    const isAdmin = isGroupAdmin(chat);
    const uname = String(mem.username || "").replace(/^@/, "");

    const ov = document.createElement("div");
    ov.id = "tc-grp-member-card";
    ov.className = "tc-ch-overlay";
    ov.innerHTML = `
      <div class="tc-ca-dialog tc-grp-qcard">
        <div class="tc-grp-qtop">
          <div class="tc-mg-av" style="background:${esc(mem.color || "#3390ec")}">
            ${mem.avatarUrl ? `<img src="${esc(mem.avatarUrl)}" alt="" />` : esc(mem.initials || "U")}
          </div>
          <div>
            <div class="tc-ca-title" style="margin-bottom:2px;">${esc(mem.name)}</div>
            <div style="font-size:13px;opacity:0.75;">${uname ? "@" + esc(uname) : ""} &middot; ${esc(mem.role || "Member")}</div>
          </div>
        </div>
        <div class="tc-grp-qbtns">
          <button type="button" class="tc-mg-save" id="tc-q-dm">Send Direct Message</button>
          ${isOwner && roleLow !== "owner" ? `<button type="button" class="tc-mg-btn-sec" id="tc-q-role">${roleLow === "admin" ? "Dismiss Admin" : "Promote to Admin"}</button>` : ""}
          ${isAdmin && roleLow !== "owner" && (isOwner || roleLow !== "admin") ? `<button type="button" class="tc-mg-del-ch" style="margin-top:0;" id="tc-q-kick">Remove from Group</button>` : ""}
          <button type="button" class="tc-ca-btn cancel" id="tc-q-close" style="align-self:flex-end;">Close</button>
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-q-close").onclick = close;
    document.body.appendChild(ov);

    ov.querySelector("#tc-q-dm").onclick = async () => {
      try {
        const res = await apiReq("/api/chats/direct", { method: "POST", body: { targetUserId: Number(mem.id) } });
        close();
        if (res.chat && window.Store) {
          const state = Store.getState();
          const cid = String(res.chat.id);
          if (!Store.getChatById(cid)) {
            state.chats.unshift({ ...res.chat, id: cid, peerUserId: res.chat.peerUserId ? String(res.chat.peerUserId) : null, messages: [] });
          }
          if (window.App && window.App.openChat) window.App.openChat(cid);
        }
      } catch (err) {
        toast(err.message || "Could not open chat");
      }
    };

    const roleBtn = ov.querySelector("#tc-q-role");
    if (roleBtn) {
      roleBtn.onclick = async () => {
        const nextRole = roleLow === "admin" ? "member" : "admin";
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${mem.id}/role`, {
            method: "PUT",
            body: { role: nextRole }
          });
          if (res.chat) {
            chat.members = res.chat.members || chat.members;
            chat.statusText = res.chat.statusText || chat.statusText;
          }
          close();
          toast(nextRole === "admin" ? "Promoted to Admin" : "Admin dismissed");
          if (window.ChatUI) window.ChatUI.renderActiveChat(true);
        } catch (err) {
          toast(err.message || "Failed to update role");
        }
      };
    }

    const kickBtn = ov.querySelector("#tc-q-kick");
    if (kickBtn) {
      kickBtn.onclick = async () => {
        try {
          const res = await apiReq(`/api/chats/${chat.id}/members/${mem.id}`, { method: "DELETE" });
          if (res.chat) {
            chat.members = res.chat.members || chat.members;
            chat.statusText = res.chat.statusText || chat.statusText;
          }
          close();
          toast("Member removed from group");
          if (window.App) window.App.renderAll();
        } catch (err) {
          toast(err.message || "Failed to remove member");
        }
      };
    }
  }

  // ===== 4. Manage Group Modal (DP, Info, Permissions, Slow Mode, Add Member, Admins) =====
  function openManageModal(chatId) {
    const chat = getChat(chatId);
    if (!chat || chat.type !== "group") return;
    if (!isGroupAdmin(chat)) {
      toast("Only group admins can manage this group");
      return;
    }

    const old = document.getElementById("tc-grp-manage-overlay");
    if (old) old.remove();

    const isOwner = chat.myRole === "owner";
    let pendingAvatarUrl = chat.avatarUrl || "";
    const unameClean = String(chat.username || "").replace(/^@/, "");
    const curSlow = Number(chat.slowModeSeconds || 0);

    const ov = document.createElement("div");
    ov.id = "tc-grp-manage-overlay";
    ov.className = "tc-ch-overlay";

    const renderMembersHtml = (members) => {
      const list = members || [];
      if (!list.length) return '<div class="tc-cm-empty">No members yet</div>';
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
              <div class="tc-mg-m-name">${esc(m.name)} <span class="tc-mg-badge ${roleLow}">${esc(isOwnRow ? "Owner" : isAdmRow ? "Admin" : "Member")}</span></div>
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
          <div class="tc-ch-sheet-title">Manage Group</div>
          <button type="button" class="tc-ch-close" id="tc-gmg-close">&times;</button>
        </div>
        <div class="tc-mg-scroll">
          <div class="tc-mg-av-row">
            <div class="tc-mg-av" id="tc-gmg-av-preview" style="background:${esc(chat.avatarColor || "#3390ec")}">
              ${pendingAvatarUrl ? `<img src="${esc(pendingAvatarUrl)}" alt="" />` : esc(chat.initials || "GR")}
            </div>
            <div>
              <input type="file" id="tc-gmg-av-file" accept="image/*" style="display:none" />
              <button type="button" class="tc-mg-btn-sec" id="tc-gmg-av-btn">Upload Group Photo</button>
              ${unameClean ? `<button type="button" class="tc-mg-btn-sec" id="tc-gmg-copy">Copy @${esc(unameClean)}</button>` : ""}
            </div>
          </div>

          <label class="tc-mg-lbl">Group Name</label>
          <input type="text" class="tc-mg-inp" id="tc-gmg-title" value="${esc(chat.name)}" maxlength="80" />

          <label class="tc-mg-lbl">Public Link (@username, optional)</label>
          <input type="text" class="tc-mg-inp" id="tc-gmg-uname" value="${esc(unameClean)}" placeholder="my_group" maxlength="40" />

          <label class="tc-mg-lbl">Description</label>
          <textarea class="tc-mg-inp" id="tc-gmg-desc" rows="2" maxlength="250">${esc(chat.description || "")}</textarea>

          <div class="tc-mg-sec-title">Permissions</div>
          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-gmg-send" ${chat.membersCanSend !== false ? "checked" : ""} />
            <span>Members can send messages</span>
          </label>
          <label class="tc-mg-chk">
            <input type="checkbox" id="tc-gmg-media" ${chat.membersCanMedia !== false ? "checked" : ""} />
            <span>Members can send photos, videos &amp; files</span>
          </label>

          <label class="tc-mg-lbl">Slow Mode (member cooldown)</label>
          <select class="tc-mg-inp" id="tc-gmg-slow">
            <option value="0" ${curSlow === 0 ? "selected" : ""}>Off</option>
            <option value="10" ${curSlow === 10 ? "selected" : ""}>10 seconds</option>
            <option value="30" ${curSlow === 30 ? "selected" : ""}>30 seconds</option>
            <option value="60" ${curSlow === 60 ? "selected" : ""}>1 minute</option>
            <option value="300" ${curSlow === 300 ? "selected" : ""}>5 minutes</option>
          </select>

          <button type="button" class="tc-mg-save" id="tc-gmg-save">Save Group Settings</button>

          <div class="tc-mg-sec-title">Add Member</div>
          <div class="tc-gmg-add-row">
            <input type="text" class="tc-mg-inp" id="tc-gmg-add-inp" placeholder="@username" />
            <button type="button" class="tc-cm-send" id="tc-gmg-add-btn">Add</button>
          </div>

          <div class="tc-mg-sec-title" id="tc-gmg-mem-hdr">Members (${(chat.members || []).length})</div>
          <div id="tc-gmg-members">${renderMembersHtml(chat.members)}</div>

          ${isOwner ? '<button type="button" class="tc-mg-del-ch" id="tc-gmg-del">Delete Group</button>' : ""}
        </div>
      </div>
    `;

    const close = () => ov.remove();
    ov.addEventListener("click", (e) => { if (e.target === ov) close(); });
    ov.querySelector("#tc-gmg-close").onclick = close;
    document.body.appendChild(ov);

    function applyUpdated(updated) {
      if (!updated) return;
      Object.assign(chat, {
        name: updated.name,
        username: updated.username,
        description: updated.description,
        avatarUrl: updated.avatarUrl || "",
        statusText: updated.statusText,
        members: updated.members || chat.members,
        membersCanSend: updated.membersCanSend !== false,
        membersCanMedia: updated.membersCanMedia !== false,
        slowModeSeconds: Number(updated.slowModeSeconds || 0),
        myRole: updated.myRole || chat.myRole
      });
      if (window.App) window.App.renderAll();
      if (String(Store.getState().activeChatId) === String(chat.id) && window.ChatUI) {
        window.ChatUI.renderActiveChat(true);
      }
      syncGroupUI(chat);
    }

    const avFile = ov.querySelector("#tc-gmg-av-file");
    ov.querySelector("#tc-gmg-av-btn").onclick = () => avFile.click();
    avFile.onchange = async () => {
      const f = avFile.files && avFile.files[0];
      if (!f) return;
      try {
        const fd = new FormData();
        fd.append("file", f, f.name || "group.jpg");
        const up = await apiReq("/api/upload", { method: "POST", body: fd });
        const url = (up.attachment && up.attachment.src) || up.url || "";
        if (!url) throw new Error("Upload failed");
        pendingAvatarUrl = url;
        ov.querySelector("#tc-gmg-av-preview").innerHTML = `<img src="${esc(url)}" alt="" />`;
        toast("Photo uploaded! Tap Save Group Settings.");
      } catch (err) {
        toast(err.message || "Photo upload failed");
      }
    };

    const copyBtn = ov.querySelector("#tc-gmg-copy");
    if (copyBtn) {
      copyBtn.onclick = () => {
        if (navigator.clipboard) navigator.clipboard.writeText("@" + unameClean).catch(() => {});
        toast("Copied @" + unameClean);
      };
    }

    ov.querySelector("#tc-gmg-save").onclick = async () => {
      const btn = ov.querySelector("#tc-gmg-save");
      btn.disabled = true;
      try {
        const res = await apiReq(`/api/chats/${chat.id}/profile`, {
          method: "PUT",
          body: {
            title: ov.querySelector("#tc-gmg-title").value.trim(),
            username: ov.querySelector("#tc-gmg-uname").value.trim(),
            description: ov.querySelector("#tc-gmg-desc").value.trim(),
            avatarUrl: pendingAvatarUrl,
            membersCanSend: ov.querySelector("#tc-gmg-send").checked,
            membersCanMedia: ov.querySelector("#tc-gmg-media").checked,
            slowModeSeconds: Number(ov.querySelector("#tc-gmg-slow").value || 0)
          }
        });
        applyUpdated(res.chat);
        toast("Group settings saved!");
        close();
      } catch (err) {
        btn.disabled = false;
        toast(err.message || "Failed to save group settings");
      }
    };

    const memBox = ov.querySelector("#tc-gmg-members");
    const memHdr = ov.querySelector("#tc-gmg-mem-hdr");

    ov.querySelector("#tc-gmg-add-btn").onclick = async () => {
      const inp = ov.querySelector("#tc-gmg-add-inp");
      const uname = inp.value.trim().replace(/^@/, "");
      if (!uname) return;
      try {
        const res = await apiReq(`/api/chats/${chat.id}/members`, {
          method: "POST",
          body: { username: uname }
        });
        inp.value = "";
        if (res.chat) {
          applyUpdated(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          memHdr.textContent = `Members (${(chat.members || []).length})`;
        }
        toast("@" + uname + " added to group!");
      } catch (err) {
        toast(err.message || "Could not add member");
      }
    };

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
          applyUpdated(res.chat);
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
          applyUpdated(res.chat);
          memBox.innerHTML = renderMembersHtml(chat.members);
          memHdr.textContent = `Members (${(chat.members || []).length})`;
          toast("Member removed");
        } catch (err) {
          toast(err.message || "Failed to remove member");
        }
      }
    });

    const delBtn = ov.querySelector("#tc-gmg-del");
    if (delBtn) {
      delBtn.onclick = () => {
        close();
        if (window.TCChatActions) window.TCChatActions.deleteChat(chat.id);
      };
    }
  }

  // ===== 5. Delegated Event Listeners (Zero Observers) =====
  function bindDelegates() {
    document.addEventListener("input", (e) => {
      if (e.target && e.target.id === "msg-input") handleMentionInput();
    });
    document.addEventListener("click", (e) => {
      if (mentionPopup && !mentionPopup.contains(e.target) && (!e.target || e.target.id !== "msg-input")) {
        hideMentionPopup();
      }
      const trig = e.target && e.target.closest ? e.target.closest("[data-grp-uid]") : null;
      if (trig) {
        e.preventDefault();
        e.stopPropagation();
        const cid = Store && Store.getState().activeChatId;
        const uid = trig.getAttribute("data-grp-uid");
        if (cid && uid) openMemberQuickCard(cid, uid);
      }
    });
  }

  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", bindDelegates);
  } else {
    bindDelegates();
  }

  window.TCGroupPro = {
    syncGroupUI,
    openManageModal,
    openMemberQuickCard,
    isGroupAdmin,
    isGroupReadOnly,
    senderColor
  };
})();
