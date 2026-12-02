/* TeleClone Video Download Button (with Size) & Global Top-Bar Download Manager */
(function () {
  "use strict";

  const downloads = new Map();
  const sizeCache = new Map(); // src -> formatted size string
  const sizeInFlight = new Set();
  let dlSeq = 0;

  const SVG_DL_SM = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12"/><polyline points="7 11 12 16 17 11"/><line x1="5" y1="20" x2="19" y2="20"/></svg>';
  const SVG_DL_MD = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12"/><polyline points="7 11 12 16 17 11"/><line x1="5" y1="20" x2="19" y2="20"/></svg>';
  const SVG_CHECK = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }

  function fmtBytes(b) {
    const n = Number(b) || 0;
    if (n <= 0) return "";
    if (n >= 1024 * 1024) return (n / (1024 * 1024)).toFixed(1) + " MB";
    if (n >= 1024) return Math.round(n / 1024) + " KB";
    return n + " B";
  }

  function showToast(msg) {
    if (typeof window.showToast === "function") return window.showToast(msg);
    const el = document.getElementById("toast");
    if (el) {
      el.textContent = msg;
      el.classList.remove("hidden");
      clearTimeout(el._t);
      el._t = setTimeout(() => el.classList.add("hidden"), 2500);
    }
  }

  function triggerBrowserSave(url, filename) {
    try {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename || "video.mp4";
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => a.remove(), 250);
    } catch (_) {}
  }

  function applySizeToBtn(btn, sizeStr) {
    if (!btn || !sizeStr) return;
    btn.dataset.dlSize = sizeStr;
    if (btn.classList.contains("downloading")) return;
    const span = btn.querySelector(".tc-vid-dl-size");
    if (span) span.textContent = sizeStr;
  }

  async function fetchHeadSize(src) {
    if (!src || sizeCache.has(src) || sizeInFlight.has(src)) return;
    sizeInFlight.add(src);
    try {
      const res = await fetch(src, { method: "HEAD" });
      const cl = Number(res.headers.get("content-length") || 0);
      if (cl > 0) {
        const formatted = fmtBytes(cl);
        sizeCache.set(src, formatted);
        document.querySelectorAll(".tc-vid-dl-btn[data-dl-src]").forEach((b) => {
          if (b.dataset.dlSrc === src) applySizeToBtn(b, formatted);
        });
      } else {
        sizeCache.set(src, "");
      }
    } catch (_) {
      // Ignore network hiccup
    } finally {
      sizeInFlight.delete(src);
    }
  }

  let sizeObs = null;
  if ("IntersectionObserver" in window) {
    sizeObs = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (!entries[i].isIntersecting) continue;
          const btn = entries[i].target;
          sizeObs.unobserve(btn);
          const src = btn.dataset.dlSrc;
          if (!src || btn.dataset.dlSize) continue;
          if (sizeCache.has(src)) {
            applySizeToBtn(btn, sizeCache.get(src));
          } else {
            fetchHeadSize(src);
          }
        }
      },
      { rootMargin: "200px 0px" }
    );
  }

  function scanVideoButtons(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(".tc-vid-dl-btn[data-dl-src]").forEach((btn) => {
      const src = btn.dataset.dlSrc;
      const existingSize = (btn.dataset.dlSize || "").trim();
      if (existingSize) {
        if (!sizeCache.has(src)) sizeCache.set(src, existingSize);
      } else if (sizeCache.has(src)) {
        applySizeToBtn(btn, sizeCache.get(src));
      } else if (sizeObs && !btn.dataset.dlSizeWatched) {
        btn.dataset.dlSizeWatched = "1";
        sizeObs.observe(btn);
      }
    });
  }

  function makeTopButton(id) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = id;
    btn.className = "icon-btn tc-dl-top-btn hidden";
    btn.title = "Downloads";
    btn.setAttribute("aria-label", "Downloads");
    btn.innerHTML = `
      <svg class="tc-dl-ring-svg" viewBox="0 0 36 36" width="28" height="28">
        <circle class="tc-dl-ring-bg" cx="18" cy="18" r="15" />
        <circle class="tc-dl-ring-fg" cx="18" cy="18" r="15" />
      </svg>
      <span class="tc-dl-top-arrow">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><polyline points="7 11 12 16 17 11"/><line x1="6" y1="20" x2="18" y2="20"/></svg>
      </span>
      <span class="tc-dl-top-count hidden">0</span>
    `;
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openDownloadsPanel();
    });
    return btn;
  }

  function ensureTopBarIcons() {
    const sbHeader = document.querySelector(".sidebar-header");
    if (sbHeader && !document.getElementById("tc-dl-top-sidebar")) {
      sbHeader.appendChild(makeTopButton("tc-dl-top-sidebar"));
    }
    const chActions = document.querySelector(".chat-header-actions");
    if (chActions && !document.getElementById("tc-dl-top-chat")) {
      chActions.insertBefore(makeTopButton("tc-dl-top-chat"), chActions.firstChild);
    }
    updateTopBarUI();
  }

  function updateTopBarUI() {
    const list = Array.from(downloads.values());
    const active = list.filter((d) => d.status === "downloading");
    const hasAny = list.length > 0;

    let avgPct = 100;
    if (active.length > 0) {
      avgPct = Math.round(active.reduce((s, d) => s + (d.progress || 0), 0) / active.length);
    }

    const circ = 2 * Math.PI * 15;
    const offset = circ - (Math.max(4, Math.min(100, avgPct)) / 100) * circ;

    ["tc-dl-top-sidebar", "tc-dl-top-chat"].forEach((id) => {
      const btn = document.getElementById(id);
      if (!btn) return;
      btn.classList.toggle("hidden", !hasAny);
      btn.classList.toggle("is-active", active.length > 0);
      btn.classList.toggle("is-done", hasAny && active.length === 0);

      const fg = btn.querySelector(".tc-dl-ring-fg");
      if (fg) {
        fg.style.strokeDasharray = String(circ.toFixed(1));
        fg.style.strokeDashoffset = String(offset.toFixed(1));
      }
      const badge = btn.querySelector(".tc-dl-top-count");
      if (badge) {
        badge.textContent = String(active.length > 0 ? active.length : list.length);
        badge.classList.toggle("hidden", list.length === 0);
      }
    });

    document.querySelectorAll(".tc-vid-dl-btn[data-dl-src]").forEach((btn) => {
      const src = btn.dataset.dlSrc;
      const isAlbum = btn.classList.contains("tc-album-dl");
      let latest = null;
      list.forEach((d) => {
        if (d.src === src) latest = d;
      });
      if (!latest) return;

      const sizeText =
        fmtBytes(latest.total || latest.loaded) ||
        btn.dataset.dlSize ||
        sizeCache.get(src) ||
        "";
      if (sizeText) {
        btn.dataset.dlSize = sizeText;
        sizeCache.set(src, sizeText);
      }

      btn.classList.toggle("downloading", latest.status === "downloading");
      btn.classList.toggle("done", latest.status === "done");

      if (latest.status === "downloading") {
        const label = !isAlbum && sizeText ? `${latest.progress || 0}% \u2022 ${esc(sizeText)}` : `${latest.progress || 0}%`;
        btn.innerHTML = `<span class="tc-vid-dl-pct">${label}</span>`;
      } else if (latest.status === "done") {
        btn.innerHTML = `${SVG_CHECK}<span class="tc-vid-dl-size">${esc(sizeText)}</span>`;
      } else {
        btn.innerHTML = `${isAlbum ? SVG_DL_SM : SVG_DL_MD}<span class="tc-vid-dl-size">${esc(sizeText)}</span>`;
      }
    });

    renderDownloadsPanelBody();
  }

  function startDownload(src, name) {
    if (!src) return;
    ensureTopBarIcons();

    for (const d of downloads.values()) {
      if (d.src === src && d.status === "downloading") {
        showToast("Already downloading (" + (d.progress || 0) + "%)");
        return d;
      }
      if (d.src === src && d.status === "done" && d.blobUrl) {
        triggerBrowserSave(d.blobUrl, d.name);
        showToast("Saved " + d.name);
        return d;
      }
    }

    const id = "dl_" + (++dlSeq);
    const cleanName = name || (src.split("/").pop() || "video.mp4").split("?")[0];
    const item = {
      id,
      src,
      name: cleanName,
      progress: 1,
      loaded: 0,
      total: 0,
      status: "downloading",
      blobUrl: "",
      xhr: null,
      ts: Date.now()
    };
    downloads.set(id, item);
    updateTopBarUI();
    showToast("Downloading " + cleanName + "...");

    const xhr = new XMLHttpRequest();
    item.xhr = xhr;
    xhr.open("GET", src, true);
    xhr.responseType = "blob";

    xhr.onprogress = (ev) => {
      item.loaded = ev.loaded || 0;
      item.total = ev.total || 0;
      if (ev.lengthComputable && ev.total > 0) {
        item.progress = Math.max(1, Math.min(99, Math.round((ev.loaded / ev.total) * 100)));
      } else {
        item.progress = Math.min(95, (item.progress || 5) + 4);
      }
      updateTopBarUI();
    };

    xhr.onload = () => {
      item.xhr = null;
      if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
        item.status = "done";
        item.progress = 100;
        item.loaded = xhr.response.size || item.loaded;
        item.total = xhr.response.size || item.total;
        try {
          item.blobUrl = URL.createObjectURL(xhr.response);
        } catch (_) {}
        updateTopBarUI();
        triggerBrowserSave(item.blobUrl || src, cleanName);
        showToast("Downloaded " + cleanName);
      } else {
        item.status = "error";
        updateTopBarUI();
        showToast("Download failed");
      }
    };

    xhr.onerror = () => {
      item.xhr = null;
      item.status = "error";
      updateTopBarUI();
      showToast("Download failed");
    };

    xhr.onabort = () => {
      item.xhr = null;
      item.status = "cancelled";
      updateTopBarUI();
    };

    xhr.send();
    return item;
  }

  function renderDownloadsPanelBody() {
    const body = document.getElementById("tcDlPanelBody");
    if (!body) return;
    const list = Array.from(downloads.values()).sort((a, b) => b.ts - a.ts);
    if (!list.length) {
      body.innerHTML = '<div class="tc-dl-empty">No downloads yet.</div>';
      return;
    }
    body.innerHTML = list
      .map((d) => {
        const sub =
          d.status === "downloading"
            ? (d.total ? fmtBytes(d.loaded) + " / " + fmtBytes(d.total) : fmtBytes(d.loaded)) + " (" + d.progress + "%)"
            : d.status === "done"
            ? "Completed \u2022 " + fmtBytes(d.total || d.loaded)
            : d.status === "cancelled"
            ? "Cancelled"
            : "Failed";
        const actionBtn =
          d.status === "downloading"
            ? `<button type="button" class="tc-dl-act-btn danger" data-dl-cancel="${d.id}">Cancel</button>`
            : d.status === "done"
            ? `<button type="button" class="tc-dl-act-btn" data-dl-save="${d.id}">Save</button>`
            : `<button type="button" class="tc-dl-act-btn" data-dl-retry="${d.id}">Retry</button>`;
        return `
          <div class="tc-dl-row">
            <div class="tc-dl-row-icon">${d.status === "done" ? "\u2705" : d.status === "downloading" ? "\u2B07\uFE0F" : "\u26A0\uFE0F"}</div>
            <div class="tc-dl-row-info">
              <div class="tc-dl-row-name">${esc(d.name)}</div>
              <div class="tc-dl-row-sub">${esc(sub)}</div>
              ${d.status === "downloading" ? `<div class="tc-dl-bar"><span style="width:${d.progress}%"></span></div>` : ""}
            </div>
            ${actionBtn}
          </div>
        `;
      })
      .join("");
  }

  function openDownloadsPanel() {
    let modal = document.getElementById("tcDlPanelModal");
    if (modal) {
      renderDownloadsPanelBody();
      return;
    }
    modal = document.createElement("div");
    modal.id = "tcDlPanelModal";
    modal.className = "tc-dl-modal-bg";
    modal.innerHTML = `
      <div class="tc-dl-modal-card">
        <div class="tc-dl-modal-head">
          <span>Downloads</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <button type="button" class="tc-dl-clear-btn" id="tcDlClearBtn">Clear Done</button>
            <button type="button" class="tc-dl-close-btn" id="tcDlCloseBtn">&times;</button>
          </div>
        </div>
        <div class="tc-dl-modal-body" id="tcDlPanelBody"></div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("#tcDlCloseBtn")) {
        modal.remove();
        return;
      }
      if (e.target.closest("#tcDlClearBtn")) {
        for (const [k, v] of downloads.entries()) {
          if (v.status !== "downloading") {
            if (v.blobUrl) { try { URL.revokeObjectURL(v.blobUrl); } catch (_) {} }
            downloads.delete(k);
          }
        }
        updateTopBarUI();
        return;
      }
      const cancelEl = e.target.closest("[data-dl-cancel]");
      if (cancelEl) {
        const d = downloads.get(cancelEl.dataset.dlCancel);
        if (d && d.xhr) d.xhr.abort();
        return;
      }
      const saveEl = e.target.closest("[data-dl-save]");
      if (saveEl) {
        const d = downloads.get(saveEl.dataset.dlSave);
        if (d) triggerBrowserSave(d.blobUrl || d.src, d.name);
        return;
      }
      const retryEl = e.target.closest("[data-dl-retry]");
      if (retryEl) {
        const d = downloads.get(retryEl.dataset.dlRetry);
        if (d) {
          downloads.delete(d.id);
          startDownload(d.src, d.name);
        }
      }
    });

    renderDownloadsPanelBody();
  }

  // Capture-phase click handler: clicking download pill or ? ONLY downloads (never plays video)
  document.addEventListener(
    "click",
    (e) => {
      const dlBtn = e.target.closest(".tc-vid-dl-btn, .tc-album-more-btn");
      if (!dlBtn) return;
      const src = dlBtn.dataset.dlSrc;
      const name = dlBtn.dataset.dlName || "video.mp4";
      if (!src) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      startDownload(src, name);
    },
    true
  );

  function bindMessageSizeObserver() {
    const mc = document.getElementById("messages-container");
    if (!mc || mc._tcDlSizeObs) return;
    mc._tcDlSizeObs = true;
    scanVideoButtons(mc);
    let scanTimer = 0;
    const obs = new MutationObserver(() => {
      if (scanTimer) return;
      scanTimer = setTimeout(() => {
        scanTimer = 0;
        scanVideoButtons(mc);
        updateTopBarUI();
      }, 120);
    });
    obs.observe(mc, { childList: true, subtree: true });
  }

  function boot() {
    ensureTopBarIcons();
    bindMessageSizeObserver();
    setTimeout(() => {
      ensureTopBarIcons();
      bindMessageSizeObserver();
    }, 700);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.TCDownloadManager = { startDownload, openDownloadsPanel, ensureTopBarIcons, scanVideoButtons };
})();
