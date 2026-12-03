/* TeleClone Telegram-Style Video Download Manager (v93) */
(function () {
  if (window.TCDownloadManager) return;

  const tasks = new Map(); // key = src
  let sheetOpen = false;
  let uiTick = 0;

  function fmtBytes(bytes) {
    const b = Number(bytes || 0);
    if (!Number.isFinite(b) || b <= 0) return "";
    if (b >= 1024 * 1024 * 1024) return (b / (1024 * 1024 * 1024)).toFixed(2) + " GB";
    if (b >= 1024 * 1024) return (b / (1024 * 1024)).toFixed(1) + " MB";
    if (b >= 1024) return Math.round(b / 1024) + " KB";
    return b + " B";
  }

  function fmtDur(sec) {
    const s = Math.floor(Number(sec || 0));
    if (!Number.isFinite(s) || s <= 0) return "";
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return h + ":" + String(m).padStart(2, "0") + ":" + String(r).padStart(2, "0");
    return m + ":" + String(r).padStart(2, "0");
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getActiveChatTitle() {
    const el = document.getElementById("chat-title");
    return (el && el.textContent ? el.textContent.trim() : "") || "Chat Media";
  }

  function parseSizeLabelToBytes(label) {
    const m = String(label || "").trim().match(/([\d.]+)\s*(GB|MB|KB|B)/i);
    if (!m) return 0;
    const n = parseFloat(m[1]);
    const u = m[2].toUpperCase();
    if (u === "GB") return Math.round(n * 1024 * 1024 * 1024);
    if (u === "MB") return Math.round(n * 1024 * 1024);
    if (u === "KB") return Math.round(n * 1024);
    return Math.round(n);
  }

  function triggerBlobSave(blobUrl, filename) {
    try {
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = filename || "video.mp4";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 250);
    } catch (_) {}
  }

  function scheduleUI() {
    if (uiTick) return;
    uiTick = requestAnimationFrame(() => {
      uiTick = 0;
      syncHeaderIndicator();
      syncAllVideoCards();
      if (sheetOpen) renderSheetList();
    });
  }

  function getStats() {
    let downloading = 0;
    let paused = 0;
    let done = 0;
    let totalPctSum = 0;
    let activeCount = 0;
    tasks.forEach((t) => {
      if (t.status === "downloading") {
        downloading++;
        activeCount++;
        totalPctSum += t.totalBytes > 0 ? Math.min(1, t.loadedBytes / t.totalBytes) : 0.15;
      } else if (t.status === "paused") {
        paused++;
        activeCount++;
        totalPctSum += t.totalBytes > 0 ? Math.min(1, t.loadedBytes / t.totalBytes) : 0.15;
      } else if (t.status === "done") {
        done++;
      }
    });
    return {
      downloading,
      paused,
      done,
      total: tasks.size,
      avgPct: activeCount > 0 ? Math.round((totalPctSum / activeCount) * 100) : 0
    };
  }

  function syncHeaderIndicator() {
    const btn = document.getElementById("tc-header-dl-btn");
    if (!btn) return;
    const st = getStats();
    const visible = st.total > 0;
    btn.classList.toggle("hidden", !visible);
    btn.classList.toggle("is-downloading", st.downloading > 0);
    btn.classList.toggle("is-paused", st.downloading === 0 && st.paused > 0);
    btn.classList.toggle("is-done", st.downloading === 0 && st.paused === 0 && st.done > 0);

    const badge = btn.querySelector(".tc-hdr-dl-count");
    if (badge) {
      const n = st.downloading + st.paused;
      badge.textContent = n > 0 ? String(n) : "";
      badge.classList.toggle("hidden", n <= 0);
    }
  }

  function ringOffset(pct, circumference) {
    const clamped = Math.max(0.06, Math.min(1, pct));
    return (circumference * (1 - clamped)).toFixed(2);
  }

  function syncSingleCardEl(btn) {
    const src = btn.getAttribute("data-dl-src") || "";
    const task = tasks.get(src);
    const isAlbum = btn.classList.contains("tc-album-dl");
    const origSize = btn.getAttribute("data-dl-size") || "";
    const origDur = btn.getAttribute("data-dl-dur") || "";

    btn.classList.remove("is-downloading", "is-paused", "is-done", "is-error");

    const pct =
      task && task.totalBytes > 0
        ? Math.min(1, task.loadedBytes / task.totalBytes)
        : task && task.status === "done"
        ? 1
        : 0.12;

    if (isAlbum) {
      const circ = 56.55; // r=9
      if (!task) {
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>';
      } else if (task.status === "downloading") {
        btn.classList.add("is-downloading");
        btn.innerHTML =
          '<svg class="tc-dl-ring" viewBox="0 0 24 24"><circle class="tc-dl-ring-bg" cx="12" cy="12" r="9"/><circle class="tc-dl-ring-fg" cx="12" cy="12" r="9" stroke-dasharray="' +
          circ +
          '" stroke-dashoffset="' +
          ringOffset(pct, circ) +
          '"/></svg>' +
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      } else if (task.status === "paused") {
        btn.classList.add("is-paused");
        btn.innerHTML =
          '<svg class="tc-dl-ring" viewBox="0 0 24 24"><circle class="tc-dl-ring-bg" cx="12" cy="12" r="9"/><circle class="tc-dl-ring-fg" cx="12" cy="12" r="9" stroke-dasharray="' +
          circ +
          '" stroke-dashoffset="' +
          ringOffset(pct, circ) +
          '"/></svg>' +
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v12"/><polyline points="8 13 12 17 16 13"/></svg>';
      } else if (task.status === "done") {
        btn.classList.add("is-done");
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 13 10 17 19 7"/></svg>';
      } else {
        btn.classList.add("is-error");
        btn.innerHTML =
          '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v13"/><polyline points="7 12 12 17 17 12"/></svg>';
      }
      return;
    }

    // Single video top-left pill (Telegram style: ? + duration / size)
    const circ = 69.12; // r=11
    const iconSlot = btn.querySelector(".tc-vid-dl-icon");
    const durSlot = btn.querySelector(".tc-vid-dl-dur");
    const sizeSlot = btn.querySelector(".tc-vid-dl-size");
    if (!iconSlot || !durSlot || !sizeSlot) return;

    if (!task) {
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = origDur || "Video";
      sizeSlot.textContent = origSize || "Download";
    } else if (task.status === "downloading") {
      btn.classList.add("is-downloading");
      iconSlot.innerHTML =
        '<svg class="tc-dl-ring" viewBox="0 0 26 26"><circle class="tc-dl-ring-bg" cx="13" cy="13" r="11"/><circle class="tc-dl-ring-fg" cx="13" cy="13" r="11" stroke-dasharray="' +
        circ +
        '" stroke-dashoffset="' +
        ringOffset(pct, circ) +
        '"/></svg>' +
        '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
      durSlot.textContent = origDur ? origDur + " ? " + Math.round(pct * 100) + "%" : Math.round(pct * 100) + "%";
      sizeSlot.textContent =
        task.totalBytes > 0
          ? fmtBytes(task.loadedBytes) + " / " + fmtBytes(task.totalBytes)
          : fmtBytes(task.loadedBytes) || "Downloading...";
    } else if (task.status === "paused") {
      btn.classList.add("is-paused");
      iconSlot.innerHTML =
        '<svg class="tc-dl-ring" viewBox="0 0 26 26"><circle class="tc-dl-ring-bg" cx="13" cy="13" r="11"/><circle class="tc-dl-ring-fg" cx="13" cy="13" r="11" stroke-dasharray="' +
        circ +
        '" stroke-dashoffset="' +
        ringOffset(pct, circ) +
        '"/></svg>' +
        '<svg class="tc-dl-ico" viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v13"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = "Paused ? " + Math.round(pct * 100) + "%";
      sizeSlot.textContent =
        task.totalBytes > 0
          ? fmtBytes(task.loadedBytes) + " / " + fmtBytes(task.totalBytes)
          : fmtBytes(task.loadedBytes) || origSize || "Tap to resume";
    } else if (task.status === "done") {
      btn.classList.add("is-done");
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 13 10 17 19 7"/></svg>';
      durSlot.textContent = origDur || "Saved";
      sizeSlot.textContent = fmtBytes(task.totalBytes || task.loadedBytes) || origSize || "Done";
    } else {
      btn.classList.add("is-error");
      iconSlot.innerHTML =
        '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';
      durSlot.textContent = "Retry";
      sizeSlot.textContent = origSize || "Tap again";
    }
  }

  function syncAllVideoCards() {
    document.querySelectorAll(".tc-vid-dl-btn[data-dl-src]").forEach(syncSingleCardEl);
  }

  async function runDownload(task) {
    if (!task || !task.src) return;
    task.status = "downloading";
    task.error = "";
    const controller = new AbortController();
    task.controller = controller;
    task.lastSampleAt = Date.now();
    task.lastSampleBytes = task.loadedBytes;
    scheduleUI();

    try {
      const headers = {};
      if (task.loadedBytes > 0) {
        headers["Range"] = "bytes=" + task.loadedBytes + "-";
      }

      const res = await fetch(task.src, {
        headers,
        signal: controller.signal,
        credentials: "same-origin"
      });

      if (!res.ok && res.status !== 206) {
        throw new Error("HTTP " + res.status);
      }

      const contentType = res.headers.get("content-type") || "video/mp4";
      const contentRange = res.headers.get("content-range") || "";
      const contentLen = parseInt(res.headers.get("content-length") || "0", 10) || 0;

      if (task.loadedBytes > 0 && res.status === 200) {
        // Server ignored Range header; restart cleanly from 0
        task.chunks = [];
        task.loadedBytes = 0;
      }

      if (contentRange) {
        const m = contentRange.match(/\/(\d+)/);
        if (m) task.totalBytes = parseInt(m[1], 10);
      } else if (contentLen > 0) {
        task.totalBytes = res.status === 206 ? task.loadedBytes + contentLen : contentLen;
      }

      if (res.body && typeof res.body.getReader === "function") {
        const reader = res.body.getReader();
        while (true) {
          const step = await reader.read();
          if (step.done) break;
          const chunk = step.value;
          if (chunk && chunk.byteLength) {
            task.chunks.push(chunk);
            task.loadedBytes += chunk.byteLength;
            const now = Date.now();
            const dt = (now - task.lastSampleAt) / 1000;
            if (dt >= 0.45) {
              task.speedBps = Math.max(0, (task.loadedBytes - task.lastSampleBytes) / dt);
              task.lastSampleAt = now;
              task.lastSampleBytes = task.loadedBytes;
            }
            scheduleUI();
          }
        }
      } else {
        const buf = await res.arrayBuffer();
        const u8 = new Uint8Array(buf);
        task.chunks = [u8];
        task.loadedBytes = u8.byteLength;
        if (!task.totalBytes) task.totalBytes = u8.byteLength;
      }

      if (task.status !== "downloading") return;

      const blob = new Blob(task.chunks, { type: contentType });
      task.totalBytes = Math.max(task.totalBytes, blob.size);
      task.loadedBytes = blob.size;
      task.speedBps = 0;
      if (task.blobUrl) {
        try { URL.revokeObjectURL(task.blobUrl); } catch (_) {}
      }
      task.blobUrl = URL.createObjectURL(blob);
      task.chunks = []; // free chunk array once blob is built
      task.status = "done";
      task.completedAt = Date.now();
      scheduleUI();
      triggerBlobSave(task.blobUrl, task.name);
    } catch (err) {
      if (task.status === "paused" || task.status === "cancelled") {
        task.speedBps = 0;
        scheduleUI();
        return;
      }
      if (err && err.name === "AbortError") {
        task.speedBps = 0;
        scheduleUI();
        return;
      }
      task.status = "error";
      task.speedBps = 0;
      task.error = (err && err.message) || "Download failed";
      scheduleUI();
    }
  }

  function startOrToggle(src, name, meta) {
    if (!src) return;
    const existing = tasks.get(src);
    if (existing) {
      if (existing.status === "downloading") {
        pause(src);
      } else if (existing.status === "paused" || existing.status === "error") {
        resume(src);
      } else if (existing.status === "done") {
        if (existing.blobUrl) triggerBlobSave(existing.blobUrl, existing.name);
        else openSheet();
      }
      return;
    }

    const task = {
      src,
      name: name || "video.mp4",
      chatName: (meta && meta.chatName) || getActiveChatTitle(),
      duration: (meta && meta.duration) || "",
      totalBytes: parseSizeLabelToBytes(meta && meta.sizeLabel),
      loadedBytes: 0,
      chunks: [],
      status: "downloading",
      speedBps: 0,
      controller: null,
      blobUrl: null,
      createdAt: Date.now()
    };
    tasks.set(src, task);
    runDownload(task);
  }

  function pause(src) {
    const task = tasks.get(src);
    if (!task || task.status !== "downloading") return;
    task.status = "paused";
    task.speedBps = 0;
    try {
      if (task.controller) task.controller.abort();
    } catch (_) {}
    scheduleUI();
  }

  function resume(src) {
    const task = tasks.get(src);
    if (!task) return;
    if (task.status === "downloading") return;
    if (task.status === "done") {
      if (task.blobUrl) triggerBlobSave(task.blobUrl, task.name);
      return;
    }
    if (task.status === "error") {
      task.chunks = [];
      task.loadedBytes = 0;
    }
    runDownload(task);
  }

  function cancel(src) {
    const task = tasks.get(src);
    if (!task) return;
    task.status = "cancelled";
    try {
      if (task.controller) task.controller.abort();
    } catch (_) {}
    if (task.blobUrl) {
      try { URL.revokeObjectURL(task.blobUrl); } catch (_) {}
    }
    task.chunks = [];
    tasks.delete(src);
    scheduleUI();
  }

  function clearCompleted() {
    Array.from(tasks.values()).forEach((t) => {
      if (t.status === "done" || t.status === "error") {
        if (t.blobUrl) {
          try { URL.revokeObjectURL(t.blobUrl); } catch (_) {}
        }
        tasks.delete(t.src);
      }
    });
    scheduleUI();
  }

  function ensureSheet() {
    let bd = document.getElementById("tc-dl-sheet-backdrop");
    if (bd) return bd;

    bd = document.createElement("div");
    bd.id = "tc-dl-sheet-backdrop";
    bd.className = "tc-dl-sheet-backdrop hidden";
    bd.innerHTML = `
      <div class="tc-dl-sheet" role="dialog" aria-label="Downloads">
        <div class="tc-dl-sheet-handle"></div>
        <div class="tc-dl-sheet-head">
          <div class="tc-dl-sheet-title-wrap">
            <h3>Downloads</h3>
            <span id="tc-dl-sheet-sub" class="tc-dl-sheet-sub">0 files</span>
          </div>
          <div class="tc-dl-sheet-head-actions">
            <button type="button" id="tc-dl-clear-done" class="tc-dl-clear-btn">Clear Done</button>
            <button type="button" id="tc-dl-close-btn" class="tc-dl-close-btn" aria-label="Close">&times;</button>
          </div>
        </div>
        <div id="tc-dl-sheet-list" class="tc-dl-sheet-list"></div>
      </div>
    `;
    document.body.appendChild(bd);

    bd.addEventListener("click", (e) => {
      if (e.target === bd) closeSheet();
    });
    bd.querySelector("#tc-dl-close-btn").addEventListener("click", closeSheet);
    bd.querySelector("#tc-dl-clear-done").addEventListener("click", clearCompleted);
    bd.querySelector("#tc-dl-sheet-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-dl-act]");
      if (!btn) return;
      const act = btn.getAttribute("data-dl-act");
      const src = btn.getAttribute("data-src");
      if (!src) return;
      if (act === "pause") pause(src);
      else if (act === "resume") resume(src);
      else if (act === "cancel") cancel(src);
      else if (act === "save") {
        const t = tasks.get(src);
        if (t && t.blobUrl) triggerBlobSave(t.blobUrl, t.name);
      } else if (act === "play") {
        const t = tasks.get(src);
        const playSrc = (t && t.blobUrl) || src;
        closeSheet();
        const match = Array.from(document.querySelectorAll('.msg-media-wrap[data-media-src]')).find(
          (el) => el.getAttribute("data-media-src") === src
        );
        if (match) {
          match.click();
        } else {
          window.open(playSrc, "_blank");
        }
      }
    });
    return bd;
  }

  function renderSheetList() {
    const bd = ensureSheet();
    const listEl = bd.querySelector("#tc-dl-sheet-list");
    const subEl = bd.querySelector("#tc-dl-sheet-sub");
    const clearBtn = bd.querySelector("#tc-dl-clear-done");
    const items = Array.from(tasks.values()).sort((a, b) => {
      const rank = { downloading: 0, paused: 1, error: 2, done: 3 };
      return (rank[a.status] - rank[b.status]) || (b.createdAt - a.createdAt);
    });

    const st = getStats();
    subEl.textContent =
      st.downloading > 0
        ? st.downloading + " downloading" + (st.paused ? " ? " + st.paused + " paused" : "")
        : st.paused > 0
        ? st.paused + " paused"
        : st.done > 0
        ? st.done + " downloaded"
        : "No active downloads";

    clearBtn.classList.toggle("hidden", st.done === 0 && items.every((i) => i.status !== "error"));

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="tc-dl-empty">No downloads right now.<br/>Tap the download arrow on any video to start.</div>';
      return;
    }

    listEl.innerHTML = items
      .map((t) => {
        const pct =
          t.status === "done"
            ? 100
            : t.totalBytes > 0
            ? Math.min(99, Math.round((t.loadedBytes / t.totalBytes) * 100))
            : 12;
        const sizeInfo =
          t.totalBytes > 0
            ? fmtBytes(t.loadedBytes) + " / " + fmtBytes(t.totalBytes)
            : fmtBytes(t.loadedBytes) || "Starting...";
        const speedInfo =
          t.status === "downloading" && t.speedBps > 0 ? " ? " + fmtBytes(t.speedBps) + "/s" : "";
        const statusText =
          t.status === "downloading"
            ? sizeInfo + " ? " + pct + "%" + speedInfo
            : t.status === "paused"
            ? "Paused ? " + sizeInfo + " (" + pct + "%)"
            : t.status === "done"
            ? "Completed ? " + (fmtBytes(t.totalBytes || t.loadedBytes) || "Saved")
            : "Failed ? " + (t.error || "Tap Resume to retry");

        const primaryAct =
          t.status === "downloading"
            ? { act: "pause", label: "Pause", cls: "tc-dl-btn-pause" }
            : t.status === "done"
            ? { act: "save", label: "Save", cls: "tc-dl-btn-resume" }
            : { act: "resume", label: "Resume", cls: "tc-dl-btn-resume" };

        const ringCirc = 100.53; // r=16
        const ringOff = ringOffset(pct / 100, ringCirc);

        const iconInner =
          t.status === "downloading"
            ? '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>'
            : t.status === "done"
            ? '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>'
            : '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><polyline points="7 13 12 18 17 13"/></svg>';

        const thumbAct = t.status === "done" ? "play" : primaryAct.act;

        return `
          <div class="tc-dl-item is-${t.status}">
            <button type="button" class="tc-dl-thumb-btn" data-dl-act="${thumbAct}" data-src="${esc(t.src)}" title="${primaryAct.label}">
              <svg class="tc-dl-item-ring" viewBox="0 0 38 38">
                <circle class="tc-dl-ring-bg" cx="19" cy="19" r="16"/>
                <circle class="tc-dl-ring-fg" cx="19" cy="19" r="16" stroke-dasharray="${ringCirc}" stroke-dashoffset="${ringOff}"/>
              </svg>
              <span class="tc-dl-thumb-ico">${iconInner}</span>
            </button>
            <div class="tc-dl-item-body">
              <div class="tc-dl-item-name">${esc(t.name)}</div>
              <div class="tc-dl-item-chat">${esc(t.chatName)}${t.duration ? " ? " + esc(t.duration) : ""}</div>
              <div class="tc-dl-bar-track"><div class="tc-dl-bar-fill" style="width:${pct}%"></div></div>
              <div class="tc-dl-item-meta">${esc(statusText)}</div>
            </div>
            <div class="tc-dl-item-actions">
              <button type="button" class="tc-dl-pill-btn ${primaryAct.cls}" data-dl-act="${primaryAct.act}" data-src="${esc(t.src)}">${primaryAct.label}</button>
              <button type="button" class="tc-dl-cancel-btn" data-dl-act="cancel" data-src="${esc(t.src)}" title="Remove" aria-label="Remove">&times;</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function openSheet() {
    const bd = ensureSheet();
    sheetOpen = true;
    renderSheetList();
    bd.classList.remove("hidden");
  }

  function closeSheet() {
    sheetOpen = false;
    const bd = document.getElementById("tc-dl-sheet-backdrop");
    if (bd) bd.classList.add("hidden");
  }

  // Capture-phase click handler so download pills/badges & header icon always work cleanly without opening lightbox
  window.addEventListener(
    "click",
    (e) => {
      const hdrBtn = e.target.closest("#tc-header-dl-btn");
      if (hdrBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        openSheet();
        return;
      }

      const dlBtn = e.target.closest(".tc-vid-dl-btn");
      if (dlBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const wrap = dlBtn.closest(".msg-media-wrap");
        const vid = wrap ? wrap.querySelector("video") : null;
        const rawVidSrc = vid ? (vid.getAttribute("src") || "").split("#")[0] : "";
        const src =
          dlBtn.getAttribute("data-dl-src") ||
          (wrap ? wrap.getAttribute("data-media-src") : "") ||
          rawVidSrc;
        const name =
          dlBtn.getAttribute("data-dl-name") ||
          (wrap ? wrap.getAttribute("data-media-name") : "") ||
          "video.mp4";
        const sizeLabel = dlBtn.getAttribute("data-dl-size") || "";
        const duration = dlBtn.getAttribute("data-dl-dur") || "";
        if (src) {
          dlBtn.setAttribute("data-dl-src", src);
          startOrToggle(src, name, { sizeLabel, duration });
        }
        return;
      }

      const moreBtn = e.target.closest(".tc-vid-more-btn[data-dl-src], .tc-album-more-btn[data-dl-src]");
      if (moreBtn) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const src = moreBtn.getAttribute("data-dl-src") || "";
        const name = moreBtn.getAttribute("data-dl-name") || "video.mp4";
        const sizeLabel = moreBtn.getAttribute("data-dl-size") || "";
        if (!tasks.has(src)) {
          startOrToggle(src, name, { sizeLabel });
        }
        openSheet();
      }
    },
    true
  );

  // Auto-populate real video duration (e.g. 2:12) on single video pill once metadata loads
  document.addEventListener(
    "loadedmetadata",
    (e) => {
      const vid = e.target;
      if (!vid || vid.tagName !== "VIDEO") return;
      const wrap = vid.closest(".msg-video-wrap");
      if (!wrap) return;
      const d = fmtDur(vid.duration);
      if (!d) return;
      const btn = wrap.querySelector(".tc-vid-dl-btn");
      if (btn) {
        btn.setAttribute("data-dl-dur", d);
        syncSingleCardEl(btn);
      }
    },
    true
  );

  // Keep newly rendered video bubbles synced with active/paused/completed download states
  const obs = new MutationObserver(() => {
    if (tasks.size > 0) scheduleUI();
  });
  const startObs = () => {
    const mc = document.getElementById("messages-container");
    if (mc) obs.observe(mc, { childList: true, subtree: true });
    syncHeaderIndicator();
  };
  if (document.readyState === "loading") {
    window.addEventListener("DOMContentLoaded", startObs);
  } else {
    startObs();
  }

  // v94: stop touch/pointer bubble on dl buttons without preventing synthetic click
  ["pointerdown", "pointerup", "touchstart", "touchend"].forEach((evName) => {
    window.addEventListener(
      evName,
      (e) => {
        if (e.target && e.target.closest && e.target.closest(".tc-vid-dl-btn, .tc-vid-more-btn, .tc-album-more-btn, #tc-header-dl-btn")) {
          e.stopPropagation();
        }
      },
      true
    );
  });

  window.TCDownloadManager = {
    startOrToggle,
    pause,
    resume,
    cancel,
    openSheet,
    closeSheet,
    getBlobUrl: (src) => {
      const t = tasks.get(src);
      return t && t.blobUrl ? t.blobUrl : null;
    }
  };
})();
