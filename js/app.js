/* ==========================================================================
   Tendou Kei Wiki — Core App: Sidebar Shell, Settings Modal, Theme,
   WebAudio UI SFX, Canvas Click FX & Dual-Mode Data Loader
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "kei_wiki_theme",
    volume: "kei_wiki_volume",
    muted: "kei_wiki_muted",
    fx: "kei_wiki_fx",
  };

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  const state = {
    theme: safeGet(STORAGE_KEYS.theme) || "day",
    volume: Number(safeGet(STORAGE_KEYS.volume) ?? 45),
    muted: safeGet(STORAGE_KEYS.muted) === "1",
    fx: safeGet(STORAGE_KEYS.fx) !== "0",
    audioCtx: null,
  };

  function applyTheme(theme) {
    state.theme = theme === "night" ? "night" : "day";
    if (state.theme === "night") {
      document.documentElement.setAttribute("data-theme", "night");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    safeSet(STORAGE_KEYS.theme, state.theme);
    document.querySelectorAll("[data-theme-choice]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-theme-choice") === state.theme);
    });
  }

  // Apply saved theme immediately to prevent FOUC
  applyTheme(state.theme);

  // Synthesized Blue Archive–style crisp UI feedback sound (zero external audio files)
  function playUiSound(type) {
    if (state.muted || state.volume <= 0) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!state.audioCtx) state.audioCtx = new AudioContextCtor();
      if (state.audioCtx.state === "suspended") state.audioCtx.resume();

      const ctx = state.audioCtx;
      const now = ctx.currentTime;
      const gain = ctx.createGain();
      const osc = ctx.createOscillator();
      const vol = (state.volume / 100) * 0.14;

      if (type === "open") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
      } else {
        osc.type = "sine";
        osc.frequency.setValueAtTime(920, now);
        osc.frequency.exponentialRampToValueAtTime(1320, now + 0.055);
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch (_) {
      // Ignore autoplay restrictions
    }
  }

  // Canvas Click FX (Millennium geometric halo ring + diamond sparks)
  function initCanvasFx() {
    const canvas = document.createElement("canvas");
    canvas.className = "ba-fx-canvas";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    let particles = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function spawnBurst(x, y) {
      if (!state.fx) return;
      const isNight = state.theme === "night";
      particles.push({
        kind: "ring",
        x,
        y,
        r: 4,
        maxR: 34,
        alpha: 0.72,
        color: isNight ? "#57c8ff" : "#3bb0ee",
      });
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.4;
        const speed = 1.6 + Math.random() * 1.9;
        particles.push({
          kind: "diamond",
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 3 + Math.random() * 2.5,
          alpha: 0.9,
          color: i % 2 === 0 ? (isNight ? "#ffd24a" : "#f6c92d") : (isNight ? "#7fd8ff" : "#48b8f0"),
        });
      }
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const next = [];
      for (const p of particles) {
        if (p.kind === "ring") {
          p.r += (p.maxR - p.r) * 0.2;
          p.alpha -= 0.045;
          if (p.alpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
            next.push(p);
          }
        } else {
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.alpha -= 0.042;
          if (p.alpha > 0.02) {
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.translate(p.x, p.y);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
            next.push(p);
          }
        }
      }
      particles = next;
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("pointerdown", (e) => {
      spawnBurst(e.clientX, e.clientY);
      if (e.target.closest("a, button, .item-card, .protocol-card, .theme-choice-card")) {
        playUiSound("click");
      }
    });
  }

  // Shared SVG Icon Helpers
  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09c-.66 0-1.25.4-1.51 1z"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    disc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    license: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 7v5c0 5 5 8 9 10 4-2 9-5 9-10V7z"/><path d="m8 12 3 3 5-6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    chevron: '<svg class="menu-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  };

  const NAV_ITEMS = [
    {
      page: "index",
      href: "./index.html",
      icon: ICONS.user,
      short: "人物",
      long: "详情",
      anchors: [
        { href: "#data", label: "面板数据" },
        { href: "#lore", label: "更新日志 / 档案" },
        { href: "#ability", label: "角色被动" },
        { href: "#growth", label: "成长里程碑" },
        { href: "#info", label: "核心机制" },
        { href: "#item", label: "物品总览" },
      ],
    },
    {
      page: "items",
      href: "./items.html",
      icon: ICONS.box,
      short: "物品",
      long: "清单",
    },
    {
      page: "protocols",
      href: "./protocols.html",
      icon: ICONS.disc,
      short: "协议",
      long: "图鉴",
      anchors: [
        { href: "#combat", label: "战斗协议" },
        { href: "#life", label: "万象协议" },
        { href: "#basic", label: "基础协议" },
        { href: "#analysis", label: "装备解析" },
      ],
    },
    {
      page: "tech",
      href: "./tech.html",
      icon: ICONS.flask,
      short: "科技",
      long: "手记",
      anchors: [
        { href: "#stations", label: "四阶实验室" },
        { href: "#tree", label: "科技研究树" },
        { href: "#taskbook", label: "冒险手记" },
      ],
    },
    {
      page: "guide",
      href: "./guide.html",
      icon: ICONS.bolt,
      short: "工业",
      long: "指南",
      anchors: [
        { href: "#power", label: "电力网络" },
        { href: "#signal", label: "信号自动化" },
        { href: "#drone", label: "旋翼无人机" },
        { href: "#crops", label: "作物基因变异" },
        { href: "#skins", label: "皮肤与衍生" },
      ],
    },
    {
      page: "feedback",
      href: "./feedback.html",
      icon: ICONS.chat,
      short: "意见",
      long: "反馈",
    },
    {
      page: "license",
      href: "./license.html",
      icon: ICONS.license,
      short: "版权",
      long: "与授权",
    },
    {
      page: "about",
      href: "./about.html",
      icon: ICONS.info,
      short: "关于",
      long: "配置",
      anchors: [
        { href: "#info", label: "模组信息" },
        { href: "#config", label: "模组配置" },
        { href: "#commands", label: "测试指令" },
        { href: "#compat", label: "模组兼容" },
      ],
    },
  ];

  function renderSidebar(activePage) {
    const mount = document.getElementById("wiki-sidebar");
    if (!mount) return;

    const ver = (window.KEI_WIKI_DATA && window.KEI_WIKI_DATA.config && window.KEI_WIKI_DATA.config.version) || "1.0.0";
    let navHtml = "";
    for (const item of NAV_ITEMS) {
      const isActive = item.page === activePage;
      const hasAnchors = isActive && item.anchors && item.anchors.length > 0;
      if (hasAnchors) {
        const subHtml = item.anchors
          .map((a, idx) => `<a href="${a.href}" class="${idx === 0 ? "active-anchor" : ""}">${a.label}</a>`)
          .join("");
        navHtml += `
          <div class="menu-category is-active is-open">
            <button type="button" class="menu-toggle" aria-expanded="true">
              <span class="menu-label">${item.icon}<span>${item.short}<span class="lh-long">${item.long}</span></span></span>
              ${ICONS.chevron}
            </button>
            <div class="submenu">${subHtml}</div>
          </div>`;
      } else {
        navHtml += `
          <div class="menu-category ${isActive ? "is-active" : ""}">
            <a class="menu-link" href="${item.href}">
              <span class="menu-label">${item.icon}<span>${item.short}<span class="lh-long">${item.long}</span></span></span>
            </a>
          </div>`;
      }
    }

    mount.innerHTML = `
      <div class="sidebar-header">
        <a class="sidebar-brand" href="./index.html">
          ${ICONS.book}
          <span>知识库导航</span>
        </a>
        <button type="button" class="wiki-settings-trigger" id="openSettingsBtn" aria-label="设置" aria-haspopup="dialog">
          ${ICONS.gear}
        </button>
      </div>
      <nav class="menu" aria-label="主导航">${navHtml}</nav>
      <div class="sidebar-footer">
        <span>天童柯伊·工业革命</span>
        <span class="sidebar-ver-pill">v${ver}</span>
      </div>`;

    mount.querySelectorAll(".menu-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.closest(".menu-category");
        const open = cat.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    // Scrollspy for submenu anchors
    const anchorLinks = Array.from(mount.querySelectorAll(".submenu a"));
    if (anchorLinks.length > 0) {
      const sections = anchorLinks
        .map((a) => ({ a, el: document.querySelector(a.getAttribute("href")) }))
        .filter((x) => x.el);

      anchorLinks.forEach((a) => {
        a.addEventListener("click", () => {
          anchorLinks.forEach((l) => l.classList.remove("active-anchor"));
          a.classList.add("active-anchor");
        });
      });

      const onScroll = () => {
        const y = window.scrollY + 140;
        let current = sections[0];
        for (const s of sections) {
          if (s.el.offsetTop <= y) current = s;
        }
        if (current) {
          anchorLinks.forEach((l) => l.classList.toggle("active-anchor", l === current.a));
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function renderSettingsModal() {
    const backdrop = document.createElement("div");
    backdrop.className = "wiki-settings-backdrop";
    backdrop.id = "wikiSettingsModal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Wiki 设置");

    backdrop.innerHTML = `
      <div class="wiki-settings-dialog">
        <div class="wiki-settings-head">
          <div>
            <h3>设置</h3>
            <div class="gold-accent-bar" style="margin-top:6px;width:36px;"></div>
          </div>
          <button type="button" class="icon-btn" id="closeSettingsBtn" aria-label="关闭">${ICONS.close}</button>
        </div>
        <div class="wiki-settings-body">
          <div>
            <div class="setting-group-label"><span>界面配色</span><span>昼 / 夜主题</span></div>
            <div class="theme-choice-grid">
              <button type="button" class="theme-choice-card" data-theme-choice="day">
                <div class="theme-swatch is-day"></div>
                <span>蔚蓝昼间</span>
              </button>
              <button type="button" class="theme-choice-card" data-theme-choice="night">
                <div class="theme-swatch is-night"></div>
                <span>千年夜间</span>
              </button>
            </div>
          </div>

          <div>
            <div class="setting-group-label">
              <span>交互音效</span>
              <span id="volReadout">${state.muted ? "静音" : state.volume + "%"}</span>
            </div>
            <div class="audio-row">
              <input type="range" id="volSlider" min="0" max="100" value="${state.volume}">
              <button type="button" class="ba-btn" id="muteBtn">${state.muted ? "取消静音" : "静音"}</button>
              <button type="button" class="ba-btn is-primary" id="testSfxBtn">试听</button>
            </div>
          </div>

          <div>
            <div class="setting-group-label">
              <span>点击光效（Canvas FX）</span>
              <button type="button" class="ba-btn" id="toggleFxBtn">${state.fx ? "已开启" : "已关闭"}</button>
            </div>
          </div>
        </div>
      </div>`;

    document.body.appendChild(backdrop);

    const openBtn = document.getElementById("openSettingsBtn");
    const closeBtn = document.getElementById("closeSettingsBtn");
    const volSlider = document.getElementById("volSlider");
    const volReadout = document.getElementById("volReadout");
    const muteBtn = document.getElementById("muteBtn");
    const testSfxBtn = document.getElementById("testSfxBtn");
    const toggleFxBtn = document.getElementById("toggleFxBtn");

    function open() {
      backdrop.classList.add("is-open");
      applyTheme(state.theme);
      playUiSound("open");
    }
    function close() {
      backdrop.classList.remove("is-open");
    }

    if (openBtn) openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("is-open")) close();
    });

    backdrop.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.getAttribute("data-theme-choice"));
      });
    });

    volSlider.addEventListener("input", () => {
      state.volume = Number(volSlider.value);
      state.muted = state.volume === 0;
      safeSet(STORAGE_KEYS.volume, String(state.volume));
      safeSet(STORAGE_KEYS.muted, state.muted ? "1" : "0");
      volReadout.textContent = state.muted ? "静音" : state.volume + "%";
      muteBtn.textContent = state.muted ? "取消静音" : "静音";
    });

    muteBtn.addEventListener("click", () => {
      state.muted = !state.muted;
      safeSet(STORAGE_KEYS.muted, state.muted ? "1" : "0");
      volReadout.textContent = state.muted ? "静音" : state.volume + "%";
      muteBtn.textContent = state.muted ? "取消静音" : "静音";
    });

    testSfxBtn.addEventListener("click", () => {
      const wasMuted = state.muted;
      if (wasMuted) state.muted = false;
      playUiSound("open");
      state.muted = wasMuted;
    });

    toggleFxBtn.addEventListener("click", () => {
      state.fx = !state.fx;
      safeSet(STORAGE_KEYS.fx, state.fx ? "1" : "0");
      toggleFxBtn.textContent = state.fx ? "已开启" : "已关闭";
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function loadWikiData(key) {
    if (window.KEI_WIKI_DATA && window.KEI_WIKI_DATA[key]) {
      return window.KEI_WIKI_DATA[key];
    }
    const resp = await fetch("./data/" + key + ".json");
    if (!resp.ok) throw new Error("Failed to load " + key);
    return resp.json();
  }

  // A research node may unlock an item without having its own crafting recipe.
  function researchItems(node, items) {
    if (!node) return [];
    if (node.id === "kei_sensors") {
      return items.filter((item) => /^kei_sensor_/.test(item.id));
    }
    const direct = items.filter((item) => item.research_id === node.id);
    if (direct.length) return direct;
    for (const key of [node.recipe, node.id, node.prefab, node.prefab && node.prefab + "_item"]) {
      if (!key) continue;
      const match = items.find((item) => item.id === key) || items.find((item) => item.prefab === key);
      if (match) return [match];
    }
    return [];
  }

  function initHeaderHomeButton() {
    document.querySelectorAll("[data-home-btn]").forEach((el) => {
      el.innerHTML = ICONS.home;
    });
  }

  window.KeiWiki = {
    ICONS,
    escapeHtml,
    loadWikiData,
    researchItems,
    playUiSound,
    init(pageName) {
      renderSidebar(pageName);
      renderSettingsModal();
      initHeaderHomeButton();
      initCanvasFx();
    },
  };
})();
