/* ai2026 — shared chrome: frosted top bar (← Portfolio, brand, Courses · Prompt Library · Tools,
   sub-site switcher, theme, TH/EN) + footer. Plain script, load AFTER assets/aqua/aqua-ui.js.
   Links are computed from this script's own URL, so the site works under any sub-path
   (/ai2026/, /ai2026/courses/<slug>/, a fork, or localhost).
   Page usage:  <header id="site-top" data-page="courses|prompts|tools|course"></header>
                <footer id="site-foot"></footer>
   Exposes window.SITE = { base, portfolio, lang, t(key), extend(dict), apply(scope), url(path) }
   and fires a "site:lang" event on window when the language changes. */
(function () {
  "use strict";
  var me = document.currentScript;
  var base = new URL("../", me.src).href;          // .../ai2026/
  var portfolio = new URL("../", base).href;       // .../
  var LINE = "https://lin.ee/O83WAG3";
  var root = document.documentElement;

  var DICT = {
    th: {
      "nav.back": "Portfolio", "nav.courses": "คอร์ส", "nav.prompts": "Prompt Library", "nav.tools": "เครื่องมือ",
      "brand.sub": "My Courses", "sw.title": "เว็บไซต์ในเครือ", "sw.portfolio": "Portfolio", "sw.portfolio.d": "ประวัติ ผลงาน และงานวิจัย",
      "sw.courses": "My Courses", "sw.courses.d": "คอร์สเรียน AI และทักษะดิจิทัล", "sw.prompts": "Prompt Library",
      "sw.prompts.d": "คลัง Prompt พร้อมใช้ คัดลอกได้ทันที", "sw.tools": "เครื่องมือ", "sw.tools.d": "Gemini Gems และตัวอย่างแอป",
      "sw.certs": "All Certificates", "sw.certs.d": "ใบประกาศและรางวัลทั้งหมด", "sw.btn": "สลับเว็บไซต์",
      "line": "สอบถามทาง LINE", "theme": "สลับโหมดสว่าง/มืด", "menu": "เมนู", "lang": "Switch to English",
      "foot.line": "LINE OA", "copied": "คัดลอกแล้ว", "copy": "คัดลอก"
    },
    en: {
      "nav.back": "Portfolio", "nav.courses": "Courses", "nav.prompts": "Prompt Library", "nav.tools": "Tools",
      "brand.sub": "My Courses", "sw.title": "Sub-sites", "sw.portfolio": "Portfolio", "sw.portfolio.d": "Profile, work and research",
      "sw.courses": "My Courses", "sw.courses.d": "AI & digital-skills courses", "sw.prompts": "Prompt Library",
      "sw.prompts.d": "Ready-to-use prompts, one-click copy", "sw.tools": "Tools", "sw.tools.d": "Gemini Gems & example apps",
      "sw.certs": "All Certificates", "sw.certs.d": "Every certificate and award", "sw.btn": "Switch site",
      "line": "Ask on LINE", "theme": "Toggle light/dark", "menu": "Menu", "lang": "เปลี่ยนเป็นภาษาไทย",
      "foot.line": "LINE OA", "copied": "Copied", "copy": "Copy"
    }
  };

  var SITE = window.SITE = {
    base: base, portfolio: portfolio, line: LINE,
    lang: (function () { try { return localStorage.getItem("lang") || "th"; } catch (e) { return "th"; } })(),
    url: function (p) { return new URL(p, base).href; },
    t: function (k) { var d = DICT[SITE.lang] || DICT.th; return k in d ? d[k] : (k in DICT.th ? DICT.th[k] : k); },
    extend: function (dict) {
      Object.keys(dict).forEach(function (l) { DICT[l] = DICT[l] || {}; Object.keys(dict[l]).forEach(function (k) { DICT[l][k] = dict[l][k]; }); });
      SITE.apply();
    },
    apply: function (scope) {
      (scope || document).querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = SITE.t(n.getAttribute("data-i18n")); });
      (scope || document).querySelectorAll("[data-i18n-ph]").forEach(function (n) { n.placeholder = SITE.t(n.getAttribute("data-i18n-ph")); });
      (scope || document).querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", SITE.t(n.getAttribute("data-i18n-aria"))); });
    },
    setLang: function (l) {
      SITE.lang = l; root.lang = l;
      try { localStorage.setItem("lang", l); } catch (e) {}
      var b = document.getElementById("site-lang");
      if (b) { b.textContent = l === "th" ? "EN" : "ไทย"; b.title = SITE.t("lang"); b.setAttribute("aria-label", SITE.t("lang")); }
      SITE.apply();
      window.dispatchEvent(new CustomEvent("site:lang", { detail: l }));
    }
  };
  root.lang = SITE.lang;

  var ICON = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    sun: '<svg class="i-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg>',
    moon: '<svg class="i-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg>',
    burger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5c0 4.1-3.6 7.5-8 7.5-1 0-2-.2-2.9-.5L4 20l1.3-3.6A7.2 7.2 0 0 1 4 11.5C4 7.4 7.6 4 12 4s8 3.4 8 7.5z"/></svg>'
  };

  function topbar(page) {
    var links = [["courses", "./", "nav.courses"], ["prompts", "prompts.html", "nav.prompts"], ["tools", "tools.html", "nav.tools"]];
    var nav = links.map(function (l) {
      var on = l[0] === page || (page === "course" && l[0] === "courses");
      return '<a href="' + SITE.url(l[1]) + '"' + (on ? ' class="is-active" aria-current="page"' : "") + ' data-i18n="' + l[2] + '"></a>';
    }).join("");
    var sw = [
      [portfolio, "sw.portfolio", "other"], [SITE.url("./"), "sw.courses", "courses"], [SITE.url("prompts.html"), "sw.prompts", "prompts"],
      [SITE.url("tools.html"), "sw.tools", "tools"], [portfolio + "certificates.html", "sw.certs", "other"]
    ].map(function (s) {
      return '<a href="' + s[0] + '"' + (s[2] === page ? ' aria-current="page"' : "") + '><b data-i18n="' + s[1] + '"></b><small data-i18n="' + s[1] + '.d"></small></a>';
    }).join("");
    return '<div class="aq-topbar"><div class="aq-wrap"><div class="aq-topbar__in aq-glass">' +
      '<a class="aq-back" href="' + portfolio + '"><span aria-hidden="true">←</span> <span data-i18n="nav.back"></span></a>' +
      '<a class="aq-brand" href="' + SITE.url("./") + '"><i class="aq-dot"></i>THIRAYUME<span class="sub"><span class="sep">&nbsp;/&nbsp;</span><span data-i18n="brand.sub"></span></span></a>' +
      '<nav class="aq-nav" id="site-nav" aria-label="ai2026">' + nav +
        '<a class="site-nav-line" href="' + LINE + '" target="_blank" rel="noopener" data-i18n="line"></a></nav>' +
      '<div class="aq-tools">' +
        '<a class="aq-btn aq-btn--sm site-line" href="' + LINE + '" target="_blank" rel="noopener">' + ICON.chat + '<span data-i18n="line"></span></a>' +
        '<div class="aq-switcher"><button class="aq-iconbtn" type="button" data-aq-switcher-btn aria-haspopup="true" aria-expanded="false" data-i18n-aria="sw.btn" title="Switch site">' + ICON.grid + '</button>' +
          '<div class="aq-switcher__menu" role="menu"><div class="aq-switcher__head" data-i18n="sw.title"></div>' + sw + '</div></div>' +
        '<button class="aq-iconbtn" type="button" data-aq-theme aria-pressed="false" data-i18n-aria="theme">' + ICON.sun + ICON.moon + '</button>' +
        '<button class="aq-iconbtn" type="button" id="site-lang"></button>' +
        '<button class="aq-iconbtn aq-burger" type="button" data-aq-burger aria-controls="site-nav" aria-expanded="false" data-i18n-aria="menu">' + ICON.burger + '</button>' +
      '</div></div></div></div>';
  }

  function footer() {
    return '<div class="aq-wrap site-foot__in"><span>© ' + new Date().getFullYear() + ' Thirayu Meererksom — ถิรายุ มีฤกษ์สม</span>' +
      '<span class="site-foot__links"><a href="' + portfolio + '">Portfolio</a><a href="' + SITE.url("./") + '" data-i18n="sw.courses"></a>' +
      '<a href="' + SITE.url("prompts.html") + '" data-i18n="nav.prompts"></a><a href="' + SITE.url("tools.html") + '" data-i18n="nav.tools"></a>' +
      '<a href="' + LINE + '" target="_blank" rel="noopener" data-i18n="foot.line"></a></span></div>';
  }

  function boot() {
    var top = document.getElementById("site-top"), foot = document.getElementById("site-foot");
    if (top) top.innerHTML = topbar(top.getAttribute("data-page") || "courses");
    if (foot) { foot.classList.add("site-foot"); foot.innerHTML = footer(); }
    document.addEventListener("click", function (e) {
      if (e.target.closest("#site-lang")) { SITE.setLang(SITE.lang === "th" ? "en" : "th"); window.AQ && AQ.sfx && AQ.sfx("tick"); }
    });
    SITE.setLang(SITE.lang);
    if (window.AQ) {
      AQ.setTheme(AQ.getTheme());
      var bar = document.querySelector(".aq-topbar");
      if (bar) { var on = function () { bar.classList.toggle("is-scrolled", window.scrollY > 24); }; on(); window.addEventListener("scroll", on, { passive: true }); }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();

  /* shared clipboard helper (navigator.clipboard with a textarea fallback for http/file) */
  SITE.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(function () { return legacy(text); });
    return legacy(text);
  };
  function legacy(text) {
    return new Promise(function (res, rej) {
      var ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0"; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? res() : rej(new Error("copy failed")); } catch (e) { rej(e); } finally { ta.remove(); }
    });
  }
})();
