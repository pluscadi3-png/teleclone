/* =========================================================
   TELEGRAM-STYLE 4-TAB BOTTOM NAVIGATION (LIVE BACKEND)
   Contacts • Profile • Chats (Red Unread Badge) • Settings
   ========================================================= */

(function () {
  const JWT_KEY = "teleclone_live_jwt";
  const $ = (id) => document.getElementById(id);

  const POST_BGS = [
    "linear-gradient(135deg, #667eea, #764ba2)",
    "linear-gradient(135deg, #11998e, #38ef7d)",
    "linear-gradient(135deg, #fc466b, #3f5efb)",
    "linear-gradient(135deg, #f7971e, #ffd200)",
    "linear-gradient(135deg, #0f2027, #203a43, #2c5364)"
  ];

  let activeTab = "chats";
  let profileSubTab = "posts"; // 'posts' | 'archived'
  let cachedContacts = [];
  let cachedProfile = null;
  let cachedPosts = [];

  function esc(str) {
    return window.App ? window.App.escapeHtml(str) : String(str || "");
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  async function api(path, options = {}) {
    const token = localStorage.getItem(JWT_KEY) || "";
    const headers = { ...(options.headers || {}) };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const isFormData = options.body instanceof FormData;
    if (!isFormData && options.body && !headers["Content-Type"]) {
      headers["Content-Type"] = "application/json";
    }

    const res = await fetch(path, {
      method: options.method || "GET",
      headers,
      body: isFormData ? options.body : options.body ? JSON.stringify(options.body) : undefined
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || "Request failed");
    return data;
  }

  function getPhotoPicker() {
    let input = $("profile-photo-file-input");
    if (!input) {
      input = document.createElement("input");
      input.id = "profile-photo-file-input";
      input.type = "file";
      input.accept = "image/*";
      input.style.cssText = "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;";
      document.body.appendChild(input);
    }
    return input;
  }

  // ==================== 1. BUILD BOTTOM BAR (CONTACTS | PROFILE | CHATS | SETTINGS) ====================
  function mountBottomNav() {
    const sidebar = $("sidebar") || document.querySelector(".sidebar");
    if (!sidebar || $("bottom-nav")) return;

    const panel = document.createElement("div");
    panel.id = "sidebar-tab-panel";
    panel.className = "sidebar-tab-panel hidden";
    sidebar.appendChild(panel);

    const nav = document.createElement("nav");
    nav.id = "bottom-nav";
    nav.className = "bottom-nav";
    nav.innerHTML = `
      <button type="button" class="bottom-nav-item active" data-btab="chats">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4a2 2 0 0 0-2 2v17.2a.8.8 0 0 0 1.3.62L6.6 19H20a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2z"/>
          </svg>
          <span id="bottom-chats-badge" class="bottom-nav-badge hidden">0</span>
        </span>
        <span>Chats</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="contacts">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="9.2"/>
            <circle cx="12" cy="9.2" r="3"/>
            <path d="M6.8 18.2a6.4 6.4 0 0 1 10.4 0"/>
          </svg>
        </span>
        <span>Contacts</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="settings">
        <span class="bottom-nav-icon-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 .99-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51.99H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </span>
        <span>Settings</span>
      </button>

      <button type="button" class="bottom-nav-item" data-btab="profile">
        <span class="bottom-nav-icon-wrap">
          <span id="bottom-profile-av" class="bottom-nav-profile-av">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 3.5a3.2 3.2 0 1 1-3.2 3.2A3.2 3.2 0 0 1 12 5.5zm0 14a7.3 7.3 0 0 1-5.6-2.6c.05-1.85 3.74-2.85 5.6-2.85s5.55 1 5.6 2.85A7.3 7.3 0 0 1 12 19.5z"/>
            </svg>
          </span>
        </span>
        <span>Profile</span>
      </button>
    `;
    sidebar.appendChild(nav);

    function syncBottomProfileAv() {
      const avEl = $("bottom-profile-av");
      if (!avEl) return;
      let u = cachedProfile;
      if (!u && window.Store && typeof window.Store.getState === "function") {
        const st = window.Store.getState();
        u = (st.accounts || []).find((a) => a.id === st.activeAccountId) || null;
      }
      if (!u) return;
      const url = u.avatarUrl || "";
      const init = u.initials || (u.name ? u.name.trim()[0].toUpperCase() : "U");
      const col = u.avatarColor || u.color || "var(--accent-color)";
      if (url) {
        if (avEl.dataset.avUrl !== url) {
          avEl.dataset.avUrl = url;
          avEl.style.background = "transparent";
          avEl.innerHTML = `<img src="${esc(url)}" alt="Me" />`;
        }
      } else {
        avEl.dataset.avUrl = "";
        avEl.style.background = col;
        avEl.textContent = init;
      }
    }
    window.__tcSyncBottomProfileAv = syncBottomProfileAv;
    syncBottomProfileAv();
    setTimeout(syncBottomProfileAv, 800);
    setTimeout(syncBottomProfileAv, 2400);
    /* TC_CONTACTS_PREFETCH_V145 */
    setTimeout(() => {
      if (!cachedContacts.length) {
        api("/api/contacts").then((res) => {
          if (Array.isArray(res && res.contacts)) cachedContacts = res.contacts;
        }).catch(() => {});
      }
    }, 900);
    window.addEventListener("tc:user_status", (ev) => {
      const d = ev && ev.detail;
      if (!d || !Array.isArray(cachedContacts) || !cachedContacts.length) return;
      let hit = false;
      cachedContacts.forEach((c) => {
        if (String(c.userId || c.peerUserId || c.id) === String(d.userId)) {
          c.online = !!d.online;
          c.statusText = d.online ? "online" : "last seen recently";
          hit = true;
        }
      });
      if (hit && activeTab === "contacts") renderContactsView(contactsSearchQuery);
    });

    nav.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-btab]");
      if (!btn) return;
      switchTab(btn.dataset.btab);
    });
  }

  // ==================== 2. LIVE RED UNREAD BADGE ====================
  function updateUnreadBadge() {
    const badge = $("bottom-chats-badge");
    if (!badge || !window.Store) return;
    const chats = Store.getState().chats || [];
    const total = chats.reduce((sum, c) => sum + (c.archived ? 0 : Number(c.unreadCount || 0)), 0);
    if (total > 0) {
      badge.textContent = total > 99 ? "99+" : String(total);
      badge.classList.remove("hidden");
    } else {
      badge.classList.add("hidden");
    }
  }

  // ==================== 3. TAB SWITCHER ====================
  function switchTab(tab) {
    activeTab = tab;
    const nav = $("bottom-nav");
    const panel = $("sidebar-tab-panel");
    const storiesBar = $("stories-bar");
    const folderTabs = $("folder-tabs");
    const chatList = $("chat-list");
    const fabBtn = $("fab-btn") || document.querySelector(".fab-btn");
    const fabMenu = $("fab-menu") || document.querySelector(".fab-menu");

    if (nav) {
      nav.querySelectorAll(".bottom-nav-item").forEach((b) => {
        b.classList.toggle("active", b.dataset.btab === tab);
      });
    }

    const isChats = tab === "chats";
    if (storiesBar) storiesBar.classList.toggle("hidden", !isChats);
    if (folderTabs) folderTabs.classList.toggle("hidden", !isChats);
    if (chatList) chatList.classList.toggle("hidden", !isChats);
    if (fabBtn) fabBtn.classList.toggle("hidden", !isChats);
    if (fabMenu) fabMenu.classList.add("hidden");
    if (panel) {
      panel.classList.toggle("hidden", isChats);
      panel.style.display = isChats ? "none" : "";
      if (isChats) panel.innerHTML = "";
    }

    if (tab === "contacts") loadAndRenderContacts();
    else if (tab === "profile") loadAndRenderProfile();
    else if (tab === "settings") renderInlineSettings();
  }

  // ==================== 4. PROFILE TAB (SET PHOTO, EDIT INFO, SETTINGS, POSTS & ARCHIVED POSTS) ====================
  async function loadAndRenderProfile() {
    const panel = $("sidebar-tab-panel");
    if (!panel) return;
    panel.innerHTML = `<div style="padding:24px;text-align:center;color:var(--text-secondary);">Loading profile...</div>`;

    try {
      const [meRes, postsRes] = await Promise.all([api("/api/auth/me"), api("/api/profile/posts")]);
      cachedProfile = meRes.user;
      cachedPosts = postsRes.posts || [];
      syncAccountInStore(cachedProfile);
    } catch {
      const acc = Store.getActiveAccount();
      cachedProfile = {
        name: acc.name,
        username: acc.username,
        phone: acc.phone,
        bio: acc.bio || "",
        initials: acc.initials,
        avatarColor: acc.color,
        avatarUrl: acc.avatarUrl || ""
      };
      cachedPosts = [];
    }
    renderProfileView();
  }

  function syncAccountInStore(user) {
    if (!user || !window.Store) return;
    const acc = Store.getActiveAccount();
    if (!acc) return;
    acc.name = user.name;
    acc.username = user.username;
    acc.phone = user.phone;
    acc.bio = user.bio || "";
    acc.initials = user.initials;
    acc.color = user.avatarColor || acc.color;
    acc.avatarUrl = user.avatarUrl || "";
    if (typeof window.__tcSyncBottomProfileAv === "function") window.__tcSyncBottomProfileAv();
    if (window.App) window.App.renderAll();
  }

  function renderProfileView() {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "profile" || !cachedProfile) return;

    const u = cachedProfile;
    const activePosts = cachedPosts.filter((p) => !p.archived);
    const archivedPosts = cachedPosts.filter((p) => p.archived);
    const visiblePosts = profileSubTab === "posts" ? activePosts : archivedPosts;

    panel.innerHTML = `
      <div class="profile-hero-box">
        <div id="prof-avatar-trigger" class="profile-avatar-xl" style="background:${u.avatarColor || "var(--accent-color)"}" title="Click to change photo">
          ${u.avatarUrl ? `<img src="${esc(u.avatarUrl)}" alt="Profile Photo" />` : esc(u.initials || "U")}
        </div>
        <div class="profile-hero-name">${esc(u.name)}</div>
        <div class="profile-hero-status">online</div>
      </div>

      <div class="profile-actions-row">
        <button type="button" id="prof-set-photo-btn" class="profile-action-card">
          <span>📷</span>
          <span>Set Photo</span>
        </button>
        <button type="button" id="prof-edit-info-btn" class="profile-action-card">
          <span>✏️</span>
          <span>Edit Info</span>
        </button>
        <button type="button" id="prof-settings-btn" class="profile-action-card">
          <span>⚙️</span>
          <span>Settings</span>
        </button>
      </div>

      <div class="profile-info-card">
        <div class="profile-info-row">
          <div class="profile-info-val">${esc(u.phone || "Not set")}</div>
          <div class="profile-info-lbl">Phone Number</div>
        </div>
        <div class="profile-info-row">
          <div class="profile-info-val" style="color:var(--accent-color);">${esc(u.username || "@user")}</div>
          <div class="profile-info-lbl">Username</div>
        </div>
        <div class="profile-info-row">
          <div class="profile-info-val">${esc(u.bio || "Add a few words about yourself")}</div>
          <div class="profile-info-lbl">Bio</div>
        </div>
      </div>

      <div class="profile-posts-header">
        <div class="profile-posts-tabs">
          <button type="button" class="profile-post-tab ${profileSubTab === "posts" ? "active" : ""}" data-ptab="posts">
            Posts (${activePosts.length})
          </button>
          <button type="button" class="profile-post-tab ${profileSubTab === "archived" ? "active" : ""}" data-ptab="archived">
            Archived (${archivedPosts.length})
          </button>
        </div>
        <button type="button" id="prof-add-post-btn" class="profile-add-post-btn">➕ Add Post</button>
      </div>

      ${
        visiblePosts.length === 0
          ? `<div class="profile-post-empty">
               <div>${profileSubTab === "posts" ? "No posts yet." : "No archived posts yet."}</div>
               ${
                 profileSubTab === "posts"
                   ? `<button type="button" id="prof-empty-add-post" class="primary-btn" style="width:auto;padding:8px 18px;">➕ Add First Post</button>`
                   : ""
               }
             </div>`
          : `<div id="prof-posts-grid" class="profile-posts-grid">
               ${visiblePosts
                 .map(
                   (p) => `
                 <div class="profile-post-tile" data-open-post="${p.id}" style="background:${p.bg}">
                   ${
                     p.mediaUrl
                       ? `<img src="${esc(p.mediaUrl)}" alt="Post" />`
                       : `<span>${esc(p.caption.slice(0, 48))}</span>`
                   }
                 </div>
               `
                 )
                 .join("")}
             </div>`
      }
    `;

    // Set Photo button & Avatar click
    const triggerPhotoUpload = () => {
      const picker = getPhotoPicker();
      picker.onchange = async (e) => {
        const file = e.target.files?.[0];
        picker.value = "";
        if (!file) return;
        toast("Uploading profile photo...");
        try {
          const fd = new FormData();
          fd.append("file", file, file.name);
          const up = await api("/api/upload", { method: "POST", body: fd });
          const res = await api("/api/profile/photo", {
            method: "PUT",
            body: { avatarUrl: up.attachment?.src || "" }
          });
          if (res && res.user) {
            cachedProfile = res.user;
            syncAccountInStore(res.user);
            renderProfileView();
            toast("Profile photo updated! 📷");
          }
        } catch (err) {
          toast("Upload failed: " + err.message);
        }
      };
      picker.click();
    };

    $("prof-set-photo-btn").onclick = triggerPhotoUpload;
    $("prof-avatar-trigger").onclick = triggerPhotoUpload;

    // Edit Info button
    $("prof-edit-info-btn").onclick = openEditInfoModal;

    // Settings button
    $("prof-settings-btn").onclick = () => {
      if (window.SettingsUI) window.SettingsUI.openSettings("home");
      else switchTab("settings");
    };

    // Add Post button
    $("prof-add-post-btn").onclick = openAddPostModal;
    const emptyAdd = $("prof-empty-add-post");
    if (emptyAdd) emptyAdd.onclick = openAddPostModal;

    // Posts / Archived Posts sub-tabs
    panel.querySelectorAll("[data-ptab]").forEach((btn) => {
      btn.onclick = () => {
        profileSubTab = btn.dataset.ptab;
        renderProfileView();
      };
    });

    // Click any post tile -> View / Archive / Delete
    const grid = $("prof-posts-grid");
    if (grid) {
      grid.addEventListener("click", (e) => {
        const tile = e.target.closest("[data-open-post]");
        if (!tile) return;
        const post = cachedPosts.find((x) => Number(x.id) === Number(tile.dataset.openPost));
        if (post) openPostViewerModal(post);
      });
    }
  }

  function openEditInfoModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body || !cachedProfile) return;

    title.textContent = "Edit Profile Info";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Full Name</label>
        <input id="edit-info-name" class="form-input" type="text" value="${esc(cachedProfile.name)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Username</label>
        <input id="edit-info-user" class="form-input" type="text" value="${esc(cachedProfile.username)}" />
      </div>
      <div class="form-group">
        <label class="form-label">Bio</label>
        <textarea id="edit-info-bio" class="form-textarea" rows="3" placeholder="Write something about yourself...">${esc(cachedProfile.bio || "")}</textarea>
      </div>
      <button id="edit-info-save" class="primary-btn">Save Changes</button>
    `;
    modal.classList.remove("hidden");

    $("edit-info-save").onclick = async () => {
      const btn = $("edit-info-save");
      btn.disabled = true;
      try {
        const res = await api("/api/auth/profile", {
          method: "PUT",
          body: {
            name: $("edit-info-name").value.trim(),
            username: $("edit-info-user").value.trim(),
            bio: $("edit-info-bio").value.trim()
          }
        });
        if (res && res.user) {
          cachedProfile = res.user;
          syncAccountInStore(res.user);
        }
        modal.classList.add("hidden");
        renderProfileView();
        toast("Profile info updated! ✓");
      } catch (err) {
        toast(err.message);
      } finally {
        btn.disabled = false;
      }
    };
  }

  function openAddPostModal() {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    let selectedBg = POST_BGS[0];
    title.textContent = "Add Profile Post";
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Select Photo (Optional)</label>
        <input id="new-post-file" class="form-input" type="file" accept="image/*" />
      </div>
      <div class="form-group">
        <label class="form-label">Caption / Text</label>
        <textarea id="new-post-caption" class="form-textarea" rows="3" placeholder="Write a caption for your post..."></textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Card Background (for text posts)</label>
        <div id="new-post-bgs" style="display:flex;gap:10px;">
          ${POST_BGS.map(
            (g, i) => `<button type="button" data-pbg="${i}" style="width:34px;height:34px;border-radius:50%;background:${g};border:${i === 0 ? "3px solid var(--accent-color)" : "2px solid transparent"};"></button>`
          ).join("")}
        </div>
      </div>
      <button id="new-post-submit" class="primary-btn">Publish Post</button>
    `;
    modal.classList.remove("hidden");

    $("new-post-bgs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-pbg]");
      if (!b) return;
      selectedBg = POST_BGS[Number(b.dataset.pbg)];
      $("new-post-bgs").querySelectorAll("button").forEach((x) => (x.style.border = "2px solid transparent"));
      b.style.border = "3px solid var(--accent-color)";
    });

    $("new-post-submit").onclick = async () => {
      const btn = $("new-post-submit");
      const caption = ($("new-post-caption").value || "").trim();
      const file = $("new-post-file").files?.[0] || null;
      if (!caption && !file) return toast("Please select a photo or enter some text");

      btn.disabled = true;
      btn.textContent = "Publishing...";
      try {
        let mediaUrl = "";
        if (file) {
          const fd = new FormData();
          fd.append("file", file, file.name);
          const up = await api("/api/upload", { method: "POST", body: fd });
          mediaUrl = up.attachment?.src || "";
        }
        await api("/api/profile/posts", {
          method: "POST",
          body: { caption, mediaUrl, bg: selectedBg }
        });
        modal.classList.add("hidden");
        profileSubTab = "posts";
        await loadAndRenderProfile();
        toast("Post published! ✓");
      } catch (err) {
        toast("Failed: " + err.message);
      } finally {
        btn.disabled = false;
        btn.textContent = "Publish Post";
      }
    };
  }

  function openPostViewerModal(post) {
    const modal = $("app-modal");
    const title = $("app-modal-title");
    const body = $("app-modal-body");
    if (!modal || !body) return;

    title.textContent = post.archived ? "Archived Post" : "Profile Post";
    body.innerHTML = `
      ${
        post.mediaUrl
          ? `<img src="${esc(post.mediaUrl)}" alt="Post" style="width:100%;max-height:320px;object-fit:contain;border-radius:12px;background:#000;" />`
          : `<div style="padding:32px 18px;border-radius:14px;background:${post.bg};color:#fff;font-size:18px;font-weight:700;text-align:center;">${esc(post.caption)}</div>`
      }
      ${post.mediaUrl && post.caption ? `<div style="font-size:14px;color:var(--text-primary);">${esc(post.caption)}</div>` : ""}
      <div style="font-size:12px;color:var(--text-secondary);">Posted: ${esc(post.time)}</div>
      <div style="display:flex;gap:8px;">
        <button id="post-toggle-arch" class="secondary-btn">${post.archived ? "📤 Unarchive Post" : "📦 Archive Post"}</button>
        <button id="post-delete-btn" class="danger-btn">🗑️ Delete</button>
      </div>
    `;
    modal.classList.remove("hidden");

    $("post-toggle-arch").onclick = async () => {
      try {
        await api(`/api/profile/posts/${post.id}/archive`, {
          method: "PUT",
          body: { archived: !post.archived }
        });
        modal.classList.add("hidden");
        await loadAndRenderProfile();
        toast(post.archived ? "Post restored to Posts" : "Post moved to Archived Posts 📦");
      } catch (err) {
        toast(err.message);
      }
    };

    $("post-delete-btn").onclick = async () => {
      if (!confirm("Delete this post permanently?")) return;
      try {
        await api(`/api/profile/posts/${post.id}`, { method: "DELETE" });
        modal.classList.add("hidden");
        await loadAndRenderProfile();
        toast("Post deleted");
      } catch (err) {
        toast(err.message);
      }
    };
  }

  // ==================== 5. CONTACTS TAB (TELEGRAM OLED - v120) ====================
  let contactsSortMode = localStorage.getItem("tc_contacts_sort_v1") || "last_seen"; // "last_seen" | "name"
  let contactsFilterChip = "all"; // "all" | "online" | "saved"
  let contactsSearchQuery = "";

  let _contactsReqSeq = 0;
  async function loadAndRenderContacts() {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "contacts") return;
    const reqId = ++_contactsReqSeq;
    if (cachedContacts.length) {
      renderContactsView(contactsSearchQuery);
    } else {
      panel.innerHTML = `<div class="tc-ct-loading">Loading contacts...</div>`;
    }
    try {
      const res = await api("/api/contacts");
      cachedContacts = Array.isArray(res.contacts) ? res.contacts : [];
    } catch {
      cachedContacts = cachedContacts || [];
    }
    if (reqId !== _contactsReqSeq || activeTab !== "contacts") return;
    renderContactsView(contactsSearchQuery);
  }

  function getFilteredSortedContacts(queryText) {
    const q = String(queryText || "").trim().toLowerCase();
    let list = (cachedContacts || []).filter((c) => {
      if (contactsFilterChip === "online" && !c.online) return false;
      if (contactsFilterChip === "saved" && !c.saved) return false;
      if (!q) return true;
      return (
        String(c.name || "").toLowerCase().includes(q) ||
        String(c.originalName || "").toLowerCase().includes(q) ||
        String(c.username || "").toLowerCase().includes(q) ||
        String(c.phone || "").toLowerCase().includes(q)
      );
    });

    list = list.slice().sort((a, b) => {
      if (contactsSortMode === "last_seen") {
        if (Boolean(a.online) !== Boolean(b.online)) return a.online ? -1 : 1;
        if (Boolean(a.saved) !== Boolean(b.saved)) return a.saved ? -1 : 1;
        const tsDiff = Number(b.lastSeenTs || 0) - Number(a.lastSeenTs || 0);
        if (tsDiff !== 0) return tsDiff;
      }
      return String(a.name || "").localeCompare(String(b.name || ""), undefined, { sensitivity: "base" });
    });
    return list;
  }

  function renderContactsRowsHtml(list) {
    if (!list.length) {
      const emptyMsg = contactsSearchQuery
        ? `No contacts match "<b>${esc(contactsSearchQuery)}</b>".`
        : contactsFilterChip === "online"
        ? "No contacts are online right now."
        : "No contacts yet. Tap <b>New Contact</b> above to add someone by <b>@username</b> or phone number.";
      return `<div class="tc-ct-empty">${emptyMsg}</div>`;
    }

    let html = "";
    let lastLetter = "";

    list.forEach((c) => {
      if (contactsSortMode === "name") {
        const ch = (String(c.name || "#").trim().charAt(0) || "#").toUpperCase();
        const letter = /[A-Z]/.test(ch) ? ch : "#";
        if (letter !== lastLetter) {
          lastLetter = letter;
          html += `<div class="tc-ct-alpha">${letter}</div>`;
        }
      }
      const subText = c.online ? "online" : (c.statusText || "last seen recently");
      html += `
        <div class="tc-ct-row" data-open-dm="${c.id}">
          <div class="tc-ct-av-wrap">
            <div class="tc-ct-av" style="background:${esc(c.color || "linear-gradient(135deg,#6366f1,#3b82f6)")};">
              ${
                c.avatarUrl
                  ? `<img src="${esc(c.avatarUrl)}" alt="" onerror="this.remove()" />`
                  : `<span>${esc(c.initials || "U")}</span>`
              }
            </div>
            ${c.online ? `<span class="tc-ct-online-dot" title="Online"></span>` : ""}
          </div>
          <div class="tc-ct-meta">
            <div class="tc-ct-name-line">
              <span class="tc-ct-name">${esc(c.name)}</span>
              ${!c.saved ? `<span class="tc-ct-recent-tag">Recent</span>` : ""}
            </div>
            <div class="tc-ct-sub ${c.online ? "online" : ""}">
              <span>${esc(subText)}</span>
              ${c.username ? `<span class="tc-ct-dot">•</span><span class="tc-ct-user">${esc(c.username)}</span>` : ""}
            </div>
          </div>
          <button type="button" class="tc-ct-more-btn" data-ct-more="${c.id}" title="Contact options" aria-label="Contact options">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="12" cy="5.5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="18.5" r="1.7"/></svg>
          </button>
        </div>
      `;
    });

    return html;
  }

  function updateContactsListOnly() {
    const listWrap = $("btab-contacts-list");
    if (!listWrap) return;
    const list = getFilteredSortedContacts(contactsSearchQuery);
    listWrap.innerHTML = renderContactsRowsHtml(list);

    const clearBtn = $("btab-ct-clear-search");
    if (clearBtn) clearBtn.classList.toggle("hidden", !contactsSearchQuery);
  }

  function renderContactsView(filterText) {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "contacts") return;
    if (filterText !== undefined) contactsSearchQuery = String(filterText);

    const totalCount = cachedContacts.length;
    const onlineCount = cachedContacts.filter((c) => c.online).length;
    const savedCount = cachedContacts.filter((c) => c.saved).length;
    const list = getFilteredSortedContacts(contactsSearchQuery);

    panel.innerHTML = `
      <div class="tc-ct-root">
        <div class="tc-ct-header">
          <div class="tc-ct-title-wrap">
            <span class="tc-ct-title">Contacts</span>
            <span class="tc-ct-count-pill">${onlineCount > 0 ? `${onlineCount} online` : `${totalCount}`}</span>
          </div>
          <div class="tc-ct-head-acts">
            <button type="button" id="btab-ct-sort-btn" class="tc-ct-icon-btn" title="${contactsSortMode === "last_seen" ? "Sorted by Last Seen" : "Sorted by Name (A-Z)"}">
              ${
                contactsSortMode === "last_seen"
                  ? `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><polyline points="12 8 12 12 15 14"/></svg>`
                  : `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h10"/><path d="M4 12h7"/><path d="M4 18h4"/><path d="M17 6v12"/><path d="M14 15l3 3 3-3"/></svg>`
              }
            </button>
            <button type="button" id="btab-add-contact-btn" class="tc-ct-add-fab" title="Add New Contact">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          </div>
        </div>

        <div class="tc-ct-search-wrap">
          <svg class="tc-ct-search-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.5" y2="16.5"/></svg>
          <input id="btab-contact-filter" class="tc-ct-search-inp" type="text" placeholder="Search contacts..." value="${esc(contactsSearchQuery)}" autocomplete="off" />
          <button type="button" id="btab-ct-clear-search" class="tc-ct-clear-btn ${contactsSearchQuery ? "" : "hidden"}" aria-label="Clear search">&times;</button>
        </div>

        <div class="tc-ct-chips">
          <button type="button" class="tc-ct-chip ${contactsFilterChip === "all" ? "active" : ""}" data-ct-chip="all">All (${totalCount})</button>
          <button type="button" class="tc-ct-chip ${contactsFilterChip === "online" ? "active" : ""}" data-ct-chip="online">Online (${onlineCount})</button>
          <button type="button" class="tc-ct-chip ${contactsFilterChip === "saved" ? "active" : ""}" data-ct-chip="saved">Saved (${savedCount})</button>
          <span class="tc-ct-sort-lbl">${contactsSortMode === "last_seen" ? "By Last Seen" : "By Name"}</span>
        </div>

        <div class="tc-ct-card tc-ct-actions-card">
          <button type="button" class="tc-ct-act-row" id="btab-ct-new-row">
            <span class="tc-ct-act-ico add">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="16" y1="11" x2="22" y2="11"/></svg>
            </span>
            <span class="tc-ct-act-label">New Contact</span>
          </button>
          <button type="button" class="tc-ct-act-row" id="btab-ct-invite-row">
            <span class="tc-ct-act-ico invite">
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/></svg>
            </span>
            <span class="tc-ct-act-label">Invite Friends</span>
          </button>
        </div>

        <div class="tc-ct-card tc-ct-list-card" id="btab-contacts-list">
          ${renderContactsRowsHtml(list)}
        </div>
      </div>
    `;

    $("btab-add-contact-btn").onclick = () => openAddContactModal();
    $("btab-ct-new-row").onclick = () => openAddContactModal();

    $("btab-ct-sort-btn").onclick = () => {
      contactsSortMode = contactsSortMode === "last_seen" ? "name" : "last_seen";
      localStorage.setItem("tc_contacts_sort_v1", contactsSortMode);
      toast(contactsSortMode === "last_seen" ? "Sorted by Last Seen" : "Sorted by Name (A-Z)");
      renderContactsView(contactsSearchQuery);
    };

    $("btab-ct-invite-row").onclick = async () => {
      const url = window.location.origin;
      const text = `Join me on TeleClone! Fast, private messaging: ${url}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: "TeleClone", text, url });
          return;
        } catch (_) {}
      }
      try {
        await navigator.clipboard.writeText(text);
        toast("Invite link copied to clipboard!");
      } catch (_) {
        toast(`Share link: ${url}`);
      }
    };

    panel.querySelectorAll("[data-ct-chip]").forEach((btn) => {
      btn.onclick = () => {
        contactsFilterChip = btn.dataset.ctChip;
        renderContactsView(contactsSearchQuery);
      };
    });

    const filterInp = $("btab-contact-filter");
    const clearBtn = $("btab-ct-clear-search");
    if (filterInp) {
      filterInp.addEventListener("input", (e) => {
        contactsSearchQuery = e.target.value;
        updateContactsListOnly();
      });
    }
    if (clearBtn) {
      clearBtn.onclick = () => {
        contactsSearchQuery = "";
        if (filterInp) {
          filterInp.value = "";
          filterInp.focus();
        }
        updateContactsListOnly();
      };
    }

    $("btab-contacts-list").addEventListener("click", async (e) => {
      const moreBtn = e.target.closest("[data-ct-more]");
      if (moreBtn) {
        e.stopPropagation();
        const cid = Number(moreBtn.dataset.ctMore);
        const contact = cachedContacts.find((x) => Number(x.id) === cid);
        if (contact) openContactActionSheet(contact);
        return;
      }
      const row = e.target.closest("[data-open-dm]");
      if (!row) return;
      await openDirectChatByUserId(Number(row.dataset.openDm));
    });
  }

  function openContactActionSheet(contact) {
    const old = document.getElementById("tcCtSheetModal");
    if (old) old.remove();
    const ov = document.createElement("div");
    ov.id = "tcCtSheetModal";
    ov.className = "tc-acc-sheet-backdrop";
    ov.innerHTML = `
      <div class="tc-acc-sheet">
        <div class="tc-acc-sheet-head">
          <h4>${esc(contact.name)}</h4>
          <button type="button" class="tc-acc-sheet-x" data-ctx>&times;</button>
        </div>
        <div class="tc-acc-sheet-body">
          <div class="tc-acc-sheet-hint" style="margin-bottom:10px;">
            ${esc(contact.username || "")}${contact.phone ? ` • ${esc(contact.phone)}` : ""}
          </div>
          <div class="tc-acc-opt-list">
            <button type="button" class="tc-acc-opt-btn" id="tcCtActMsg"><span>💬 Send Message</span><span>›</span></button>
            <button type="button" class="tc-acc-opt-btn" id="tcCtActEdit"><span>${contact.saved ? "✏️ Edit Contact Name" : "➕ Save to Contacts"}</span><span>›</span></button>
            ${
              contact.username
                ? `<button type="button" class="tc-acc-opt-btn" id="tcCtActCopyUser"><span>📋 Copy ${esc(contact.username)}</span><span></span></button>`
                : ""
            }
            ${
              contact.saved
                ? `<button type="button" class="tc-acc-opt-btn tc-ct-opt-danger" id="tcCtActDel"><span>🗑️ Remove Contact</span><span></span></button>`
                : ""
            }
          </div>
        </div>
      </div>
    `;
    const closeSheet = () => ov.remove();
    ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
    ov.querySelector("[data-ctx]").onclick = closeSheet;
    document.body.appendChild(ov);

    ov.querySelector("#tcCtActMsg").onclick = async () => {
      closeSheet();
      await openDirectChatByUserId(Number(contact.id));
    };

    ov.querySelector("#tcCtActEdit").onclick = () => {
      closeSheet();
      openAddContactModal(contact);
    };

    const copyBtn = ov.querySelector("#tcCtActCopyUser");
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(contact.username);
          toast(`${contact.username} copied`);
        } catch (_) {
          toast(contact.username);
        }
        closeSheet();
      };
    }

    const delBtn = ov.querySelector("#tcCtActDel");
    if (delBtn) {
      delBtn.onclick = async () => {
        if (!confirm(`Remove ${contact.name} from your contacts?`)) return;
        try {
          await api(`/api/contacts/${contact.id}`, { method: "DELETE" });
          closeSheet();
          toast("Contact removed");
          loadAndRenderContacts();
        } catch (err) {
          toast(err.message || "Could not remove contact");
        }
      };
    }
  }

  function openAddContactModal(editContact = null) {
    const old = document.getElementById("tcCtEditModal");
    if (old) old.remove();
    const isEdit = Boolean(editContact && editContact.id);
    const ov = document.createElement("div");
    ov.id = "tcCtEditModal";
    ov.className = "tc-acc-sheet-backdrop";
    ov.innerHTML = `
      <div class="tc-acc-sheet">
        <div class="tc-acc-sheet-head">
          <h4>${isEdit ? (editContact.saved ? "Edit Contact" : "Save to Contacts") : "New Contact"}</h4>
          <button type="button" class="tc-acc-sheet-x" data-cex>&times;</button>
        </div>
        <div class="tc-acc-sheet-body">
          ${
            isEdit
              ? `<div class="tc-acc-sheet-hint">Saving <b>${esc(editContact.originalName || editContact.name)}</b> (${esc(editContact.username || "")}) to your contacts.</div>`
              : `<div class="tc-acc-sheet-hint">Enter a user's <b>@username</b> or phone number to add them.</div>
                 <input id="add-ct-query" class="tc-acc-sheet-inp" type="text" placeholder="e.g. @ali_raza or +923001234567" />`
          }
          <input id="add-ct-custom" class="tc-acc-sheet-inp" type="text" value="${esc(isEdit ? (editContact.customName || editContact.name || "") : "")}" placeholder="Display Name (optional)" maxlength="64" />
          <div class="tc-acc-sheet-acts">
            <button type="button" class="tc-acc-sbtn primary" id="add-ct-submit">${isEdit ? "Save Changes" : "Save Contact"}</button>
          </div>
        </div>
      </div>
    `;
    const closeSheet = () => ov.remove();
    ov.onclick = (e) => { if (e.target === ov) closeSheet(); };
    ov.querySelector("[data-cex]").onclick = closeSheet;
    document.body.appendChild(ov);

    const focusEl = ov.querySelector(isEdit ? "#add-ct-custom" : "#add-ct-query");
    if (focusEl) setTimeout(() => focusEl.focus(), 40);

    ov.querySelector("#add-ct-submit").onclick = async () => {
      const customName = ov.querySelector("#add-ct-custom").value.trim();
      const payload = isEdit
        ? { userId: Number(editContact.id), customName }
        : { query: ov.querySelector("#add-ct-query").value.trim(), customName };

      if (!isEdit && !payload.query) {
        toast("Enter a @username or phone number");
        return;
      }
      const btn = ov.querySelector("#add-ct-submit");
      btn.disabled = true;
      btn.textContent = "Saving...";
      try {
        await api("/api/contacts", { method: "POST", body: payload });
        closeSheet();
        toast(isEdit ? "Contact updated!" : "Contact saved!");
        loadAndRenderContacts();
      } catch (err) {
        btn.disabled = false;
        btn.textContent = isEdit ? "Save Changes" : "Save Contact";
        toast(err.message || "Could not save contact");
      }
    };
  }

  async function openDirectChatByUserId(userId) {
    try {
      const res = await api("/api/chats/direct", {
        method: "POST",
        body: { targetUserId: userId }
      });
      if (res.chat) {
        const state = Store.getState();
        const cid = String(res.chat.id);
        if (!state.chats.some((c) => String(c.id) === cid)) {
          state.chats.unshift({
            ...res.chat,
            id: cid,
            peerUserId: res.chat.peerUserId ? String(res.chat.peerUserId) : null,
            messages: []
          });
        }
        switchTab("chats");
        if (window.App) {
          window.App.renderAll();
          window.App.openChat(cid);
        }
      }
    } catch (err) {
      toast(err.message);
    }
  }

  // ==================== 6. SETTINGS TAB ====================
  function renderInlineSettings() {
    const panel = $("sidebar-tab-panel");
    if (!panel || activeTab !== "settings") return;

    const acc = Store.getActiveAccount();
    const isDark = (document.documentElement.getAttribute("data-theme") || Store.getState().theme) === "dark";

    panel.innerHTML = `
      <div class="tab-panel-top">
        <span class="tab-panel-title">Settings</span>
      </div>

      <div class="settings-profile-card" data-go-profile="1">
        <div class="avatar avatar-lg" style="background:${acc.color};overflow:hidden;">
          ${acc.avatarUrl ? `<img src="${esc(acc.avatarUrl)}" style="width:100%;height:100%;object-fit:cover;" />` : esc(acc.initials)}
        </div>
        <div class="settings-profile-meta">
          <div class="settings-profile-name">${esc(acc.name)}</div>
          <div class="settings-profile-sub">${esc(acc.phone || "")} • ${esc(acc.username || "")}</div>
        </div>
        <span class="settings-row-arrow">›</span>
      </div>

      <div class="settings-group">
        <button class="settings-row" data-open-set="appearance">
          <div class="settings-row-icon">🎨</div>
          <div class="settings-row-body"><div class="settings-row-title">Chat Settings</div><div class="settings-row-sub">Themes, Wallpapers, Font Size</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="privacy">
          <div class="settings-row-icon">🔒</div>
          <div class="settings-row-body"><div class="settings-row-title">Privacy and Security</div><div class="settings-row-sub">Passcode Lock, 2FA, Last Seen</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="notifications">
          <div class="settings-row-icon">🔔</div>
          <div class="settings-row-body"><div class="settings-row-title">Notifications and Sounds</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="storage">
          <div class="settings-row-icon">💾</div>
          <div class="settings-row-body"><div class="settings-row-title">Data and Storage</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="folders">
          <div class="settings-row-icon">📁</div>
          <div class="settings-row-body"><div class="settings-row-title">Chat Folders</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="devices">
          <div class="settings-row-icon">💻</div>
          <div class="settings-row-body"><div class="settings-row-title">Devices</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <button class="settings-row" data-open-set="wallet">
          <div class="settings-row-icon">💎</div>
          <div class="settings-row-body"><div class="settings-row-title">TON Wallet & Stars</div></div>
          <span class="settings-row-arrow">›</span>
        </button>
        <div class="settings-row">
          <div class="settings-row-icon">🌙</div>
          <div class="settings-row-body"><div class="settings-row-title">Night Mode</div></div>
          <label class="switch">
            <input type="checkbox" id="btab-dark-toggle" ${isDark ? "checked" : ""} />
            <span class="switch-slider"></span>
          </label>
        </div>
      </div>

      <button id="btab-logout-btn" class="danger-btn">🚪 Log Out</button>
    `;

    panel.querySelector("[data-go-profile]")?.addEventListener("click", () => switchTab("profile"));
    panel.querySelectorAll("[data-open-set]").forEach((el) => {
      el.onclick = () => {
        if (window.SettingsUI) window.SettingsUI.openSettings(el.dataset.openSet);
      };
    });

    $("btab-logout-btn").onclick = () => {
      if (!confirm("Log out of TeleClone?")) return;
      localStorage.removeItem(JWT_KEY);
      window.location.reload();
    };
  }

  // ==================== 7. HOOK UNREAD BADGE ====================
  function patchHooks() {
    if (window.App && typeof window.App.renderAll === "function") {
      const origRenderAll = window.App.renderAll;
      window.App.renderAll = function () {
        origRenderAll.apply(this, arguments);
        updateUnreadBadge();
      };
    }
  }

  mountBottomNav();
  patchHooks();
  updateUnreadBadge();
})();