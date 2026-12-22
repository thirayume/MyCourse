/* ai2026 — shared chrome: frosted top bar (← Portfolio, brand, Courses · Prompt Library · Tools,
   sub-site switcher, theme, TH/EN) + footer. Plain script, load AFTER assets/aqua/aqua-ui.js.
   Links are computed from this script's own URL, so the site works under any sub-path
   (/MyCourse/, /MyCourse/courses/<slug>/, a fork, or localhost).
   Page usage:  <header id="site-top" data-page="courses|prompts|tools|course"></header>
                <footer id="site-foot"></footer>
   Exposes window.SITE = { base, portfolio, lang, t(key), extend(dict), apply(scope), url(path) }
   and fires a "site:lang" event on window when the language changes. */
(function () {
  "use strict";
  var me = document.currentScript;
  var base = new URL("../", me.src).href;          // .../MyCourse/
  var portfolio = new URL("../", base).href;       // .../
  var LINE = "https://lin.ee/O83WAG3";
  var root = document.documentElement;

  var DICT = {
    th: {
      "nav.back": "Portfolio", "nav.courses": "คอร์สทั้งหมด", "nav.prompts": "Prompt Library", "nav.tools": "เครื่องมือ", "nav.my": "คอร์สของฉัน", "nav.home": "หน้าหลัก LMS", "mega.all": "ดูคอร์สทั้งหมด", "mega.n": "{n} คอร์ส",
      "brand.sub": "My Courses", "sw.title": "เว็บไซต์ในเครือ", "sw.portfolio": "Portfolio", "sw.portfolio.d": "ประวัติ ผลงาน และงานวิจัย",
      "sw.courses": "My Courses", "sw.courses.d": "คอร์สเรียน AI และทักษะดิจิทัล", "sw.prompts": "Prompt Library",
      "sw.prompts.d": "คลัง Prompt พร้อมใช้ คัดลอกได้ทันที", "sw.tools": "เครื่องมือ", "sw.tools.d": "Gemini Skills และตัวอย่างแอป",
      "sw.certs": "All Certificates", "sw.certs.d": "ใบประกาศและรางวัลทั้งหมด", "sw.btn": "สลับเว็บไซต์",
      "line": "สอบถามทาง LINE", "theme": "สลับโหมดสว่าง/มืด", "menu": "เมนู", "lang": "Switch to English",
      "foot.line": "LINE OA", "foot.privacy": "ความเป็นส่วนตัว", "foot.terms": "เงื่อนไขการใช้งาน", "copied": "คัดลอกแล้ว", "copy": "คัดลอก",
      "acct.admin": "ผู้ดูแลระบบ", "acct.in": "เข้าสู่ระบบ", "acct.out": "ออกจากระบบ", "acct.tip": "เข้าสู่ระบบด้วย Google เพื่อเก็บความคืบหน้าไว้ทุกอุปกรณ์"
    },
    en: {
      "nav.back": "Portfolio", "nav.courses": "All courses", "nav.prompts": "Prompt Library", "nav.tools": "Tools", "nav.my": "My learning", "nav.home": "LMS home", "mega.all": "Browse all courses", "mega.n": "{n} courses",
      "brand.sub": "My Courses", "sw.title": "Sub-sites", "sw.portfolio": "Portfolio", "sw.portfolio.d": "Profile, work and research",
      "sw.courses": "My Courses", "sw.courses.d": "AI & digital-skills courses", "sw.prompts": "Prompt Library",
      "sw.prompts.d": "Ready-to-use prompts, one-click copy", "sw.tools": "Tools", "sw.tools.d": "Gemini Skills & example apps",
      "sw.certs": "All Certificates", "sw.certs.d": "Every certificate and award", "sw.btn": "Switch site",
      "line": "Ask on LINE", "theme": "Toggle light/dark", "menu": "Menu", "lang": "เปลี่ยนเป็นภาษาไทย",
      "foot.line": "LINE OA", "foot.privacy": "Privacy", "foot.terms": "Terms", "copied": "Copied", "copy": "Copy",
      "acct.admin": "Admin", "acct.in": "Sign in", "acct.out": "Sign out", "acct.tip": "Sign in with Google to keep your progress on every device"
    }
  };

  var SITE = window.SITE = {
    base: base, portfolio: portfolio, line: LINE,
    lang: (function () { try { return localStorage.getItem("lang") || "th"; } catch (e) { return "th"; } })(),
    url: function (p) { return new URL(p, base).href; },
    /* course catalog (tracks + courses + modules), fetched once per page */
    catalog: function () {
      if (!SITE._cat) SITE._cat = fetch(new URL("courses/catalog.json", base).href, { cache: "no-cache" }).then(function (r) { return r.json(); });
      return SITE._cat;
    },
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

  var ACTIVE = { home: "", courses: "courses", catalog: "courses", track: "courses", course: "courses", learn: "courses", prompts: "prompts", tools: "tools", my: "my" };
  function topbar(page) {
    var on = ACTIVE[page] != null ? ACTIVE[page] : page;
    var links = [["courses", "courses/", "nav.courses"], ["prompts", "prompts.html", "nav.prompts"], ["tools", "tools.html", "nav.tools"], ["my", "my/", "nav.my"]];
    var nav = links.map(function (l) {
      var a = '<a href="' + SITE.url(l[1]) + '"' + (l[0] === on ? ' class="is-active" aria-current="page"' : "") + ' data-i18n="' + l[2] + '"></a>';
      return l[0] === "courses" ? '<div class="site-mega-wrap">' + a + '<div class="site-mega aq-glass" id="site-mega" role="menu"></div></div>' : a;
    }).join("");
    var sw = [
      [SITE.url("./"), "sw.courses", "home"], [SITE.url("prompts.html"), "sw.prompts", "prompts"], [SITE.url("tools.html"), "sw.tools", "tools"],
      [portfolio, "sw.portfolio", "other"], [portfolio + "certificates.html", "sw.certs", "other"]
    ].map(function (s) {
      return '<a href="' + s[0] + '"' + (s[2] === page ? ' aria-current="page"' : "") + '><b data-i18n="' + s[1] + '"></b><small data-i18n="' + s[1] + '.d"></small></a>';
    }).join("");
    return '<div class="aq-topbar"><div class="aq-wrap"><div class="aq-topbar__in aq-glass">' +
      '<span class="aq-brand"><a class="aq-brand__home" href="' + portfolio + '" title="Portfolio"><i class="aq-dot"></i>THIRAYUME</a>' +
        '<span class="sub"><span class="sep">&nbsp;/&nbsp;</span><a class="aq-brand__lms" href="' + SITE.url("./") + '" title="' + SITE.t("nav.home") + '" data-i18n="brand.sub"></a></span></span>' +
      '<nav class="aq-nav" id="site-nav" aria-label="LMS">' + nav +
        '<a class="site-nav-line" href="' + LINE + '" target="_blank" rel="noopener" data-i18n="line"></a></nav>' +
      '<div class="aq-tools">' +
        '<a class="aq-btn aq-btn--sm site-admin" id="site-admin" href="' + portfolio + 'admin/#courses" hidden data-i18n="acct.admin"></a>' +
        '<button class="aq-btn aq-btn--sm site-acct" type="button" id="site-acct" hidden></button>' +
        '<a class="aq-btn aq-btn--sm site-line" href="' + LINE + '" target="_blank" rel="noopener">' + ICON.chat + '<span data-i18n="line"></span></a>' +
        '<div class="aq-switcher"><button class="aq-iconbtn" type="button" data-aq-switcher-btn aria-haspopup="true" aria-expanded="false" data-i18n-aria="sw.btn" title="Switch site">' + ICON.grid + '</button>' +
          '<div class="aq-switcher__menu" role="menu"><div class="aq-switcher__head" data-i18n="sw.title"></div>' + sw + '</div></div>' +
        '<button class="aq-iconbtn" type="button" data-aq-theme aria-pressed="false" data-i18n-aria="theme">' + ICON.sun + ICON.moon + '</button>' +
        '<button class="aq-iconbtn" type="button" id="site-lang"></button>' +
        '<button class="aq-iconbtn aq-burger" type="button" data-aq-burger aria-controls="site-nav" aria-expanded="false" data-i18n-aria="menu">' + ICON.burger + '</button>' +
      '</div></div></div></div>';
  }

  /* mega menu: the 5 tracks with their open courses */
  function mega() {
    var box = document.getElementById("site-mega"); if (!box) return;
    SITE.catalog().then(function (cat) {
      var en = SITE.lang === "en", e = function (x) { return String(x == null ? "" : x).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
      box.innerHTML = '<div class="site-mega__grid">' + cat.tracks.map(function (tr) {
        var list = cat.courses.filter(function (c) { return c.track === tr.k; }).sort(function (a, b) { return a.order - b.order; });
        return '<div class="site-mega__col"><a class="site-mega__tr" href="' + SITE.url("tracks/" + tr.k + "/") + '"><b>' + e(tr.name) + '</b><small>' +
          e(SITE.t("mega.n").replace("{n}", list.length)) + '</small></a>' +
          list.slice(0, 5).map(function (c) {
            return '<a class="site-mega__c" href="' + SITE.url("courses/" + c.slug + "/") + '">' + e(en && c.title_en ? c.title_en : c.title) +
              (c.status === "soon" ? ' <i>' + (en ? "soon" : "เร็วๆ นี้") + '</i>' : "") + '</a>';
          }).join("") + '</div>';
      }).join("") + '</div><a class="site-mega__all" href="' + SITE.url("courses/") + '">' + e(SITE.t("mega.all")) + ' →</a>';
    }).catch(function () {});
  }

  function footer() {
    return '<div class="aq-wrap site-foot__in"><span>© ' + new Date().getFullYear() + ' Thirayu Meererksom — ถิรายุ มีฤกษ์สม</span>' +
      '<span class="site-foot__links"><a href="' + SITE.url("./") + '" data-i18n="nav.home"></a><a href="' + SITE.url("courses/") + '" data-i18n="nav.courses"></a>' +
      '<a href="' + SITE.url("prompts.html") + '" data-i18n="nav.prompts"></a><a href="' + SITE.url("tools.html") + '" data-i18n="nav.tools"></a>' +
      '<a href="' + SITE.url("my/") + '" data-i18n="nav.my"></a><a href="' + portfolio + '">Portfolio</a>' +
      '<a href="' + LINE + '" target="_blank" rel="noopener" data-i18n="foot.line"></a>' +
      '<a href="' + SITE.url("privacy/") + '" data-i18n="foot.privacy"></a><a href="' + SITE.url("terms/") + '" data-i18n="foot.terms"></a></span></div>';
  }

  function boot() {
    var top = document.getElementById("site-top"), foot = document.getElementById("site-foot");
    if (top) { top.innerHTML = topbar(top.getAttribute("data-page") || "home"); mega(); window.addEventListener("site:lang", mega); }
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

  /* Neon sign-in (shared with the portfolio). Off until DB_URL is set in assets/aqua/thy-neon.js. */
  var acct = { enabled: false, user: null };
  function acctUi() {
    var b = document.getElementById("site-acct"), a = document.getElementById("site-admin"); if (!b) return;
    if (a) a.hidden = !(acct.enabled && acct.isAdmin);
    b.hidden = !acct.enabled; if (b.hidden) return;
    var who = acct.user && (acct.user.name || acct.user.email || "");
    b.textContent = acct.user ? SITE.t("acct.out") : SITE.t("acct.in");
    b.title = acct.user ? who : SITE.t("acct.tip");
  }
  document.addEventListener("thy-neon:change", function (e) { acct = e.detail; acctUi(); });
  window.addEventListener("site:lang", acctUi);
  document.addEventListener("click", function (e) {
    if (!e.target.closest("#site-acct") || !window.ThyNeon) return;
    if (acct.user) ThyNeon.signOut(); else ThyNeon.signIn();
  });
  (function () { var s = document.createElement("script"); s.type = "module"; s.src = base + "assets/aqua/thy-neon.js"; document.head.appendChild(s); })();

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
