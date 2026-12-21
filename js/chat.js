/* =========================================================
   TELECLONE INTERACTIVE CHAT CONTROLLER (MODULE 2)
   ========================================================= */

(function () {
  const $ = (id) => document.getElementById(id);

  const EMOJIS = [
    "😀", "😂", "😍", "🔥", "👍", "❤️", "🎉", "⚡",
    "🤖", "🚀", "💎", "📌", "😎", "🙏", "👏", "🤔",
    "😅", "🥳", "💯", "✨", "📢", "🔒", "📊", "💻"
  ];

  const els = {
    // Header
    statusEl: $("preview-chat-status"),
    searchToggleBtn: $("chat-search-toggle"),
    callBtn: $("chat-call-btn"),
    moreBtn: $("chat-more-btn"),
    moreMenu: $("chat-more-menu"),
    menuMuteLabel: $("chat-menu-mute-label"),
    // In-chat Search & Pin
    searchBar: $("in-chat-search-bar"),
    searchInput: $("in-chat-search-input"),
    searchCount: $("in-chat-search-count"),
    searchCloseBtn: $("in-chat-search-close"),
    pinnedBar: $("pinned-bar"),
    pinnedBarText: $("pinned-bar-text"),
    unpinBarBtn: $("unpin-bar-btn"),
    // Messages
    messagesContainer: $("messages-container"),
    scrollBottomBtn: $("scroll-bottom-btn"),
    // Reply/Edit Banner
    banner: $("composer-banner"),
    bannerTitle: $("composer-banner-title"),
    bannerText: $("composer-banner-text"),
    bannerClose: $("composer-banner-close"),
    // Popups
    botCmdPopup: $("bot-commands-popup"),
    botCmdList: $("bot-commands-list"),
    emojiPopup: $("emoji-popup"),
    emojiGrid: $("emoji-grid"),
    attachMenu: $("attach-menu"),
    sendOptionsMenu: $("send-options-menu"),
    fileInput: $("chat-file-input"),
    // Composer & Bot Bars
    botStartBar: $("bot-start-bar"),
    botStartBtn: $("bot-start-btn"),
    composer: $("chat-composer"),
    botMenuBtn: $("bot-menu-btn"),
    inputWrap: $("composer-input-wrap"),
    emojiBtn: $("emoji-btn"),
    msgInput: $("msg-input"),
    replyKbToggleBtn: $("reply-kb-toggle-btn"),
    attachBtn: $("attach-btn"),
    recordingBar: $("recording-bar"),
    recTimer: $("rec-timer"),
    recCancelBtn: $("rec-cancel-btn"),
    actionBtn: $("composer-action-btn"),
    botReplyKeyboard: $("bot-reply-keyboard"),
    // Message Context Menu
    msgContextMenu: $("msg-context-menu"),
    msgCtxEdit: $("msg-ctx-edit"),
    // Mini App Modal
    miniAppModal: $("mini-app-modal"),
    miniAppClose: $("mini-app-close")
  };

  // Local Chat State
  let replyingToMsg = null;
  let editingMsgId = null;
  let contextMsgId = null;
  let isRecording = false;
  let recSeconds = 0;
  let recInterval = null;
  let replyKbVisible = true;
  let inChatSearchQuery = "";
  let fileAttachMode = "file";
  let statusResetTimer = null;

  // ==================== HELPERS ====================
  function escapeHtml(str) {
    return window.App
      ? window.App.escapeHtml(str)
      : String(str || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function toast(msg) {
    if (window.App) window.App.showToast(msg);
  }

  function getActiveChat() {
    return Store.getChatById(Store.getState().activeChatId);
  }

  function formatMessageText(rawText) {
    let html = escapeHtml(rawText || "");
    // Code blocks / inline code `...` (tap to copy)
    html = html.replace(/`([^`]+)`/g, '<code class="copyable-code" title="Tap to copy">$1</code>');
    // Bold **...**
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *...*
    html = html.replace(/\*([^*\n]+)\*/g, "<em>$1</em>");
    // Spoiler ||...||
    html = html.replace(/\|\|([^|]+)\|\|/g, '<span class="spoiler" title="Tap to reveal">$1</span>');
    // Clickable Bot Slash Commands (/newbot, /start, etc.)
    html = html.replace(/(^|\s)(\/[a-zA-Z0-9_]+)/g, '$1<span class="bot-cmd-link" data-cmd="$2">$2</span>');
    return html;
  }

  function closeAllPopups() {
    els.moreMenu.classList.add("hidden");
    els.botCmdPopup.classList.add("hidden");
    els.emojiPopup.classList.add("hidden");
    els.attachMenu.classList.add("hidden");
    els.sendOptionsMenu.classList.add("hidden");
    els.msgContextMenu.classList.add("hidden");
  }

  function resetComposerModes() {
    replyingToMsg = null;
    editingMsgId = null;
    els.banner.classList.add("hidden");
  }

  function updateActionButton() {
    const hasText = els.msgInput.value.trim().length > 0;
    if (isRecording || hasText || editingMsgId) {
      els.actionBtn.innerHTML = editingMsgId
        ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
        : '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></svg>';
      els.actionBtn.title = editingMsgId ? "Save edit" : "Send (Right-click for Silent/Schedule)";
    } else {
      els.actionBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>';
      els.actionBtn.title = "Record Voice Note";
    }
  }

  function autoResizeInput() {
    els.msgInput.style.height = "auto";
    els.msgInput.style.height = Math.min(els.msgInput.scrollHeight, 120) + "px";
  }

  function scrollToBottom(instant = false) {
    els.messagesContainer.scrollTo({
      top: els.messagesContainer.scrollHeight,
      behavior: instant ? "auto" : "smooth"
    });
  }

  function setTempStatus(text) {
    if (!els.statusEl) return;
    clearTimeout(statusResetTimer);
    els.statusEl.textContent = text;
    els.statusEl.style.color = "var(--accent-color)";
    statusResetTimer = setTimeout(() => {
      const chat = getActiveChat();
      if (chat) {
        const isBotChat = Boolean(chat.isBot || chat.type === "bot");
    const isGroupChat = chat.type === "group";
    const isChannelChat = chat.type === "channel";
    const hideCalls = isBotChat || isGroupChat || isChannelChat;
    els.statusEl.textContent = isBotChat ? "bot" : (chat.statusText || "online");
    if (els.callBtn) els.callBtn.style.display = hideCalls ? "none" : "";
    const _hdrVidBtn = document.getElementById("chat-video-call-btn");
    if (_hdrVidBtn) _hdrVidBtn.style.display = hideCalls ? "none" : "";

    const _wsEl = document.querySelector(".chat-workspace") || document.getElementById("app");
    if (_wsEl) {
      _wsEl.classList.toggle("tc-group-chat-active", isGroupChat);
      _wsEl.classList.toggle("tc-bot-chat-active", isBotChat);
    }

    // Telegram-style subtle muted icon next to title
    const _titleEl = document.getElementById("preview-chat-title");
    if (_titleEl) {
      let _muteIco = _titleEl.querySelector(".tc-hdr-mute-ico");
      if (chat.muted) {
        if (!_muteIco) {
          _muteIco = document.createElement("span");
          _muteIco.className = "tc-hdr-mute-ico";
          _muteIco.title = "Muted";
          _muteIco.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13.73 21a2 2 0 0 1-3.46 0"/><path d="M18.63 13A17.89 17.89 0 0 1 18 8"/><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"/><path d="M18 8a6 6 0 0 0-9.33-5"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
          _titleEl.appendChild(_muteIco);
        }
      } else if (_muteIco) {
        _muteIco.remove();
      }
    }

    // Group quick-slash [/] button inside composer
    const _compWrap = document.getElementById("composer-input-wrap");
    if (_compWrap) {
      let _slashBtn = document.getElementById("tc-group-slash-btn");
      if (!_slashBtn && els.attachBtn) {
        _slashBtn = document.createElement("button");
        _slashBtn.id = "tc-group-slash-btn";
        _slashBtn.type = "button";
        _slashBtn.className = "icon-btn tc-group-slash-btn hidden";
        _slashBtn.title = "Commands";
        _slashBtn.setAttribute("aria-label", "Commands");
        _slashBtn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><line x1="14.5" y1="8" x2="9.5" y2="16"/></svg>';
        _slashBtn.addEventListener("click", () => {
          if (!els.msgInput) return;
          if (!els.msgInput.value.startsWith("/")) els.msgInput.value = "/" + els.msgInput.value;
          els.msgInput.focus();
          els.msgInput.dispatchEvent(new Event("input", { bubbles: true }));
        });
        _compWrap.insertBefore(_slashBtn, els.attachBtn);
      }
      if (_slashBtn) _slashBtn.classList.toggle("hidden", !isGroupChat);
    }
        els.statusEl.style.color = "";
      }
    }, 1800);
  }

  // ==================== RENDERING ====================
  function renderPinnedBar(chat) {
    if (!chat || !chat.pinnedMessageId) {
      els.pinnedBar.classList.add("hidden");
      return;
    }
    const pinnedMsg = (chat.messages || []).find((m) => String(m.id) === String(chat.pinnedMessageId));
    els.pinnedBar.classList.remove("hidden");
    const canUnpin = !(chat.type === "channel" && chat.myRole !== "owner" && chat.myRole !== "admin");
    if (els.unpinBarBtn) els.unpinBarBtn.style.display = canUnpin ? "" : "none";
    if (!pinnedMsg) {
      els.pinnedBarText.textContent = chat.pinnedMessageText || "Pinned message";
      return;
    }
    els.pinnedBarText.textContent =
      pinnedMsg.text || (pinnedMsg.attachment ? `📎 ${pinnedMsg.attachment.name || "Media"}` : "Pinned message");
  }

function renderAttachmentHtml(att, msg) {
    if (!att) return "";
    const srcStr = String(att.src || "");
    const nameStr = String(att.name || "");
    const isUploading = Boolean(att._uploading);
    const ttlSec = msg && msg.ttlSeconds ? Number(msg.ttlSeconds) : 0;
    const expAt = msg && msg.expiresAt ? Number(msg.expiresAt) : 0;
    const isTimed = Boolean(ttlSec > 0 || expAt > 0);
    const fmtTtl = (sec) => {
      const s = Math.max(0, Math.ceil(sec));
      if (s < 60) return s + "s";
      if (s < 3600) return Math.floor(s / 60) + "m";
      return Math.floor(s / 3600) + "h";
    };
    const timedAttrs = isTimed
      ? `data-protected="1" data-msg-id="${escapeHtml(String(msg.id || ""))}" data-chat-id="${escapeHtml(String(msg.chatId || ""))}" data-ttl-sec="${ttlSec}" data-expires-at="${expAt}" data-sender="${escapeHtml(String(msg.sender || "them"))}"`
      : "";
    const timedLabel = expAt
      ? `⏱️ ${fmtTtl((expAt - Date.now()) / 1000)} left`
      : `⏱️ ${fmtTtl(ttlSec)}`;
    const isVideo =
      att.type === "video" ||
      /\.(mp4|mov|m4v|mkv|3gp|avi)(\?.*)?$/i.test(srcStr) ||
      /\.(mp4|mov|m4v|mkv|3gp|avi)$/i.test(nameStr);

    const fmtAttSize = (item) => {
      if (!item) return "";
      if (typeof item.size === "string" && item.size.trim()) return item.size.trim();
      const b = Number(item.sizeBytes || item.size || 0);
      if (!Number.isFinite(b) || b <= 0) return "";
      if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + " MB";
      if (b >= 1024) return Math.round(b / 1024) + " KB";
      return b + " B";
    };

    if (att.type === "album" && Array.isArray(att.items) && att.items.length > 0) {
      const items = att.items.slice(0, 10);
      const count = items.length;
      const rowLayouts = {
        1: [1],
        2: [2],
        3: [1, 2],
        4: [2, 2],
        5: [2, 3],
        6: [3, 3],
        7: [2, 3, 2],
        8: [2, 3, 3],
        9: [3, 3, 3],
        10: [3, 4, 3]
      };
      const pattern = rowLayouts[count] || [3, 3, 4];
      let ptr = 0;
      const rowsHtml = pattern
        .map((cols) => {
          const slice = items.slice(ptr, ptr + cols);
          ptr += cols;
          const tilesHtml = slice
            .map((it, idxOffset) => {
              const globalIdx = ptr - slice.length + idxOffset;
              const itSrc = String(it.src || "");
              const itName = String(it.name || (it.type === "video" ? "video.mp4" : "photo.jpg"));
              const itIsVid =
                it.type === "video" ||
                /\.(mp4|mov|m4v|mkv|3gp|avi|webm)(\?.*)?$/i.test(itSrc) ||
                /\.(mp4|mov|m4v|mkv|3gp|avi|webm)$/i.test(itName);
              if (itIsVid) {
                return `
                  <div class="tc-album-tile msg-media-wrap msg-video-wrap" data-media-type="video" data-media-src="${escapeHtml(itSrc)}" data-media-name="${escapeHtml(itName)}" data-album-idx="${globalIdx}">
                    <video src="${escapeHtml(itSrc)}#t=0.1" class="msg-media-video tc-album-vid" preload="none" data-tc-lazy-vid="1" playsinline webkit-playsinline muted controlsList="nodownload"></video>
                    <div class="tc-album-center-ctrl">
                      <div class="msg-video-play-badge tc-album-play" aria-label="Play video">&#9654;</div>
                      <button type="button" class="tc-vid-dl-btn tc-album-dl" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" data-dl-size="${escapeHtml(fmtAttSize(it))}" title="Download video" aria-label="Download video">
                        <svg class="tc-dl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>
                      </button>
                    </div>
                    <button type="button" class="tc-album-more-btn" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" data-dl-size="${escapeHtml(fmtAttSize(it))}" title="Download options" aria-label="More">&#8942;</button>
                  </div>
                `;
              }
              return `
                <div class="tc-album-tile msg-media-wrap" data-media-type="photo" data-media-src="${escapeHtml(itSrc)}" data-media-name="${escapeHtml(itName)}" data-album-idx="${globalIdx}">
                  <img src="${escapeHtml(itSrc)}" alt="${escapeHtml(itName)}" class="msg-media-img tc-album-img" loading="lazy" decoding="async" draggable="false" />
                  <button type="button" class="tc-album-more-btn" data-dl-src="${escapeHtml(itSrc)}" data-dl-name="${escapeHtml(itName)}" title="Download" aria-label="More">&#8942;</button>
                </div>
              `;
            })
            .join("");
          return `<div class="tc-album-row tc-album-cols-${cols}">${tilesHtml}</div>`;
        })
        .join("");
      return `<div class="tc-album-grid ${isUploading ? "is-uploading" : ""}">${rowsHtml}</div>`;
    }

    if (att.type === "photo" && att.src) {
      return `
        <div class="msg-media-wrap ${isUploading ? "is-uploading" : ""} ${isTimed ? "is-timed-protected" : ""}" data-media-type="photo" data-media-src="${escapeHtml(att.src)}" data-media-name="${escapeHtml(att.name || "photo.jpg")}" ${timedAttrs}>
          <img src="${escapeHtml(att.src)}" alt="${escapeHtml(att.name || "Photo")}" class="msg-media-img" loading="lazy" decoding="async" draggable="false" />
          ${
            isUploading
              ? '<div class="msg-upload-overlay"><div class="msg-upload-spinner"></div></div>'
              : isTimed
              ? `<div class="tc-blur-shield"><div class="tc-blur-sparkles"></div><div class="tc-blur-center"><div class="tc-blur-orb"><svg class="tc-blur-ring" viewBox="0 0 60 60" aria-hidden="true"><circle class="tc-blur-ring-bg" cx="30" cy="30" r="27"/><circle class="tc-blur-ring-fg" cx="30" cy="30" r="27"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M9 2h6"/><path d="M12 2v3"/></svg></div><span class="tc-blur-sub">${timedLabel}</span></div></div>`
              : ""
          }
        </div>
      `;
    }
    if (isVideo && att.src) {
      return `
        <div class="msg-media-wrap msg-video-wrap ${isUploading ? "is-uploading" : ""} ${isTimed ? "is-timed-protected" : ""}" data-media-type="video" data-media-src="${escapeHtml(att.src)}" data-media-name="${escapeHtml(att.name || "video.mp4")}" ${timedAttrs}>
          <video src="${escapeHtml(att.src)}#t=0.1" class="msg-media-video" preload="none" data-tc-lazy-vid="1" playsinline webkit-playsinline muted controlsList="nodownload"></video>
          ${
            isUploading
              ? '<div class="msg-upload-overlay"><div class="msg-upload-spinner"></div></div>'
              : isTimed
              ? `<div class="tc-blur-shield"><div class="tc-blur-sparkles"></div><span class="tc-blur-kind">VIDEO</span><div class="tc-blur-center"><div class="tc-blur-orb"><svg class="tc-blur-ring" viewBox="0 0 60 60" aria-hidden="true"><circle class="tc-blur-ring-bg" cx="30" cy="30" r="27"/><circle class="tc-blur-ring-fg" cx="30" cy="30" r="27"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="9 7 19 12 9 17 9 7"/></svg></div><span class="tc-blur-sub">${timedLabel}</span></div></div>`
              : `<div class="msg-video-play-badge" aria-label="Play video">&#9654;</div><button type="button" class="tc-vid-dl-btn tc-vid-dl-pill" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "video.mp4")}" data-dl-size="${escapeHtml(fmtAttSize(att))}" data-dl-dur="${escapeHtml(att.duration || "")}" title="Download video" aria-label="Download video"><span class="tc-vid-dl-icon"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg></span><span class="tc-vid-dl-meta"><span class="tc-vid-dl-dur">${escapeHtml(att.duration || "Video")}</span><span class="tc-vid-dl-size">${escapeHtml(fmtAttSize(att) || "")}</span></span></button><button type="button" class="tc-vid-more-btn" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "video.mp4")}" data-dl-size="${escapeHtml(fmtAttSize(att))}" title="Downloads" aria-label="More">&#8942;</button>`
          }
        </div>
      `;
    }
    if (att.type === "voice") {
      const safeSrc = escapeHtml(att.src || "");
      const seedStr = String(att.src || "") + "|" + String(att.duration || "") + "|" + String((msg && msg.id) || "");
      let h = 2166136261;
      for (let i = 0; i < seedStr.length; i++) {
        h ^= seedStr.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      const barCount = 28;
      let barsHtml = "";
      for (let i = 0; i < barCount; i++) {
        h ^= h << 13;
        h ^= h >>> 17;
        h ^= h << 5;
        const n = (h >>> 0) % 100;
        const env = Math.sin(((i + 1) / (barCount + 1)) * Math.PI);
        const pct = Math.max(18, Math.min(96, Math.round(22 + env * 34 + (n / 100) * 44)));
        barsHtml += `<span class="tc-v-bar" style="height:${pct}%"></span>`;
      }
      const playSvg = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" style="margin-left:2px"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>';
      return `
        <div class="msg-voice-card tc-tg-voice ${isUploading ? "is-uploading" : ""}" data-voice-src="${safeSrc}">
          <button class="voice-play-btn" type="button" data-voice-src="${safeSrc}" aria-label="Play voice">
            ${isUploading ? '<span class="msg-upload-mini-spin"></span>' : playSvg}
          </button>
          <div class="tc-v-body">
            <div class="voice-wave" role="slider" aria-label="Voice waveform" tabindex="0">
              <div class="tc-v-bars">${barsHtml}</div>
              <div class="voice-wave-progress"></div>
            </div>
            <div class="tc-v-foot">
              <span class="voice-duration">${escapeHtml(att.duration || "0:01")}</span>
              <span class="tc-v-dot"></span>
              <button class="tc-v-speed" type="button" title="Playback speed">1x</button>
            </div>
          </div>
        </div>
      `;
    }
    if (att.type === "location") {
      return `
        <div class="msg-file-card">
          <div class="msg-file-icon">📍</div>
          <div>
            <div class="msg-file-name">Shared Location</div>
            <div class="msg-file-size">${escapeHtml(att.coords || "Live Pin • Open Map")}</div>
          </div>
        </div>
      `;
    }
    return `
      <div class="msg-file-card ${isUploading ? "is-uploading" : ""}">
        <div class="msg-file-icon">${isUploading ? '<span class="msg-upload-mini-spin"></span>' : "📄"}</div>
        <div style="flex:1;min-width:0;">
          <div class="msg-file-name">${escapeHtml(att.name || "Document.pdf")}</div>
          <div class="msg-file-size">${escapeHtml(isUploading ? "Uploading..." : (att.size || "File"))}</div>
        </div>
        ${
          att.src && !isUploading && !isTimed
            ? `<button type="button" class="msg-file-dl-btn" data-dl-src="${escapeHtml(att.src)}" data-dl-name="${escapeHtml(att.name || "file")}" title="Download">⬇</button>`
            : ""
        }
      </div>
    `;
  }
  function renderPollHtml(msg) {
    if (!msg.poll) return "";

    const totalVotes = msg.poll.options.reduce((sum, o) => sum + o.votes, 0);
    const optionsHtml = msg.poll.options
      .map((opt, idx) => {
        const pct = totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
        const isVoted = msg.poll.myVote === idx;
        return `
          <button class="poll-option-btn ${isVoted ? "voted" : ""}" data-poll-msg="${msg.id}" data-poll-opt="${idx}">
            <span>${isVoted ? "✓ " : ""}${escapeHtml(opt.text)}</span>
            <span style="font-size:12px;opacity:0.8;">${pct}% (${opt.votes})</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="msg-poll-card">
        <div class="poll-question">📊 ${escapeHtml(msg.poll.question)}</div>
        ${optionsHtml}
        <div style="font-size:11.5px;opacity:0.7;margin-top:4px;">${totalVotes} vote${totalVotes === 1 ? "" : "s"}</div>
      </div>
    `;
  }

  function renderReactionsHtml(msg) {
    const entries = Object.entries(msg.reactions || {});
    if (entries.length === 0) return "";
    return `
      <div class="msg-reactions">
        ${entries
          .map(
            ([emoji, info]) => `
            <button class="reaction-chip ${info.mine ? "mine" : ""}" data-react-msg="${msg.id}" data-react-emoji="${emoji}">
              <span>${emoji}</span><span>${info.count}</span>
            </button>
          `
          )
          .join("")}
      </div>
    `;
  }

  function renderInlineKeyboardHtml(msg) {
    if (!Array.isArray(msg.inlineKeyboard) || msg.inlineKeyboard.length === 0) return "";
    return `
      <div class="inline-keyboard">
        ${msg.inlineKeyboard
          .map(
            (row) => `
            <div class="inline-kb-row">
              ${row
                .map(
                  (btn) => `
                  <button class="inline-kb-btn" data-cb-msg="${msg.id}" data-cb-data="${escapeHtml(btn.callback_data || "")}">
                    ${escapeHtml(btn.text)}
                  </button>
                `
                )
                .join("")}
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  function renderBotCommandsList(chat, filter = "") {
    const cmds = (chat.botCommands || []).filter((c) =>
      c.command.toLowerCase().includes(filter.toLowerCase())
    );
    if (cmds.length === 0) {
      els.botCmdPopup.classList.add("hidden");
      return;
    }
    els.botCmdList.innerHTML = cmds
      .map(
        (c) => `
        <button class="bot-cmd-item" data-cmd-pick="${escapeHtml(c.command)}">
          <span class="bot-cmd-name">${escapeHtml(c.command)}</span>
          <span class="bot-cmd-desc">${escapeHtml(c.description)}</span>
        </button>
      `
      )
      .join("");
  }

  function renderReplyKeyboard(chat) {
    const kb = chat.replyKeyboard;
    const hasKb = Array.isArray(kb) && kb.length > 0;
    els.replyKbToggleBtn.classList.toggle("hidden", !hasKb);

    if (!hasKb || !replyKbVisible) {
      els.botReplyKeyboard.classList.add("hidden");
      return;
    }

    els.botReplyKeyboard.classList.remove("hidden");
    els.botReplyKeyboard.innerHTML = kb
      .map(
        (row) => `
        <div class="reply-kb-row">
          ${row.map((label) => `<button class="reply-kb-btn" data-reply-kb="${escapeHtml(label)}">${escapeHtml(label)}</button>`).join("")}
        </div>
      `
      )
      .join("");
  }

  function renderActiveChat(keepScroll = false) {
    const chat = getActiveChat();
    if (!chat) return;

    // Header mute label & status
    els.menuMuteLabel.textContent = chat.muted ? "Unmute Notifications" : "Mute Notifications";
    els.statusEl.style.color = "";
    els.statusEl.textContent = chat.statusText || "online";

    renderPinnedBar(chat);

    // Bot START bar vs Normal Composer
    const needsStart = chat.isBot && chat.botStarted === false && (!chat.messages || chat.messages.length === 0);
    const isChReadOnly = chat.type === "channel" && chat.myRole !== "owner" && chat.myRole !== "admin";
    els.botStartBar.classList.toggle("hidden", !needsStart);
    els.composer.classList.toggle("hidden", needsStart || isChReadOnly);
    if (window.TCChannelPro) window.TCChannelPro.syncChannelUI(chat);

    // Bot Menu button visibility
    const hasBotMenu = chat.isBot && Array.isArray(chat.botCommands) && chat.botCommands.length > 0;
    els.botMenuBtn.classList.toggle("hidden", !hasBotMenu);
    if (hasBotMenu) renderBotCommandsList(chat);

    renderReplyKeyboard(chat);

    // Render Messages
    const msgs = chat.messages || [];
    const searchQ = inChatSearchQuery.trim().toLowerCase();
    let matchCount = 0;

    clearTimeout(window._tcSkelWatchTimer);
    if (msgs.length === 0) {
      /* TC_SKEL_GUARD_V147 */
      if (!chat._messagesLoadFailed && (chat._messagesLoaded === false || (chat._messagesLoaded === undefined && String(chat.id || "").match(/^\d+$/)))) {
        const showAv = chat.type === "group";
        const heights = [108, 72, 66, 118, 66, 98];
        els.messagesContainer.innerHTML = `
          <div class="tc-chat-skeleton-wrap" aria-hidden="true">
            ${heights.map((h, i) => `
              <div class="tc-skel-row">
                ${showAv ? '<div class="tc-skel-avatar"></div>' : ""}
                <div class="tc-skel-bubble" style="height:${h}px;width:${i % 3 === 1 ? "58%" : (i % 2 === 0 ? "68%" : "62%")};"></div>
              </div>
            `).join("")}
          </div>
        `;
        els.searchCount.textContent = "";
        const targetSkelId = String(chat.id);
        window._tcSkelWatchTimer = setTimeout(() => {
          const cur = getActiveChat();
          if (cur && String(cur.id) === targetSkelId && (!cur.messages || cur.messages.length === 0) && els.messagesContainer.querySelector(".tc-chat-skeleton-wrap")) {
            cur._messagesLoadFailed = true;
            renderActiveChat(false);
          }
        }, 4000);
        return;
      }
      if (chat.isBot) {
        els.messagesContainer.innerHTML = `
          <div class="bot-intro-card">
            <div style="font-size:34px;margin-bottom:8px;">🤖</div>
            <h3>What can ${escapeHtml(chat.name)} do?</h3>
            <p>${escapeHtml(chat.description || "Press START below to interact with this bot.")}</p>
          </div>
        `;
      } else {
        if (chat.type === "channel") {
          const isAdm = chat.myRole === "owner" || chat.myRole === "admin";
          els.messagesContainer.innerHTML = `
            <div class="bot-intro-card ch-empty-card">
              <div style="font-size:34px;margin-bottom:8px;">&#128226;</div>
              <h3>${escapeHtml(chat.name)}</h3>
              <p>${escapeHtml(chat.description || (isAdm ? "Channel created. Broadcast your first post below!" : "No posts in this channel yet."))}</p>
            </div>
          `;
        } else {
          els.messagesContainer.innerHTML = `<div class="date-divider">No messages here yet. Say hello!</div>`;
        }
      }
      els.searchCount.textContent = "";
      return;
    }

    /* TC_FAST_APPEND */
    const isChannel = chat.type === "channel";
    const buildMsgRowHtml = (msg) => {
      const isMe = !isChannel && msg.sender === "me";
      const isMatch = searchQ && (msg.text || "").toLowerCase().includes(searchQ);
      if (isMatch) matchCount++;

      const replyHtml = msg.replyTo
        ? `
          <div class="msg-reply-box" data-reply-id="${escapeHtml(String(msg.replyTo.id || ""))}" data-reply-text="${escapeHtml(msg.replyTo.text || "")}" data-reply-author="${escapeHtml(msg.replyTo.author || "")}">
            <span class="msg-reply-author">${escapeHtml(msg.replyTo.author)}</span>
            <span class="msg-reply-snippet">${escapeHtml(msg.replyTo.text)}</span>
          </div>
        `
        : "";

      const fwdInfo = window.TCChatEnhancements
        ? window.TCChatEnhancements.parseForwarded(msg.text)
        : null;
      const forwardHtml = fwdInfo
        ? window.TCChatEnhancements.renderForwardHeader(fwdInfo)
        : "";
      const displayText = fwdInfo ? fwdInfo.body : (msg.text || "");
      const ticks = isMe
        ? msg.status === "sending"
          ? '<span class="msg-tick-sending" title="Sending">&#128338;</span>'
          : msg.status === "failed"
          ? '<span class="msg-tick-failed" title="Failed">&#10071;</span>'
          : msg.status === "read"
          ? "&#10003;&#10003;"
          : "&#10003;"
        : "";

      const _grpColors = ["#ff7675", "#74b9ff", "#55efc4", "#ffeaa7", "#a29bfe", "#fd79a8", "#81ecec", "#fab1a0"];
      const _sidNum = Math.abs(parseInt(String(msg.senderId || "0").replace(/\D/g, ""), 10) || String(msg.senderName || "").length);
      const _senderColor = _grpColors[_sidNum % _grpColors.length];
      const _isGroupIncoming = !isMe && chat.type === "group";
      const _memberMatch = _isGroupIncoming && Array.isArray(chat.members)
        ? chat.members.find((m) => String(m.id || m.userId || "") === String(msg.senderId || ""))
        : null;
      const _avSrc = msg.senderAvatar || (_memberMatch && (_memberMatch.avatarUrl || _memberMatch.avatar_url || _memberMatch.avatar)) || "";
      const _avBg = msg.senderAvatarColor || (_memberMatch && (_memberMatch.avatarColor || _memberMatch.avatar_color)) || _senderColor;
      const _avInitial = escapeHtml((msg.senderName || "U").trim().charAt(0).toUpperCase() || "U");
      const _groupAvatarHtml = _isGroupIncoming
        ? `<button type="button" class="msg-group-avatar" data-sender-uid="${escapeHtml(String(msg.senderId || ""))}" data-sender-name="${escapeHtml(msg.senderName || "")}" data-sender-user="${escapeHtml(String(msg.senderUsername || "").replace(/^@/, ""))}" style="background:${escapeHtml(_avBg)}" title="${escapeHtml(msg.senderName || "")}">
            ${_avSrc ? `<img src="${escapeHtml(_avSrc)}" alt="" loading="lazy" onerror="this.remove()" />` : `<span>${_avInitial}</span>`}
          </button>`
        : "";

      const chAuthorHtml = isChannel
        ? `<div class="ch-post-author">${escapeHtml(chat.name)}</div>`
        : (_isGroupIncoming && msg.senderName ? `<div class="msg-sender-name" style="color:${_senderColor}">${escapeHtml(msg.senderName)}</div>` : "");

      const chViewsHtml = isChannel
        ? `<span class="ch-post-views">&#128065; ${Number(msg.viewsCount || 1)}</span>`
        : "";
      const chSignHtml = isChannel && chat.signMessages && msg.senderName
        ? `<span class="ch-post-sign">${escapeHtml(msg.senderName)},</span>`
        : "";
      const chCommentsHtml = isChannel && chat.commentsEnabled !== false && !String(msg.id).startsWith("temp_")
        ? `<button type="button" class="ch-comments-bar" data-ch-comments="${escapeHtml(String(msg.id))}">
             <span>&#128172; ${Number(msg.commentsCount || 0) > 0 ? (Number(msg.commentsCount) + (Number(msg.commentsCount) === 1 ? " Comment" : " Comments")) : "Leave a comment"}</span>
             <span class="ch-comments-arrow">&rsaquo;</span>
           </button>`
        : "";
      const chShareHtml = isChannel && !String(msg.id).startsWith("temp_")
        ? `<button type="button" class="ch-share-fab" data-ch-share="${escapeHtml(String(msg.id))}" title="Forward">&#8618;</button>`
        : "";

      return `
        <div class="msg-row ${isMe ? "outgoing" : "incoming"} ${_isGroupIncoming ? "group-incoming" : ""} ${isChannel ? "channel-post" : ""} ${isMatch ? "highlight" : ""} ${msg.status === "sending" ? "is-sending" : ""} ${msg.status === "failed" ? "is-failed" : ""}" data-msg-id="${msg.id}">
          ${_groupAvatarHtml}
          <div class="msg-bubble" data-msg-id="${msg.id}">
            ${chAuthorHtml}
            ${forwardHtml}
            ${replyHtml}
            ${renderAttachmentHtml(msg.attachment, msg)}
            ${renderPollHtml(msg)}
            ${displayText ? `<div class="msg-text">${formatMessageText(displayText)}</div>` : ""}
            ${renderReactionsHtml(msg)}
            <div class="msg-meta">
              ${chViewsHtml}
              ${chSignHtml}
              ${chat.pinnedMessageId && String(chat.pinnedMessageId) === String(msg.id) ? '<span class="msg-pinned-ico" title="Pinned">&#128204;</span>' : ""}
              ${msg.silent ? '<span title="Sent silently">&#128277;</span>' : ""}
              ${msg.edited ? "<span>edited</span>" : ""}
              <span>${escapeHtml(msg.time)}</span>
              ${ticks ? `<span>${ticks}</span>` : ""}
            </div>
            ${chCommentsHtml}
          </div>
          ${chShareHtml}
          ${renderInlineKeyboardHtml(msg)}
        </div>
      `;
    };

    // Fast-path: same chat + only new message(s) added at bottom -> append ONLY the new node(s) with ZERO full DOM diff/blink
    const mc = els.messagesContainer;
    const sameChat = mc.dataset.tcChatId === String(chat.id);
    if (sameChat && !searchQ) {
      const domRows = mc.querySelectorAll(":scope > .msg-row[data-msg-id]");
      if (domRows.length > 0 && msgs.length > domRows.length) {
        let prefixOk = true;
        for (let i = 0; i < domRows.length; i++) {
          if (domRows[i].getAttribute("data-msg-id") !== String(msgs[i].id)) {
            prefixOk = false;
            break;
          }
        }
        if (prefixOk) {
          const distFromBottom = mc.scrollHeight - mc.scrollTop - mc.clientHeight;
          const wasNearBottom = distFromBottom < 140;
          const tmp = document.createElement("div");
          const frag = document.createDocumentFragment();
          for (let i = domRows.length; i < msgs.length; i++) {
            tmp.innerHTML = buildMsgRowHtml(msgs[i]);
            const rowEl = tmp.firstElementChild;
            if (rowEl) {
              rowEl.dataset.tcRawHtml = rowEl.innerHTML;
              frag.appendChild(rowEl);
            }
          }
          mc.appendChild(frag);
          const lastNew = msgs[msgs.length - 1];
          if (!keepScroll && (wasNearBottom || (lastNew && lastNew.sender === "me"))) {
            mc.scrollTop = mc.scrollHeight;
          }
          els.searchCount.textContent = "";
          updateActionButton();
          return;
        }
      }
    }

    const htmlParts = [`<div class="date-divider">Today</div>`];
    msgs.forEach((msg) => htmlParts.push(buildMsgRowHtml(msg)));

    mc.dataset.tcChatId = String(chat.id);
    els.messagesContainer.innerHTML = htmlParts.join("");
    els.searchCount.textContent = searchQ ? `${matchCount} found` : "";

    if (!keepScroll) {
      scrollToBottom(true);
    }
    updateActionButton();
  }

  // ==================== SENDING MESSAGES ====================
  function sendCurrentMessage({ silent = false, scheduleMs = 0, customText = null } = {}) {
    const chat = getActiveChat();
    if (!chat) return;

    const text = (customText !== null ? customText : els.msgInput.value).trim();
    if (!text) return;

    // Edit Mode
    if (editingMsgId && customText === null) {
      Store.editMessage(chat.id, editingMsgId, text);
      els.msgInput.value = "";
      autoResizeInput();
      resetComposerModes();
      if (window.App) window.App.renderAll();
      renderActiveChat(true);
      toast("Message edited");
      return;
    }

    // Scheduled Send
    if (scheduleMs > 0) {
      const targetChatId = chat.id;
      const replySnapshot = replyingToMsg;
      els.msgInput.value = "";
      autoResizeInput();
      resetComposerModes();
      toast(`Scheduled! Auto-sending in ${Math.round(scheduleMs / 1000)}s...`);

      setTimeout(() => {
        Store.addMessage(targetChatId, {
          sender: "me",
          text: `📅 ${text}`,
          replyTo: replySnapshot
        });
        if (window.App) window.App.renderAll();
        if (Store.getState().activeChatId === targetChatId) renderActiveChat();
        if (window.BotEngine) window.BotEngine.onUserMessage(targetChatId, text);
        toast("Scheduled message sent!");
      }, scheduleMs);
      return;
    }

    // Standard / Silent Send
    if (!silent && chat.type === "channel" && window.TCChannelPro && window.TCChannelPro.isSilentMode(chat.id)) {
      silent = true;
    }
    Store.addMessage(chat.id, {
      sender: "me",
      text,
      silent,
      replyTo: replyingToMsg
    });

    if (customText === null) {
      els.msgInput.value = "";
      autoResizeInput();
    }
    resetComposerModes();
    closeAllPopups();

    if (window.App) window.App.renderAll();
    renderActiveChat();

    if (silent) toast("Sent without sound 🔕");

    // Pass to BotEngine / Auto-reply
    if (window.BotEngine) {
      window.BotEngine.onUserMessage(chat.id, text);
    }
  }

  // ==================== REAL VOICE RECORDER ====================
  async function startVoiceRecording() {
    if (isRecording) return;
    const ok = window.TCVoice ? await window.TCVoice.start() : false;
    if (!ok) return;

    isRecording = true;
    recSeconds = 0;
    els.recTimer.textContent = "0:00";
    els.inputWrap.classList.add("hidden");
    els.recordingBar.classList.remove("hidden");
    updateActionButton();

    recInterval = setInterval(() => {
      recSeconds++;
      const mins = Math.floor(recSeconds / 60);
      const secs = String(recSeconds % 60).padStart(2, "0");
      els.recTimer.textContent = `${mins}:${secs}`;
    }, 1000);
  }

  async function stopVoiceRecording(send = false) {
    if (!isRecording) return;
    clearInterval(recInterval);
    const duration = els.recTimer.textContent;
    isRecording = false;
    els.recordingBar.classList.add("hidden");
    els.inputWrap.classList.remove("hidden");
    updateActionButton();

    if (!send) {
      if (window.TCVoice) await window.TCVoice.cancel();
      toast("Recording cancelled");
      return;
    }

    const chat = getActiveChat();
    if (!chat) {
      if (window.TCVoice) await window.TCVoice.cancel();
      return;
    }

    toast("Uploading voice note...");
    const finalDur = duration === "0:00" ? "0:01" : duration;
    const attachment = window.TCVoice ? await window.TCVoice.stopAndUpload(finalDur) : null;
    if (!attachment || !attachment.src) {
      toast("Could not record or upload voice note");
      return;
    }

    Store.addMessage(chat.id, {
      sender: "me",
      text: "",
      attachment
    });
    if (window.App) window.App.renderAll();
    renderActiveChat();
    toast("Voice message sent");
  }
  // ==================== MESSAGE CONTEXT MENU ====================
  function openMsgContextMenu(msgId, x, y) {
    const _pinCtxBtn = els.msgContextMenu && els.msgContextMenu.querySelector('[data-msg-ctx="pin"]');
    if (_pinCtxBtn) {
      const _c = getActiveChat();
      const _isPinned = Boolean(_c && _c.pinnedMessageId && String(_c.pinnedMessageId) === String(msgId));
      const _canPin = !(_c && _c.type === "channel" && _c.myRole !== "owner" && _c.myRole !== "admin");
      _pinCtxBtn.style.display = _canPin ? "" : "none";
      _pinCtxBtn.textContent = _isPinned ? "📌 Unpin" : "📌 Pin";
    }
    const chat = getActiveChat();
    if (!chat) return;
    const msg = (chat.messages || []).find((m) => m.id === msgId);
    if (!msg) return;

    try {
      const sel = window.getSelection && window.getSelection();
      if (sel && sel.rangeCount) sel.removeAllRanges();
    } catch (_) {}

    contextMsgId = msgId;
    els.msgCtxEdit.classList.toggle("hidden", msg.sender !== "me" || !msg.text);

    const menu = els.msgContextMenu;
    menu.classList.remove("hidden");
    menu.style.visibility = "hidden";
    menu.style.left = "0px";
    menu.style.top = "0px";

    const rect = menu.getBoundingClientRect();
    const w = rect.width || menu.offsetWidth || 225;
    const h = rect.height || menu.offsetHeight || 300;
    const vw = window.innerWidth || document.documentElement.clientWidth || 360;
    const vh = (window.visualViewport && window.visualViewport.height) || window.innerHeight || 640;
    const isMobile = vw <= 768;

    const safeBottom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tc-safe-bottom")) || 0;
    const comp = document.getElementById("chat-composer") || document.getElementById("tc-block-banner");
    const compH = comp && !comp.classList.contains("hidden") ? comp.getBoundingClientRect().height : 0;
    const bottomReserve = isMobile ? Math.max(96, safeBottom + 68, compH + 18) : 20;
    const topReserve = isMobile ? 74 : 16;

    const left = Math.max(12, Math.min(x, vw - w - 12));
    let top = y;
    if (top + h > vh - bottomReserve) {
      top = y - h - 14;
    }
    top = Math.max(topReserve, Math.min(top, vh - h - bottomReserve));

    menu.style.left = `${Math.round(left)}px`;
    menu.style.top = `${Math.round(top)}px`;
    menu.style.maxHeight = `${Math.max(180, Math.round(vh - topReserve - bottomReserve))}px`;
    menu.style.visibility = "visible";
  }

  // ==================== EVENT BINDINGS ====================
  function initEmojiGrid() {
    els.emojiGrid.innerHTML = EMOJIS.map(
      (e) => `<button class="emoji-cell" type="button" data-emoji="${e}">${e}</button>`
    ).join("");
  }

  function bindEvents() {
    // Header Actions
    els.callBtn.addEventListener("click", () => {
      const chat = getActiveChat();
      toast(`Calling ${chat ? chat.name : "..."} (Voice Call UI — Module 3)`);
    });

    els.searchToggleBtn.addEventListener("click", () => {
      els.searchBar.classList.toggle("hidden");
      if (!els.searchBar.classList.contains("hidden")) {
        els.searchInput.focus();
      } else {
        inChatSearchQuery = "";
        els.searchInput.value = "";
        renderActiveChat(true);
      }
    });

    els.searchInput.addEventListener("input", (e) => {
      inChatSearchQuery = e.target.value;
      renderActiveChat(true);
    });

    els.searchCloseBtn.addEventListener("click", () => {
      inChatSearchQuery = "";
      els.searchInput.value = "";
      els.searchBar.classList.add("hidden");
      renderActiveChat(true);
    });

    els.moreBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.moreMenu.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.moreMenu.classList.remove("hidden");
    });

    els.moreMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".chat-dropdown-item");
      if (!item) return;
      const chat = getActiveChat();
      if (!chat) return;
      const act = item.dataset.chatAction;
      closeAllPopups();

      if (act === "mute") {
        const muted = Store.toggleMute(chat.id);
        if (window.App) window.App.renderAll();
        renderActiveChat(true);
        toast(muted ? "Chat muted" : "Chat unmuted");
      } else if (act === "search") {
        els.searchBar.classList.remove("hidden");
        els.searchInput.focus();
      } else if (act === "auto-delete") {
        toast("Auto-Delete Timer set to 24 hours (Demo)");
      } else if (act === "clear") {
        Store.clearHistory(chat.id);
        if (window.App) window.App.renderAll();
        renderActiveChat();
        toast("Chat history cleared");
      }
    });

    // Pinned Bar Click / Unpin
    els.pinnedBar.addEventListener("click", (e) => {
      if (e.target.closest("#unpin-bar-btn")) return;
      const chat = getActiveChat();
      if (!chat || !chat.pinnedMessageId) return;
      const row = els.messagesContainer.querySelector(`.msg-row[data-msg-id="${chat.pinnedMessageId}"]`);
      if (row) {
        row.scrollIntoView({ behavior: "smooth", block: "center" });
        row.classList.add("highlight");
        setTimeout(() => row.classList.remove("highlight"), 1400);
      } else {
        toast("Pinned message is higher up in chat history");
      }
    });

    els.unpinBarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const chat = getActiveChat();
      if (!chat || !chat.pinnedMessageId) return;
      Store.pinMessage(chat.id, null);
      renderActiveChat(true);
      toast("Message unpinned");
    });

    // Scroll to bottom button
    els.messagesContainer.addEventListener("scroll", () => {
      const dist =
        els.messagesContainer.scrollHeight -
        els.messagesContainer.scrollTop -
        els.messagesContainer.clientHeight;
      els.scrollBottomBtn.classList.toggle("hidden", dist < 160);
    });
    els.scrollBottomBtn.addEventListener("click", () => scrollToBottom(false));

    // Messages Container Interactive Clicks
    els.messagesContainer.addEventListener("click", (e) => {
      const chat = getActiveChat();
      if (!chat) return;

      // 1. Copyable code / token
      const codeEl = e.target.closest(".copyable-code");
      if (codeEl) {
        navigator.clipboard?.writeText(codeEl.textContent).catch(() => {});
        toast("Copied to clipboard! 📋");
        return;
      }

      // 2. Spoiler toggle
      const spoilerEl = e.target.closest(".spoiler");
      if (spoilerEl) {
        spoilerEl.classList.toggle("revealed");
        return;
      }

      // 3. Clickable /command inside message
      const cmdLink = e.target.closest(".bot-cmd-link");
      if (cmdLink) {
        sendCurrentMessage({ customText: cmdLink.dataset.cmd });
        return;
      }

      // 4. Inline Keyboard Callback Button
      const kbBtn = e.target.closest(".inline-kb-btn");
      if (kbBtn) {
        if (window.BotEngine) {
          window.BotEngine.onCallbackQuery(chat.id, kbBtn.dataset.cbMsg, kbBtn.dataset.cbData);
        }
        return;
      }

      // 5. Poll Vote
      const pollBtn = e.target.closest(".poll-option-btn");
      if (pollBtn) {
        Store.votePoll(chat.id, pollBtn.dataset.pollMsg, Number(pollBtn.dataset.pollOpt));
        renderActiveChat(true);
        return;
      }

      // 6. Reaction Chip Toggle
      const reactChip = e.target.closest(".reaction-chip");
      if (reactChip) {
        Store.toggleReaction(chat.id, reactChip.dataset.reactMsg, reactChip.dataset.reactEmoji);
        renderActiveChat(true);
        return;
      }

      // 7. Voice Play Simulation
      const playBtn = e.target.closest(".voice-play-btn");
      if (playBtn) {
        const playing = playBtn.textContent === "⏸";
        playBtn.textContent = playing ? "▶" : "⏸";
        if (!playing) {
          setTimeout(() => (playBtn.textContent = "▶"), 2500);
        }
        return;
      }

      // 8. Message Bubble Click -> Open Context Menu (Mobile & Desktop friendly)
      const bubble = e.target.closest(".msg-bubble");
      const grpAv = e.target.closest(".msg-group-avatar");
      if (grpAv) {
        e.stopPropagation();
        const pp = window.TCPeerProfile;
        const openFn = pp && (pp.openByMeta || pp.openPeerProfileByMeta || pp.openUser);
        if (typeof openFn === "function") {
          openFn({
            userId: grpAv.dataset.senderUid || "",
            name: grpAv.dataset.senderName || "User",
            username: grpAv.dataset.senderUser || ""
          });
        }
        return;
      }
      if (bubble) {
        e.stopPropagation();
        openMsgContextMenu(bubble.dataset.msgId, e.clientX, e.clientY);
      }
    });

    // Double-Click Quick ❤️ Reaction
    els.messagesContainer.addEventListener("dblclick", (e) => {
      const bubble = e.target.closest(".msg-bubble");
      const chat = getActiveChat();
      if (!bubble || !chat) return;
      closeAllPopups();
      Store.toggleReaction(chat.id, bubble.dataset.msgId, "❤️");
      renderActiveChat(true);
    });

    // Right-Click on Message Bubble
    els.messagesContainer.addEventListener("contextmenu", (e) => {
      const bubble = e.target.closest(".msg-bubble");
      if (!bubble) return;
      e.preventDefault();
      openMsgContextMenu(bubble.dataset.msgId, e.clientX, e.clientY);
    });

    // Message Context Menu Actions
    els.msgContextMenu.addEventListener("click", (e) => {
      const chat = getActiveChat();
      if (!chat || !contextMsgId) return;
      const msg = (chat.messages || []).find((m) => m.id === contextMsgId);
      if (!msg) return;

      const reactBtn = e.target.closest(".quick-react-btn");
      if (reactBtn) {
        Store.toggleReaction(chat.id, contextMsgId, reactBtn.dataset.react);
        closeAllPopups();
        renderActiveChat(true);
        return;
      }

      const item = e.target.closest(".context-item");
      if (!item) return;
      const act = item.dataset.msgCtx;
      closeAllPopups();

     if (act === "reply") {
        editingMsgId = null;
        replyingToMsg = {
          id: msg.id,
          author: msg.sender === "me" ? "You" : msg.senderName || chat.name,
          text: msg.text || (msg.attachment ? `📎 ${msg.attachment.label || msg.attachment.name}` : "Message")
        };
        els.bannerTitle.textContent = `Reply to ${replyingToMsg.author}`;
        els.bannerText.textContent = replyingToMsg.text;
        els.banner.classList.remove("hidden");
        els.msgInput.focus();
      }
       else if (act === "edit") {
        replyingToMsg = null;
        editingMsgId = msg.id;
        els.bannerTitle.textContent = "Edit Message";
        els.bannerText.textContent = msg.text;
        els.banner.classList.remove("hidden");
        els.msgInput.value = msg.text;
        autoResizeInput();
        updateActionButton();
        els.msgInput.focus();
      } else if (act === "pin") {
        const wasPinned = Boolean(chat.pinnedMessageId && String(chat.pinnedMessageId) === String(msg.id));
        Store.pinMessage(chat.id, wasPinned ? null : msg.id);
        renderActiveChat(true);
        toast(wasPinned ? "Message unpinned" : "Message pinned 📌");
      } else if (act === "copy") {
        const parsed = window.TCChatEnhancements
          ? window.TCChatEnhancements.parseForwarded(msg.text)
          : null;
        const cleanCopy = parsed ? parsed.body : (msg.text || "");
        navigator.clipboard?.writeText(cleanCopy).catch(() => {});
        toast("Text copied!");
      } else if (act === "forward") {
        if (window.TCChatEnhancements) {
          window.TCChatEnhancements.openForwardModal([msg], chat);
        }
      } else if (act === "select") {
        if (window.TCChatEnhancements) {
          window.TCChatEnhancements.enterSelectMode(msg.id);
        }
      } else if (act === "delete") {
        const isPersonal = chat.type === "personal" || chat.type === "secret";
        const isAdmin = chat.myRole === "owner" || chat.myRole === "admin";
        const canForAll = isPersonal || msg.sender === "me" || isAdmin;
        const runDelete = (forBoth) => {
          Store.deleteMessage(chat.id, msg.id, Boolean(forBoth));
          if (window.App) window.App.renderAll();
          renderActiveChat(true);
          toast(forBoth && canForAll ? "Deleted for everyone" : "Deleted for you");
        };
        if (chat.type === "saved" || typeof window.TCConfirmModal !== "function") {
          runDelete(canForAll);
        } else {
          window.TCConfirmModal({
            title: "Delete Message",
            body: msg.sender === "me" ? "Delete this message?" : `Delete message from ${msg.senderName || chat.name}?`,
            checkLabel: canForAll ? (isPersonal ? `Also delete for ${chat.name}` : "Delete for everyone") : "",
            defaultChecked: canForAll,
            confirmText: "Delete",
            instantClose: true,
            onConfirm: (forBoth) => runDelete(forBoth)
          });
        }
      }
    });

    // Banner Cancel
    els.bannerClose.addEventListener("click", () => {
      if (editingMsgId) els.msgInput.value = "";
      resetComposerModes();
      autoResizeInput();
      updateActionButton();
    });

    // Bot START Button
    els.botStartBtn.addEventListener("click", () => {
      const chat = getActiveChat();
      if (!chat) return;
      Store.markBotStarted(chat.id);
      sendCurrentMessage({ customText: "/start" });
    });

    // Bot Menu Button (/)
    els.botMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const chat = getActiveChat();
      if (!chat) return;
      const willOpen = els.botCmdPopup.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) {
        renderBotCommandsList(chat, "");
        els.botCmdPopup.classList.remove("hidden");
      }
    });

    els.botCmdList.addEventListener("click", (e) => {
      const item = e.target.closest(".bot-cmd-item");
      if (!item) return;
      els.botCmdPopup.classList.add("hidden");
      sendCurrentMessage({ customText: item.dataset.cmdPick });
    });

    // Composer Input Typing & Enter Key
    els.msgInput.addEventListener("input", () => {
      autoResizeInput();
      updateActionButton();

      const chat = getActiveChat();
      const val = els.msgInput.value;
      if (chat && chat.isBot && val.startsWith("/")) {
        renderBotCommandsList(chat, val);
        if (els.botCmdList.children.length > 0) {
          els.botCmdPopup.classList.remove("hidden");
        }
      } else {
        els.botCmdPopup.classList.add("hidden");
      }
    });

    els.msgInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendCurrentMessage();
      }
    });

    // Emoji Popup
    els.emojiBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.emojiPopup.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.emojiPopup.classList.remove("hidden");
    });

    els.emojiGrid.addEventListener("click", (e) => {
      const cell = e.target.closest(".emoji-cell");
      if (!cell) return;
      els.msgInput.value += cell.dataset.emoji;
      updateActionButton();
      els.msgInput.focus();
    });

    // Attachment Menu & File Picker
    els.attachBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.attachMenu.classList.contains("hidden");
      closeAllPopups();
      if (willOpen) els.attachMenu.classList.remove("hidden");
    });

    els.attachMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".attach-item");
      if (!item) return;
      const chat = getActiveChat();
      if (!chat) return;
      const type = item.dataset.attach;
      closeAllPopups();

      if (type === "photo" || type === "file") {
        fileAttachMode = type;
        els.fileInput.accept = type === "photo" ? "image/*" : "*/*";
        els.fileInput.click();
      } else if (type === "poll") {
        const question = prompt("Poll Question:", "How do you like TeleClone?");
        if (!question) return;
        const optRaw = prompt("Options (separated by commas):", "Awesome 🔥, Looks great 👍, Need more features");
        const opts = (optRaw || "Yes,No")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 5)
          .map((text) => ({ text, votes: 0 }));
        Store.addMessage(chat.id, {
          sender: "me",
          text: "",
          poll: { question, options: opts, myVote: null }
        });
        if (window.App) window.App.renderAll();
        renderActiveChat();
      } else if (type === "location") {
        Store.addMessage(chat.id, {
          sender: "me",
          text: "",
          attachment: { type: "location", coords: "31.1497° N, 72.6832° E", label: "Location" }
        });
        if (window.App) window.App.renderAll();
        renderActiveChat();
        toast("Location shared 📍");
      }
    });

    els.fileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      const chat = getActiveChat();
      if (!file || !chat) return;

      const sizeKB = file.size > 1024 * 1024
        ? (file.size / (1024 * 1024)).toFixed(1) + " MB"
        : Math.max(1, Math.round(file.size / 1024)) + " KB";

      if (fileAttachMode === "photo" && file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = () => {
          Store.addMessage(chat.id, {
            sender: "me",
            text: els.msgInput.value.trim(),
            attachment: { type: "photo", name: file.name, size: sizeKB, src: reader.result, label: "Photo" }
          });
          els.msgInput.value = "";
          if (window.App) window.App.renderAll();
          renderActiveChat();
        };
        reader.readAsDataURL(file);
      } else {
        Store.addMessage(chat.id, {
          sender: "me",
          text: els.msgInput.value.trim(),
          attachment: { type: "file", name: file.name, size: sizeKB, label: file.name }
        });
        els.msgInput.value = "";
        if (window.App) window.App.renderAll();
        renderActiveChat();
      }
      e.target.value = "";
    });

    // Main Action Button (Send OR Record Voice) + Right-Click Send Options
    els.actionBtn.addEventListener("click", () => {
      if (isRecording) {
        stopVoiceRecording(true);
      } else if (els.msgInput.value.trim().length > 0 || editingMsgId) {
        sendCurrentMessage();
      } else {
        startVoiceRecording();
      }
    });

    els.actionBtn.addEventListener("contextmenu", (e) => {
      if (els.msgInput.value.trim().length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      closeAllPopups();
      els.sendOptionsMenu.classList.remove("hidden");
    });

    els.sendOptionsMenu.addEventListener("click", (e) => {
      const item = e.target.closest(".attach-item");
      if (!item) return;
      const mode = item.dataset.sendMode;
      closeAllPopups();
      if (mode === "silent") sendCurrentMessage({ silent: true });
      if (mode === "schedule") sendCurrentMessage({ scheduleMs: 10000 });
    });

    els.recCancelBtn.addEventListener("click", () => stopVoiceRecording(false));

    // Bot Reply Keyboard Toggle & Button Clicks
    els.replyKbToggleBtn.addEventListener("click", () => {
      replyKbVisible = !replyKbVisible;
      const chat = getActiveChat();
      if (chat) renderReplyKeyboard(chat);
    });

    els.botReplyKeyboard.addEventListener("click", (e) => {
      const btn = e.target.closest(".reply-kb-btn");
      if (!btn) return;
      sendCurrentMessage({ customText: btn.dataset.replyKb });
    });

    // Mini App Close
    els.miniAppClose.addEventListener("click", () => {
      els.miniAppModal.classList.add("hidden");
    });

    els.miniAppModal.addEventListener("click", (e) => {
      if (e.target === els.miniAppModal) {
        els.miniAppModal.classList.add("hidden");
      }
    });

    // Global click closes popups
    document.addEventListener("click", (e) => {
      if (
        !els.moreMenu.contains(e.target) &&
        !els.botCmdPopup.contains(e.target) &&
        !els.emojiPopup.contains(e.target) &&
        !els.attachMenu.contains(e.target) &&
        !els.sendOptionsMenu.contains(e.target) &&
        !els.msgContextMenu.contains(e.target)
      ) {
        closeAllPopups();
      }
    });
  }

  // ==================== HOOK INTO MODULE 1 ====================
  window.onChatOpened = function () {
    resetComposerModes();
    closeAllPopups();
    if (isRecording) stopVoiceRecording(false);
    inChatSearchQuery = "";
    els.searchInput.value = "";
    els.searchBar.classList.add("hidden");
    replyKbVisible = true;
    renderActiveChat();
  };

  window.ChatUI = {
    renderActiveChat,
    setTempStatus
  };

  initEmojiGrid();
  bindEvents();
  if (Store.getState().activeChatId) {
    renderActiveChat();
  }
})();