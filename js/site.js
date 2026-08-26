/**
 * 简历页交互：测序峰图画布、基因组轨道、领域筛选、中英切换、主题。
 * 节点一律用 createElement / textContent，不拼接 HTML 字符串。
 */
(function () {
  "use strict";

  const PROJECTS = window.JX_PROJECTS || [];
  const DOMAINS = window.JX_DOMAINS || {};

  function readStore(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (err) {
      return fallback;
    }
  }

  const state = {
    lang: readStore("jx-lang", "zh"),
    theme: readStore("jx-theme-v2", "light"),
    filter: "all",
  };

  /**
   * 在 hero 背景画 Sanger 风格四色峰图（A/T/C/G），随时间缓慢漂移。
   * 尊重 prefers-reduced-motion：静止一帧即可。
   */
  function paintChromatogram(canvas) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const colors = ["#5b8def", "#e0a84a", "#d46a88", "#6bcb9a"];
    let t0 = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(ts) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const t = reduced ? 0 : (ts - t0) * 0.00018;

      colors.forEach(function (color, i) {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.15;
        ctx.globalAlpha = 0.85;
        for (let x = 0; x <= w; x += 3) {
          const n =
            Math.sin(x * 0.018 + t * (1.2 + i * 0.35) + i * 1.7) * 0.45 +
            Math.sin(x * 0.041 + t * 0.6 + i) * 0.22;
          const peak = Math.pow(Math.max(n, 0), 1.6);
          const y = h * 0.72 - peak * h * 0.52 - i * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      if (!reduced) requestAnimationFrame(draw);
    }

    resize();
    t0 = performance.now();
    draw(t0);
    window.addEventListener("resize", function () {
      resize();
      if (reduced) draw(t0);
    });
  }

  /** 按碱基着色填充序列带 */
  function fillTicker(el) {
    const cycle = "ATCGATCG";
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 180; i += 1) {
      const b = cycle[i % cycle.length];
      const span = document.createElement("span");
      span.dataset.b = b;
      span.textContent = b;
      frag.appendChild(span);
    }
    el.replaceChildren(frag);
  }

  function t(zh, en) {
    return state.lang === "en" ? en : zh;
  }

  function el(tag, className) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function renderTrack(root) {
    const frag = document.createDocumentFragment();
    PROJECTS.forEach(function (p) {
      const btn = el("button", "locus");
      btn.type = "button";
      btn.dataset.id = p.id;
      btn.dataset.domain = p.domain;
      btn.setAttribute("aria-label", p.repo);
      const label = el("span", "locus-id");
      label.textContent = p.id;
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        const card = document.getElementById("proj-" + p.id);
        if (!card) return;
        card.scrollIntoView({ behavior: "smooth", block: "center" });
        const link = card.querySelector("a");
        if (link) link.focus();
      });
      frag.appendChild(btn);
    });
    root.replaceChildren(frag);
  }

  function renderCards(root) {
    const frag = document.createDocumentFragment();
    PROJECTS.forEach(function (p) {
      const domain = DOMAINS[p.domain] || {};
      const card = el("article", "gff-card");
      card.id = "proj-" + p.id;
      card.dataset.domain = p.domain;

      const header = document.createElement("header");
      const locus = el("span", "gff-id");
      locus.textContent = p.stars ? p.locus + " ★" + p.stars : p.locus;
      const status = el("span", "gff-status");
      status.textContent = p.status;
      header.append(locus, status);

      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = p.repo;
      title.appendChild(link);

      const product = el("p", "product");
      product.setAttribute("data-zh", p.nameZh + " · " + (domain.zh || ""));
      product.setAttribute("data-en", p.nameEn + " · " + (domain.en || ""));

      const desc = document.createElement("p");
      desc.setAttribute("data-zh", p.descZh);
      desc.setAttribute("data-en", p.descEn);

      const attrs = el("div", "attrs");
      const seen = {};
      [p.language].concat(p.stack).forEach(function (s) {
        if (!s || seen[s]) return;
        seen[s] = true;
        if (attrs.childElementCount >= 5) return;
        const chip = document.createElement("span");
        chip.textContent = s;
        attrs.appendChild(chip);
      });

      card.append(header, title, product, desc, attrs);
      frag.appendChild(card);
    });
    root.replaceChildren(frag);
  }

  function applyLang() {
    document.documentElement.lang = state.lang === "en" ? "en" : "zh-CN";
    document.querySelectorAll("[data-zh]").forEach(function (node) {
      node.textContent = t(node.getAttribute("data-zh"), node.getAttribute("data-en"));
    });
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.setAttribute("aria-pressed", state.lang === "en" ? "true" : "false");
      langBtn.textContent = state.lang === "en" ? "中文" : "EN";
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute(
      "data-theme",
      state.theme === "light" ? "light" : "dark"
    );
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
      btn.textContent = state.theme === "light" ? "NIGHT" : "DAY";
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", state.theme === "light" ? "#f3fafc" : "#07131a");
    }
  }

  function applyFilter() {
    document.querySelectorAll(".gff-card").forEach(function (card) {
      const show = state.filter === "all" || card.dataset.domain === state.filter;
      card.hidden = !show;
    });
    document.querySelectorAll(".filters button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.dataset.filter === state.filter ? "true" : "false");
    });
    document.querySelectorAll(".locus").forEach(function (btn) {
      btn.classList.toggle(
        "is-active",
        state.filter === "all" || btn.dataset.domain === state.filter
      );
    });
  }

  function observeActiveLocus() {
    const buttons = document.querySelectorAll(".locus");
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.id.replace("proj-", "");
          buttons.forEach(function (b) {
            if (state.filter === "all") b.classList.toggle("is-active", b.dataset.id === id);
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.2 }
    );
    document.querySelectorAll(".gff-card").forEach(function (card) {
      io.observe(card);
    });
  }

  function bindUi() {
    document.getElementById("lang-toggle")?.addEventListener("click", function () {
      state.lang = state.lang === "zh" ? "en" : "zh";
      try {
        localStorage.setItem("jx-lang", state.lang);
      } catch (err) {
        /* 隐私模式忽略 */
      }
      applyLang();
    });
    document.getElementById("theme-toggle")?.addEventListener("click", function () {
      state.theme = state.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("jx-theme-v2", state.theme);
      } catch (err) {
        /* 隐私模式忽略 */
      }
      applyTheme();
    });
    document.querySelectorAll(".filters button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.filter = btn.dataset.filter;
        applyFilter();
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const canvas = document.getElementById("chrom");
    if (canvas) paintChromatogram(canvas);
    const ticker = document.getElementById("seq-ticker");
    if (ticker) fillTicker(ticker);
    const track = document.getElementById("ideogram");
    // 轨道由数据绘制；项目卡片已写在 HTML 中，避免无 JS 时空白
    if (track && !track.querySelector(".locus")) renderTrack(track);
    const list = document.getElementById("gff-list");
    if (list && !list.querySelector(".gff-card")) renderCards(list);
    bindUi();
    applyTheme();
    applyLang();
    applyFilter();
    observeActiveLocus();
  });
})();
