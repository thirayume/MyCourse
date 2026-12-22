/* ai2026 LMS — renders every LMS page from courses/catalog.json.
   Load after assets/aqua/aqua-ui.js and assets/site.js, then call LMS.page(kind, arg):
     LMS.page("home") · LMS.page("catalog") · LMS.page("track", "gov") · LMS.page("course", "<slug>")
     LMS.page("learn") (reads ?c=<slug>&l=<lessonKey>) · LMS.page("my")
   Content model: Track → Course → Module → Lesson. A module item is either
     { src: "content/<file>.md" }  → split into lessons at prompt-card headings (A1 —, M03 —, Card 01 —, …)
     { activity: "bug-spotter" | "ar-lab" | "skills" }
   Lesson keys are "<file>.<id>" (e.g. prompt-marketing-brand-pack.M03) or "act.<activity>"; progress is kept in
   localStorage (lms.progress.v1) with the same keys, so it can later move to the database as-is. */
(function () {
  "use strict";
  var T = {
    th: {
      "l.free": "ฟรี", "l.paid": "เสียเงิน", "l.soon": "เร็วๆ นี้", "l.start": "เริ่มเรียน", "l.resume": "เรียนต่อ", "l.view": "ดูรายละเอียด",
      "l.enrol": "สมัครเรียนทาง LINE", "l.notify": "แจ้งความสนใจทาง LINE", "l.lessons": "{n} บทเรียน", "l.modules": "{n} โมดูล", "l.courses": "{n} คอร์ส",
      "l.home": "หน้าหลัก LMS", "l.all": "คอร์สทั้งหมด", "l.alltr": "ทุกกลุ่ม", "l.anyacc": "ทุกแบบ", "l.empty": "ไม่พบคอร์สที่ตรงกับเงื่อนไข",
      "l.search": "ค้นหาคอร์ส เช่น หนังสือราชการ, การตลาด, เกม, PDPA…", "l.outcomes": "สิ่งที่จะได้เรียนรู้", "l.syllabus": "เนื้อหาหลักสูตร",
      "l.for": "เหมาะสำหรับ", "l.level": "ระดับ", "l.duration": "เนื้อหา", "l.format": "รูปแบบ", "l.self": "ออนไลน์ เรียนได้ทันทีด้วยตนเอง",
      "l.instructor": "ผู้สอน", "l.related": "คอร์สอื่นในกลุ่มเดียวกัน", "l.skills": "Gemini Skills ที่ใช้ในคอร์ส", "l.prompts": "Prompt ของกลุ่มนี้",
      "l.prompts.d": "คัดลอก Prompt จากทุกคอร์สในกลุ่มได้ที่ Prompt Library", "l.openlib": "เปิด Prompt Library", "l.path": "เส้นทางการเรียน",
      "l.othertr": "กลุ่มคอร์สอื่น", "l.done": "เรียนจบบทนี้", "l.undone": "ยกเลิกการทำเครื่องหมาย", "l.prev": "บทก่อนหน้า", "l.next": "บทถัดไป",
      "l.finish": "จบคอร์ส — กลับหน้าคอร์ส", "l.toc": "สารบัญ", "l.course": "รายละเอียดคอร์ส", "l.progress": "เรียนแล้ว {d}/{n}",
      "l.overview": "ภาพรวม", "l.copy": "คัดลอก Prompt", "l.copied": "คัดลอกแล้ว", "l.loading": "กำลังโหลด…", "l.err": "โหลดเนื้อหาไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง",
      "l.notfound": "ไม่พบคอร์สนี้", "l.soonbody": "คอร์สนี้กำลังเตรียมเนื้อหา แจ้งความสนใจทาง LINE เพื่อรับข่าวเมื่อเปิดสมัคร",
      "l.locked": "บทเรียนนี้สำหรับผู้ลงทะเบียน", "l.fullscreen": "เปิดเต็มหน้าจอ / เปิดห้องเรียนสด ↗", "l.open": "เปิด Skill",
      "l.my": "คอร์สของฉัน", "l.my.d": "คอร์สที่คุณเริ่มเรียนบนอุปกรณ์นี้ ความคืบหน้าจะซิงก์กับบัญชีผู้เรียนเมื่อเปิดระบบสมาชิก",
      "l.my.empty": "ยังไม่ได้เริ่มเรียนคอร์สใด เลือกคอร์สที่สนใจได้เลย", "l.reset": "ล้างความคืบหน้า",
      "act.bug-spotter": "เกม AI Bug Spotter", "act.ar-lab": "AR / Game Lab", "act.skills": "Gemini Skills", "l.activity": "กิจกรรม",
      "h.pill": "LMS · คอร์สเรียน AI", "h.title": "เรียน AI ให้ใช้ได้จริง ในงานของคุณ",
      "h.lead": "คอร์สออนไลน์และ Workshop จากประสบการณ์สอนและพัฒนาระบบจริง สำหรับธุรกิจ สาธารณสุข การศึกษา ประชาชน และภาครัฐ พร้อม Prompt ภาษาไทยที่คัดลอกไปใช้ได้ทันที",
      "h.browse": "เลือกคอร์ส", "h.tracks": "เลือกตามกลุ่มงานของคุณ", "h.tracks.d": "5 กลุ่มคอร์ส แต่ละกลุ่มมีเส้นทางเรียนจากพื้นฐานถึงใช้งานจริง",
      "h.feat": "คอร์สแนะนำ", "h.how": "เรียนอย่างไร", "h.s1": "เลือกคอร์ส", "h.s1.d": "ตามกลุ่มงาน ระดับ และเวลาที่มี",
      "h.s2": "เริ่มเรียน", "h.s2.d": "คอร์สฟรีเริ่มได้ทันที คอร์สเสียเงินและ On-site สมัครทาง LINE",
      "h.s3": "ทำตามบทเรียน", "h.s3.d": "ทุกบทมี Prompt พร้อมคัดลอก ตัวอย่าง และไฟล์ประกอบ", "h.s4": "นำไปใช้จริง",
      "h.s4.d": "ติดตามความคืบหน้า และสอนต่อในทีมของคุณ", "h.faq": "คำถามที่พบบ่อย",
      "f.q1": "คอร์สฟรีต้องสมัครสมาชิกไหม", "f.a1": "ไม่ต้อง กดเริ่มเรียนได้ทันที ความคืบหน้าจะบันทึกไว้ในเบราว์เซอร์ของคุณ",
      "f.q2": "ใช้ AI ตัวไหนในคอร์ส", "f.a2": "Prompt ใช้ได้กับ ChatGPT, Gemini และ Claude บทเรียนที่ต้องใช้เครื่องมือเฉพาะ เช่น Suno หรือ Google Flow จะระบุไว้ในบทนั้น",
      "f.q3": "ขอจัดอบรม On-site ให้หน่วยงานได้ไหม", "f.a3": "ได้ ทุกคอร์สปรับเป็น Workshop สำหรับองค์กร โรงเรียน และหน่วยงานรัฐได้ ติดต่อทาง LINE เพื่อรับใบเสนอราคา",
      "f.q4": "มีใบประกาศนียบัตรไหม", "f.a4": "ใบประกาศออนไลน์จะเปิดพร้อมระบบบัญชีผู้เรียน ปัจจุบันออกใบประกาศให้ผู้เข้าอบรม Workshop",
      "h.cta": "อยากให้จัดอบรมให้ทีมของคุณ?", "h.cta.d": "ออกแบบหลักสูตรตามงานจริงของหน่วยงาน ทั้งออนไลน์และ On-site",
      "i.name": "ถิรายุ มีฤกษ์สม", "i.role": "นักวิจัยปริญญาเอกและผู้นำด้านเทคโนโลยี · วิทยากร AI ให้หน่วยงานภาครัฐและเอกชน",
      "i.more": "ดูประวัติและผลงาน", "c.title": "คอร์สทั้งหมด", "c.lead": "เลือกตามกลุ่มงาน ระดับ หรือค้นหาจากหัวข้อที่สนใจ"
    },
    en: {
      "l.free": "Free", "l.paid": "Paid", "l.soon": "Coming soon", "l.start": "Start learning", "l.resume": "Continue", "l.view": "View course",
      "l.enrol": "Enrol on LINE", "l.notify": "Notify me on LINE", "l.lessons": "{n} lessons", "l.modules": "{n} modules", "l.courses": "{n} courses",
      "l.home": "LMS home", "l.all": "All courses", "l.alltr": "All tracks", "l.anyacc": "Any access", "l.empty": "No courses match.",
      "l.search": "Search courses — official letters, marketing, games, PDPA…", "l.outcomes": "What you'll learn", "l.syllabus": "Curriculum",
      "l.for": "Who it's for", "l.level": "Level", "l.duration": "Content", "l.format": "Format", "l.self": "Online, self-paced, start now",
      "l.instructor": "Instructor", "l.related": "More in this track", "l.skills": "Gemini Skills used in this course", "l.prompts": "Prompts for this track",
      "l.prompts.d": "Copy prompts from every course in this track in the Prompt Library.", "l.openlib": "Open Prompt Library", "l.path": "Learning path",
      "l.othertr": "Other tracks", "l.done": "Mark lesson complete", "l.undone": "Mark as not complete", "l.prev": "Previous", "l.next": "Next lesson",
      "l.finish": "Finish — back to course", "l.toc": "Contents", "l.course": "Course details", "l.progress": "{d}/{n} done",
      "l.overview": "Overview", "l.copy": "Copy prompt", "l.copied": "Copied", "l.loading": "Loading…", "l.err": "Couldn't load this content. Please refresh.",
      "l.notfound": "Course not found", "l.soonbody": "This course is being prepared. Ask on LINE to hear when enrolment opens.",
      "l.locked": "This lesson is for enrolled learners", "l.fullscreen": "Open full screen / live classroom ↗", "l.open": "Open Skill",
      "l.my": "My learning", "l.my.d": "Courses you started on this device. Progress will sync to your learner account once accounts open.",
      "l.my.empty": "You haven't started a course yet — pick one to begin.", "l.reset": "Clear progress",
      "act.bug-spotter": "AI Bug Spotter game", "act.ar-lab": "AR / Game Lab", "act.skills": "Gemini Skills", "l.activity": "Activity",
      "h.pill": "LMS · AI courses", "h.title": "Learn AI you can use in your real work",
      "h.lead": "Online courses and workshops built from real teaching and real systems — for business, healthcare, education, citizens and government — with Thai prompts you can copy and use today.",
      "h.browse": "Browse courses", "h.tracks": "Pick your track", "h.tracks.d": "Five tracks, each with a path from basics to real-world use.",
      "h.feat": "Featured courses", "h.how": "How it works", "h.s1": "Choose a course", "h.s1.d": "By track, level and the time you have",
      "h.s2": "Start learning", "h.s2.d": "Free courses start instantly; paid and on-site courses enrol via LINE",
      "h.s3": "Follow the lessons", "h.s3.d": "Every lesson has copy-ready prompts, examples and files", "h.s4": "Use it for real",
      "h.s4.d": "Track your progress and teach your team", "h.faq": "FAQ",
      "f.q1": "Do free courses need an account?", "f.a1": "No. Press Start and go — your progress is saved in your browser.",
      "f.q2": "Which AI tools are used?", "f.a2": "Prompts work with ChatGPT, Gemini and Claude. Lessons that need a specific tool, such as Suno or Google Flow, say so.",
      "f.q3": "Can you run an on-site workshop for us?", "f.a3": "Yes. Every course can become a workshop for companies, schools and agencies — ask on LINE for a quote.",
      "f.q4": "Is there a certificate?", "f.a4": "Online certificates arrive with learner accounts; workshop participants receive certificates today.",
      "h.cta": "Want training for your team?", "h.cta.d": "Curricula designed around your organisation's real work, online or on-site.",
      "i.name": "Thirayu Meererksom", "i.role": "PhD researcher & technology leader · AI trainer for public- and private-sector organisations",
      "i.more": "Profile & work", "c.title": "All courses", "c.lead": "Filter by track and level, or search for a topic."
    }
  };
  SITE.extend(T);
  var t = function (k, n) { var s = SITE.t(k); return n == null ? s : s.replace("{n}", n); };
  var en = function () { return SITE.lang === "en"; };
  var esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var CAT = null, STATS = null;   // STATS = courses/stats.json (prompt count etc., written by tools/build_pages.py)
  fetch(new URL("courses/stats.json", SITE.base).href, { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; })
    .then(function (s) { STATS = s; var n = document.getElementById("lms-np"); if (s && n) n.textContent = s.prompts; }).catch(function () {});

  /* ---------- urls ---------- */
  var U = {
    home: function () { return SITE.url("./"); },
    catalog: function (q) { return SITE.url("courses/") + (q || ""); },
    track: function (k) { return SITE.url("tracks/" + k + "/"); },
    course: function (c) { return SITE.url("courses/" + c.slug + "/") + (PREVIEW && !isOpen(c) ? "?preview=1" : ""); },
    learn: function (c, key) { return SITE.url("learn/") + "?c=" + encodeURIComponent(c.slug) + (key ? "&l=" + encodeURIComponent(key) : "") + (PREVIEW && !isOpen(c) ? "&preview=1" : ""); },
    content: function (p) { return SITE.url((CAT ? CAT.content_base : "courses/smart-teacher-day0/") + (p || "")); },
    cover: function (c) { return /^https?:/.test(c.cover) ? c.cover : U.content(c.cover); }
  };
  var title = function (c) { return en() && c.title_en ? c.title_en : c.title; };
  var mtitle = function (m) { return en() && m.title_en ? m.title_en : m.title; };
  var trackOf = function (k) { return (CAT.tracks.filter(function (x) { return x.k === k; })[0]) || { k: k, name: k, th: k }; };
  var trName = function (tr) { return en() ? tr.name : tr.th; };
  var isOpen = function (c) { return c.status !== "soon"; };
  /* ?preview=1 lets the author read a "soon" course's drafted lessons before it opens */
  var PREVIEW = /[?&]preview=1(&|$)/.test(location.search);

  /* ---------- progress (localStorage) ---------- */
  var PKEY = "lms.progress.v1";
  var P = {
    all: function () { try { return JSON.parse(localStorage.getItem(PKEY) || "{}"); } catch (e) { return {}; } },
    save: function (a) { try { localStorage.setItem(PKEY, JSON.stringify(a)); } catch (e) {} },
    get: function (slug) { return P.all()[slug] || { done: {}, last: "", ts: 0 }; },
    set: function (slug, fn) {
      var a = P.all(); a[slug] = a[slug] || { done: {}, last: "", ts: 0 };
      var before = Object.assign({}, a[slug].done);
      fn(a[slug]); a[slug].ts = Date.now(); P.save(a); Sync.diff(slug, before, a[slug].done);
    }
  };

  /* ---------- progress sync (Neon lms_progress; RLS = own rows only) ----------
     localStorage stays the source the UI reads. When signed in: pull + merge once, push what the
     server lacks, then mirror every tick/untick. Signed out or Neon off = local only, as before. */
  var Sync = {
    on: false, redraw: null,
    db: function () { return Sync.on && window.ThyNeon && ThyNeon.db; },
    diff: function (slug, before, after) {
      var db = Sync.db(); if (!db) return;
      var add = Object.keys(after).filter(function (k) { return !before[k]; }).map(function (k) { return { course_slug: slug, lesson_key: k, done_at: new Date(after[k]).toISOString() }; });
      var del = Object.keys(before).filter(function (k) { return !after[k]; });
      if (add.length) db.from("lms_progress").upsert(add, { onConflict: "user_id,course_slug,lesson_key", ignoreDuplicates: true }).then(Sync.warn);
      if (del.length) db.from("lms_progress").delete().eq("course_slug", slug).in("lesson_key", del).then(Sync.warn);
    },
    clear: function () { var db = Sync.db(); if (db) db.from("lms_progress").delete().neq("course_slug", "").then(Sync.warn); },
    warn: function (r) { if (r && r.error) console.warn("[lms] progress sync:", r.error.message); },
    merge: function () {
      var db = Sync.db(); if (!db) return;
      db.from("lms_progress").select("course_slug,lesson_key,done_at").then(function (r) {
        if (r.error) return Sync.warn(r);
        var a = P.all(), have = {}, changed = false;
        (r.data || []).forEach(function (row) {
          have[row.course_slug + "\u0000" + row.lesson_key] = 1;
          var c = a[row.course_slug] = a[row.course_slug] || { done: {}, last: "", ts: 0 };
          if (!c.done[row.lesson_key]) { var t = Date.parse(row.done_at) || Date.now(); c.done[row.lesson_key] = t; c.ts = Math.max(c.ts || 0, t); changed = true; }
        });
        var up = [];
        Object.keys(a).forEach(function (slug) { Object.keys(a[slug].done || {}).forEach(function (k) {
          if (!have[slug + "\u0000" + k]) up.push({ course_slug: slug, lesson_key: k, done_at: new Date(a[slug].done[k]).toISOString() });
        }); });
        if (up.length) db.from("lms_progress").upsert(up, { onConflict: "user_id,course_slug,lesson_key", ignoreDuplicates: true }).then(Sync.warn);
        if (changed) { P.save(a); if (Sync.redraw) Sync.redraw(); }
      });
    }
  };
  document.addEventListener("thy-neon:change", function (e) { Sync.on = !!(e.detail && e.detail.user); if (Sync.on) Sync.merge(); });

  /* ---------- markdown → lessons ---------- */
  var deEmoji = function (s) { return String(s).replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F\u200D]/gu, "").replace(/\s+/g, " ").trim(); };
  function isCard(level, text) {
    return (level === 2 && /^(Card|Prompt)\s+\S+\s+[—–-]/.test(text)) || (level <= 2 && /^[A-Z]{1,5}\d+(?:\.\d+)?\s+[—–-]\s/.test(text));
  }
  function cardCode(text) {
    var m = text.match(/^(?:Card|Prompt)\s+(\S+)\s+[—–-]\s+(.*)$/) || text.match(/^([A-Z]{1,5}\d+(?:\.\d+)?)\s+[—–-]\s+(.*)$/);
    return m ? { code: m[1], name: m[2].trim() } : null;
  }
  var MD = {};
  function fetchMd(src) {
    if (!MD[src]) MD[src] = fetch(U.content(src), { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(src); return r.text(); }).then(function (t) { return t.replace(/^\uFEFF?---\r?\n(?:[\s\S]*?\r?\n)?---\r?\n?/, ""); });  // CMS front matter, if any
    return MD[src];
  }
  function splitDoc(md, fileKey) {
    var lines = md.replace(/\r/g, "").split("\n"), heads = [], fence = null;
    lines.forEach(function (ln, i) {
      var f = ln.match(/^\s*(```+|~~~+)/);
      if (fence) { if (f && ln.trim().indexOf(fence) === 0) fence = null; return; }
      if (f) { fence = f[1]; return; }
      var h = ln.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
      if (h) heads.push({ i: i, level: h[1].length, text: deEmoji(h[2]) });
    });
    var cards = heads.filter(function (h) { return isCard(h.level, h.text); });
    var lvl = cards.length ? Math.min.apply(null, cards.map(function (h) { return h.level; })) : 1;
    var cuts = heads.filter(function (h, k) { return h.level <= lvl && !(k === 0 && h.level === 1 && !isCard(h.level, h.text)); });
    var segs = [], prev = 0;
    cuts.forEach(function (h) { if (h.i > prev || segs.length) segs.push({ from: prev, to: h.i, head: segs.length ? segs[segs.length - 1].nextHead : null }); prev = h.i; segs.length && (segs[segs.length - 1].nextHead = h); });
    // rebuild cleanly: segment k starts at cuts[k-1] (or 0) and ends at cuts[k] (or EOF)
    segs = []; var starts = [{ i: 0, head: null }].concat(cuts.map(function (h) { return { i: h.i, head: h }; }));
    starts.forEach(function (s, k) { segs.push({ from: s.i, to: k + 1 < starts.length ? starts[k + 1].i : lines.length, head: s.head }); });
    var size = function (s) { return lines.slice(s.from, s.to).filter(function (l) { return !/^#/.test(l); }).join("").replace(/\s+/g, "").length; };
    var out = [];
    segs.forEach(function (s, k) {
      var card = s.head && isCard(s.head.level, s.head.text) ? cardCode(s.head.text) : null;
      out.push({ from: s.from, to: s.to, card: card, head: s.head, small: !card && size(s) < 140 });
    });
    for (var k = 0; k < out.length; k++) {           // fold tiny non-card segments into their neighbour
      if (out.length > 1 && out[k].small) {
        if (k + 1 < out.length) { out[k + 1].from = out[k].from; if (!out[k + 1].head && out[k].head) out[k + 1].head = out[k].head; }
        else out[k - 1].to = out[k].to;
        out.splice(k, 1); k--;
      }
    }
    var seen = {};
    return out.map(function (s, k) {
      var id = s.card ? s.card.code : "s" + k, name;
      while (seen[id]) id += "_"; seen[id] = 1;
      if (s.card) name = (/^\d/.test(s.card.code) ? "Card " : "") + s.card.code + " — " + s.card.name;
      var drop = s.head, h1 = heads[0] && heads[0].level === 1 && heads[0].i >= s.from && heads[0].i < s.to ? heads[0] : null;
      if (!s.card && !s.head && h1) { drop = h1; name = h1.text; }
      else if (!s.card) name = s.head ? s.head.text : (heads[0] ? heads[0].text : fileKey);
      // the lesson title is shown as the page heading, so drop that heading line from the body
      var body = lines.slice(s.from, s.to);
      if (drop && drop.i >= s.from && drop.i < s.to) body.splice(drop.i - s.from, 1);
      return { key: fileKey + "." + id, title: name, body: body.join("\n"), card: !!s.card };
    });
  }
  function lessonsOf(c) {
    return Promise.all(c.modules.map(function (m) {
      return Promise.all(m.items.map(function (it) {
        if (it.activity) return [{ key: "act." + it.activity, title: t("act." + it.activity), activity: it.activity }];
        var fk = it.src.replace(/^.*\//, "").replace(/\.md$/, "");
        return fetchMd(it.src).then(function (md) { var ls = splitDoc(md, fk); ls.forEach(function (l) { l.src = it.src; }); return ls; });
      })).then(function (parts) { return { title: mtitle(m), lessons: [].concat.apply([], parts) }; });
    }));
  }

  /* ---------- shared bits ---------- */
  var ICON = {
    store: '<path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8M10 20v-5h4v5"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10C19.5 15.6 12 20 12 20Z"/><path d="M7.5 12h2.3l1.2-2.3 2 4.6 1.2-2.3h2.3"/>',
    school: '<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 11.3V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.7M21 9v6"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6l7-2.5Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    landmark: '<path d="M3.5 20.5h17M5 17.5h14M6 17.5v-7M10 17.5v-7M14 17.5v-7M18 17.5v-7M3.5 10.5 12 4l8.5 6.5h-17Z"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', play: '<path d="M8 5.5v13l10.5-6.5L8 5.5Z"/>', lock: '<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', home: '<path d="m4 11 8-6.5 8 6.5M6 9.5V20h12V9.5"/>', act: '<circle cx="12" cy="12" r="8.5"/><path d="M10 8.8v6.4l5.2-3.2L10 8.8Z"/>',
    doc: '<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10.5a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5Z"/><path d="M14 3.5V8h4M9 12.5h6M9 16h6"/>'
  };
  var svg = function (k, cls) { return '<svg class="' + (cls || "ic") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[k] || "") + "</svg>"; };
  function crumbs(items) {
    return '<nav class="lms-crumbs" aria-label="breadcrumb"><a href="' + U.home() + '">' + t("l.home") + "</a>" +
      items.map(function (it) { return '<span aria-hidden="true">›</span>' + (it[1] ? '<a href="' + it[1] + '">' + esc(it[0]) + "</a>" : '<span aria-current="page">' + esc(it[0]) + "</span>"); }).join("") + "</nav>";
  }
  function tags(c) {
    var a = [];
    if (!isOpen(c)) a.push('<span class="aq-tag tag-soon">' + t("l.soon") + "</span>");
    else if (c.access === "paid") a.push('<span class="aq-tag tag-paid">' + t("l.paid") + "</span>");
    else a.push('<span class="aq-tag tag-free">' + t("l.free") + "</span>");
    if (c.level) a.push('<span class="aq-tag">' + esc(c.level) + "</span>");
    return a.join("");
  }
  function cta(c, cls) {
    cls = cls || "aq-btn--sm";
    if (!isOpen(c)) return '<a class="aq-btn ' + cls + '" href="' + SITE.line + '" target="_blank" rel="noopener">' + t("l.notify") + "</a>";
    if (c.access === "paid") return '<a class="aq-btn aq-btn--primary ' + cls + '" href="' + SITE.line + '" target="_blank" rel="noopener">' + t("l.enrol") + " →</a>";
    var p = P.get(c.slug);
    return '<a class="aq-btn aq-btn--primary ' + cls + '" href="' + U.learn(c, p.last) + '">' + t(p.last ? "l.resume" : "l.start") + " →</a>";
  }
  function cover(c) {
    return c.cover ? '<img src="' + esc(U.cover(c)) + '" alt="" loading="lazy">' : "<span><small>" + esc(trackOf(c.track).name) + "</small>" + esc(c.title_en || c.title) + "</span>";
  }
  function card(c, opt) {
    opt = opt || {};
    var href = U.course(c), sub = en() ? (c.title_en ? c.title : "") : c.title_en;
    return '<article class="gcard course aq-glass aq-reveal" data-aq-tilt>' +
      '<a class="cover cover--' + esc(c.track) + '" href="' + href + '" tabindex="-1" aria-hidden="true">' + cover(c) + "</a>" +
      '<div class="body"><div class="tags">' + tags(c) + (opt.track ? '<span class="aq-tag">' + esc(trackOf(c.track).name) + "</span>" : "") + "</div>" +
      '<h2><a href="' + href + '">' + esc(title(c)) + "</a></h2>" + (sub ? '<div class="sub">' + esc(sub) + "</div>" : "") +
      "<p>" + esc(c.summary) + "</p>" +
      '<div class="meta">' + [c.audience, c.duration].filter(Boolean).map(esc).join(" · ") + "</div>" +
      '<div class="foot">' + cta(c) + '<a class="lms-more" href="' + href + '">' + t("l.view") + "</a></div></div></article>";
  }
  var byOrder = function (a, b) { return a.order - b.order; };
  var tIndex = function (k) { return CAT.tracks.map(function (x) { return x.k; }).indexOf(k); };
  var sorted = function (list) { return list.slice().sort(function (a, b) { return tIndex(a.track) - tIndex(b.track) || a.order - b.order; }); };
  function bind(root) { if (window.AQ) { root.querySelectorAll(".site-grid,.lms-grid").forEach(function (g) { AQ.bindTilt(g); AQ.observe(g); }); } }
  function trackTile(tr) {
    var n = CAT.courses.filter(function (c) { return c.track === tr.k; }).length;
    return '<a class="lms-tile aq-glass tile--' + tr.k + '" href="' + U.track(tr.k) + '" data-aq-tilt>' + svg(tr.icon, "tile-ic") +
      "<b>" + esc(tr.name) + "</b><span>" + esc(en() ? tr.d_en : tr.d_th) + '</span><small>' + t("l.courses", n) + " →</small></a>";
  }

  /* ---------- pages ---------- */
  var R = {};
  R.home = function (el) {
    var feat = sorted(CAT.courses.filter(function (c) { return c.featured; }));
    var open = CAT.courses.filter(isOpen).length;
    el.innerHTML =
      '<section class="site-hero lms-hero"><span class="aq-pill">' + t("h.pill") + "</span><h1>" + t("h.title") + '</h1><p class="aq-lead">' + t("h.lead") + "</p>" +
      '<form class="site-search aq-search aq-glass" action="' + U.catalog() + '" role="search">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="color:var(--accent);flex:0 0 auto"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input name="q" type="search" autocomplete="off" placeholder="' + esc(t("l.search")) + '" aria-label="' + esc(t("l.search")) + '"><button class="aq-btn aq-btn--primary aq-btn--sm" type="submit">' + t("h.browse") + "</button></form>" +
      '<div class="lms-stats"><span><b>' + CAT.courses.length + "</b>" + (en() ? "courses" : "คอร์ส") + "</span><span><b>" + CAT.tracks.length + "</b>" + (en() ? "tracks" : "กลุ่ม") +
        "</span><span><b>" + open + "</b>" + (en() ? "open now" : "เปิดเรียนแล้ว") + '</span><span><b id="lms-np">' + (STATS ? STATS.prompts : "99") + "</b>Prompts</span></div></section>" +
      '<section class="lms-sec"><div class="aq-eyebrow">' + t("l.alltr") + '</div><h2 class="aq-h2">' + t("h.tracks") + '</h2><p class="aq-lead">' + t("h.tracks.d") + "</p>" +
        '<div class="lms-tiles">' + CAT.tracks.map(trackTile).join("") + "</div></section>" +
      '<section class="lms-sec"><div class="lms-sec__head"><div><div class="aq-eyebrow">' + t("h.feat") + '</div><h2 class="aq-h2">' + t("h.feat") + "</h2></div>" +
        '<a class="aq-btn aq-btn--sm" href="' + U.catalog() + '">' + t("l.all") + " →</a></div>" +
        '<div class="site-grid lms-grid">' + feat.map(function (c) { return card(c, { track: true }); }).join("") + "</div></section>" +
      '<section class="lms-sec"><div class="aq-eyebrow">' + t("h.how") + '</div><h2 class="aq-h2">' + t("h.how") + '</h2><ol class="lms-steps">' +
        [1, 2, 3, 4].map(function (i) { return '<li class="aq-glass"><span class="n">0' + i + "</span><b>" + t("h.s" + i) + "</b><span>" + t("h.s" + i + ".d") + "</span></li>"; }).join("") + "</ol></section>" +
      '<section class="lms-sec lms-two"><div class="lms-instructor aq-glass"><img src="' + SITE.portfolio + 'assets/headshot.jpg" alt="" loading="lazy">' +
        '<div><div class="aq-eyebrow">' + t("l.instructor") + "</div><h3>" + t("i.name") + "</h3><p>" + t("i.role") + '</p><a class="lms-more" href="' + SITE.portfolio + '">' + t("i.more") + " →</a></div></div>" +
        '<div class="lms-faq"><h2 class="aq-h2">' + t("h.faq") + "</h2>" + [1, 2, 3, 4].map(function (i) {
          return '<details class="aq-glass"><summary>' + t("f.q" + i) + "</summary><p>" + t("f.a" + i) + "</p></details>"; }).join("") + "</div></section>" +
      '<section class="lms-sec"><div class="lms-cta aq-glass"><div><h2 class="aq-h2">' + t("h.cta") + '</h2><p class="aq-lead">' + t("h.cta.d") + "</p></div>" +
        '<a class="aq-btn aq-btn--primary" href="' + SITE.line + '" target="_blank" rel="noopener">' + SITE.t("line") + "</a></div></section>";
    bind(el);
  };

  R.catalog = function (el) {
    var qs = new URL(location.href).searchParams, track = qs.get("track") || "all", acc = "all", q = qs.get("q") || "";
    if (track !== "all" && tIndex(track) < 0) track = "all";
    el.innerHTML = crumbs([[t("l.all")]]) +
      '<section class="site-hero lms-hero--sm"><h1>' + t("c.title") + '</h1><p class="aq-lead">' + t("c.lead") + "</p>" +
      '<label class="site-search aq-search aq-glass"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" style="color:var(--accent);flex:0 0 auto"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
      '<input id="lq" type="search" autocomplete="off" placeholder="' + esc(t("l.search")) + '" aria-label="' + esc(t("l.search")) + '"></label></section>' +
      '<div class="site-chips" id="ltr" role="group" aria-label="Tracks"></div><div class="site-chips site-chips--sub" id="lacc" role="group" aria-label="Access"></div>' +
      '<div class="site-count" id="lcount" aria-live="polite"></div><div class="site-grid lms-grid" id="lgrid"></div>';
    $("#lq", el).value = q;
    var match = function (c) {
      var ok = (track === "all" || c.track === track) &&
        (acc === "all" || (acc === "soon" ? !isOpen(c) : isOpen(c) && (c.access || "free") === acc));
      if (!ok || !q) return ok;
      var hay = [c.title, c.title_en, c.summary, c.audience, trackOf(c.track).name, trackOf(c.track).th].concat(c.outcomes || []).join(" ").toLowerCase();
      return q.toLowerCase().split(/\s+/).filter(Boolean).every(function (w) { return hay.indexOf(w) >= 0; });
    };
    function draw() {
      var list = sorted(CAT.courses.filter(match));
      $("#lgrid", el).innerHTML = list.length ? list.map(function (c) { return card(c, { track: track === "all" }); }).join("") : '<p class="site-empty">' + t("l.empty") + "</p>";
      $("#lcount", el).textContent = t("l.courses", list.length);
      $("#ltr", el).innerHTML = [["all", t("l.alltr")]].concat(CAT.tracks.map(function (x) { return [x.k, x.name]; })).map(function (x) {
        return '<button type="button" class="aq-chip" data-k="' + x[0] + '" aria-pressed="' + (x[0] === track) + '">' + esc(x[1]) + "</button>"; }).join("");
      $("#lacc", el).innerHTML = [["all", t("l.anyacc")], ["free", t("l.free")], ["paid", t("l.paid")], ["soon", t("l.soon")]].map(function (x) {
        return '<button type="button" class="aq-chip" data-a="' + x[0] + '" aria-pressed="' + (x[0] === acc) + '">' + x[1] + "</button>"; }).join("");
      var u = new URL(location.href);
      track === "all" ? u.searchParams.delete("track") : u.searchParams.set("track", track);
      q ? u.searchParams.set("q", q) : u.searchParams.delete("q");
      history.replaceState(null, "", u); bind(el);
    }
    el.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"); if (b) { track = b.dataset.k; draw(); return; }
      b = e.target.closest("[data-a]"); if (b) { acc = b.dataset.a; draw(); }
    });
    var tm = 0; $("#lq", el).addEventListener("input", function (e) { clearTimeout(tm); tm = setTimeout(function () { q = e.target.value.trim(); draw(); }, 150); });
    draw();
  };

  R.track = function (el, k) {
    var tr = trackOf(k); if (tIndex(k) < 0) { el.innerHTML = '<p class="site-empty">' + t("l.notfound") + "</p>"; return; }
    var list = CAT.courses.filter(function (c) { return c.track === k; }).sort(byOrder);
    el.innerHTML = crumbs([[t("l.all"), U.catalog()], [tr.name]]) +
      '<section class="lms-trhero aq-glass tile--' + k + '">' + svg(tr.icon, "tile-ic") + '<div><div class="aq-eyebrow">' + esc(tr.name) + " · " + t("l.courses", list.length) + "</div>" +
        "<h1>" + esc(trName(tr)) + '</h1><p class="aq-lead">' + esc(en() ? tr.d_en : tr.d_th) + "</p></div></section>" +
      '<section class="lms-sec"><h2 class="aq-h2">' + t("l.path") + '</h2><ol class="lms-path">' + list.map(function (c, i) {
        return '<li><span class="step">' + (i + 1) + "</span>" + card(c) + "</li>"; }).join("") + "</ol></section>" +
      '<section class="lms-sec lms-two"><div class="lms-note aq-glass"><h3>' + t("l.prompts") + "</h3><p>" + t("l.prompts.d") + '</p><a class="aq-btn aq-btn--sm aq-btn--primary" href="' +
        SITE.url("prompts.html?track=" + k) + '">' + t("l.openlib") + ' →</a></div><div class="lms-note aq-glass"><h3>' + t("l.othertr") + '</h3><div class="lms-trlinks">' +
        CAT.tracks.filter(function (x) { return x.k !== k; }).map(function (x) { return '<a class="aq-chip" href="' + U.track(x.k) + '">' + esc(x.name) + "</a>"; }).join("") + "</div></div></section>";
    el.querySelector(".lms-path").classList.add("lms-grid"); bind(el);
  };

  R.course = function (el, slug) {
    var c = CAT.courses.filter(function (x) { return x.slug === slug; })[0];
    if (!c) { el.innerHTML = '<p class="site-empty">' + t("l.notfound") + "</p>"; return; }
    var tr = trackOf(c.track), p = P.get(c.slug);
    document.title = title(c) + " — " + tr.name + " | My Courses";
    var related = CAT.courses.filter(function (x) { return x.track === c.track && x.slug !== c.slug; }).sort(byOrder).slice(0, 3);
    el.innerHTML = crumbs([[tr.name, U.track(tr.k)], [title(c)]]) +
      '<section class="lms-chero"><div class="lms-chero__txt"><div class="tags">' + tags(c) + '<span class="aq-tag">' + esc(tr.name) + "</span></div>" +
        "<h1>" + esc(title(c)) + "</h1>" + ((en() ? c.title : c.title_en) ? '<div class="sub">' + esc(en() ? c.title : c.title_en) + "</div>" : "") +
        '<p class="aq-lead">' + esc(c.summary) + '</p><div class="lms-chero__cta">' + cta(c, "") + (c.app ? '<a class="aq-btn" href="' + SITE.url(c.app) + '">Workshop App ↗</a>' : "") + "</div></div>" +
        '<aside class="lms-facts aq-glass"><div class="cover cover--' + esc(c.track) + '">' + cover(c) + "</div><dl>" +
          (c.level ? "<dt>" + t("l.level") + "</dt><dd>" + esc(c.level) + "</dd>" : "") +
          (c.duration ? "<dt>" + t("l.duration") + "</dt><dd>" + esc(c.duration) + "</dd>" : "") +
          "<dt>" + t("l.format") + "</dt><dd>" + (isOpen(c) ? t("l.self") : t("l.soon")) + "</dd>" +
          (c.audience ? "<dt>" + t("l.for") + "</dt><dd>" + esc(c.audience) + "</dd>" : "") +
          '<dt id="lfact-n"></dt><dd id="lfact-v"></dd></dl></aside></section>' +
      (c.outcomes && c.outcomes.length ? '<section class="lms-sec"><h2 class="aq-h2">' + t("l.outcomes") + '</h2><ul class="lms-outcomes">' +
        c.outcomes.map(function (o) { return "<li>" + svg("check") + "<span>" + esc(o) + "</span></li>"; }).join("") + "</ul></section>" : "") +
      (c.modules.length ? '<section class="lms-sec"><h2 class="aq-h2">' + t("l.syllabus") + '</h2><div id="lsyl" class="lms-syl"><p class="site-count">' + t("l.loading") + "</p></div></section>"
        : '<section class="lms-sec"><div class="lms-note aq-glass"><p>' + t("l.soonbody") + "</p>" + cta(c) + "</div></section>") +
      '<section class="lms-sec"><div class="lms-instructor aq-glass"><img src="' + SITE.portfolio + 'assets/headshot.jpg" alt="" loading="lazy"><div><div class="aq-eyebrow">' +
        t("l.instructor") + "</div><h3>" + t("i.name") + "</h3><p>" + t("i.role") + '</p><a class="lms-more" href="' + SITE.portfolio + '">' + t("i.more") + " →</a></div></div></section>" +
      (related.length ? '<section class="lms-sec"><h2 class="aq-h2">' + t("l.related") + '</h2><div class="site-grid lms-grid">' + related.map(function (x) { return card(x); }).join("") + "</div></section>" : "");
    bind(el);
    if (!c.modules.length) return;
    lessonsOf(c).then(function (mods) {
      var n = 0, d = 0;
      $("#lsyl", el).innerHTML = mods.map(function (m, i) {
        return '<details class="aq-glass"' + (i < 2 ? " open" : "") + "><summary><span>" + esc(m.title) + "</span><small>" + t("l.lessons", m.lessons.length) + "</small></summary><ol>" +
          m.lessons.map(function (l) { n++; var done = p.done[l.key]; if (done) d++;
            var tag = isOpen(c) || PREVIEW ? ['<a href="' + U.learn(c, l.key) + '">', "</a>"] : ['<span class="lms-syl__item">', "</span>"];
            return '<li class="' + (done ? "is-done" : "") + '">' + tag[0] + svg(done ? "check" : l.activity ? "act" : "doc") + "<span>" + esc(l.title) + "</span>" + tag[1] + "</li>"; }).join("") +
          "</ol></details>";
      }).join("");
      $("#lfact-n", el).textContent = en() ? "Lessons" : "บทเรียน";
      $("#lfact-v", el).textContent = t("l.lessons", n) + " · " + t("l.modules", mods.length) + (d ? " · " + t("l.progress").replace("{d}", d).replace("{n}", n) : "");
    }).catch(function () { $("#lsyl", el).innerHTML = '<p class="site-empty">' + t("l.err") + "</p>"; });
  };

  R.my = function (el) {
    var all = P.all(), list = CAT.courses.filter(function (c) { return all[c.slug] && all[c.slug].ts; }).sort(function (a, b) { return all[b.slug].ts - all[a.slug].ts; });
    el.innerHTML = crumbs([[t("l.my")]]) + '<section class="site-hero lms-hero--sm"><h1>' + t("l.my") + '</h1><p class="aq-lead">' + t("l.my.d") + "</p></section>" +
      (list.length ? '<div class="lms-mylist">' + list.map(function (c) {
        var pr = all[c.slug], d = Object.keys(pr.done || {}).length;
        return '<article class="lms-myrow aq-glass"><a class="cover cover--' + esc(c.track) + '" href="' + U.course(c) + '">' + cover(c) + '</a><div><div class="tags"><span class="aq-tag">' +
          esc(trackOf(c.track).name) + '</span></div><h3><a href="' + U.course(c) + '">' + esc(title(c)) + '</a></h3><div class="lms-bar" data-slug="' + c.slug + '"><i style="width:0"></i></div><small data-slug-n="' + c.slug + '">' +
          (en() ? d + " lessons done" : "เรียนแล้ว " + d + " บท") + '</small></div><div class="lms-myrow__cta">' + cta(c) + "</div></article>";
      }).join("") + '</div><p class="lms-reset"><button type="button" class="lms-more" id="lreset">' + t("l.reset") + "</button></p>"
        : '<div class="lms-note aq-glass"><p>' + t("l.my.empty") + '</p><a class="aq-btn aq-btn--primary aq-btn--sm" href="' + U.catalog() + '">' + t("l.all") + " →</a></div>");
    list.forEach(function (c) {
      lessonsOf(c).then(function (mods) {
        var n = mods.reduce(function (s, m) { return s + m.lessons.length; }, 0), d = Object.keys(all[c.slug].done || {}).length;
        var bar = el.querySelector('[data-slug="' + c.slug + '"] i'); if (bar) bar.style.width = Math.round(100 * Math.min(d, n) / Math.max(n, 1)) + "%";
        var s = el.querySelector('[data-slug-n="' + c.slug + '"]'); if (s) s.textContent = t("l.progress").replace("{d}", Math.min(d, n)).replace("{n}", n);
      });
    });
    var r = $("#lreset", el); if (r) r.onclick = function () { if (confirm(t("l.reset") + "?")) { P.save({}); Sync.clear(); R.my(el); } };
  };

  /* ---------- player ---------- */
  R.learn = function (el) {
    var qs = new URL(location.href).searchParams, c = CAT.courses.filter(function (x) { return x.slug === qs.get("c"); })[0];
    if (!c) { el.innerHTML = '<div class="lp-msg">' + t("l.notfound") + ' · <a href="' + U.catalog() + '">' + t("l.all") + "</a></div>"; return; }
    var tr = trackOf(c.track);
    document.title = title(c) + " | My Courses";
    if (!c.modules.length || (!isOpen(c) && !PREVIEW)) { location.replace(U.course(c)); return; }
    el.innerHTML = '<header class="lp-bar aq-glass">' +
        '<a class="lp-home" href="' + U.home() + '" title="' + esc(t("l.home")) + '"><i class="aq-dot"></i><span>' + t("l.home") + "</span></a>" +
        '<nav class="lp-crumbs" aria-label="breadcrumb"><a href="' + U.track(tr.k) + '">' + esc(tr.name) + '</a><span aria-hidden="true">›</span><a href="' + U.course(c) + '">' + esc(title(c)) + "</a></nav>" +
        '<div class="lp-prog"><div class="lms-bar"><i id="lpbar" style="width:0"></i></div><small id="lpn"></small></div>' +
        '<div class="lp-tools"><a class="aq-btn aq-btn--sm lp-cbtn" href="' + U.course(c) + '">' + t("l.course") + "</a>" +
        '<button class="aq-iconbtn" type="button" data-aq-theme aria-pressed="false" aria-label="theme"><svg class="i-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg><svg class="i-dark" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7z"/></svg></button>' +
        '<button class="aq-iconbtn" type="button" id="site-lang"></button>' +
        '<button class="aq-iconbtn lp-tocbtn" type="button" aria-controls="lptoc" aria-expanded="false" aria-label="' + esc(t("l.toc")) + '">' + svg("menu") + "</button></div></header>" +
      '<div class="lp-body"><aside class="lp-toc aq-glass" id="lptoc"><div class="lp-toc__head"><b>' + esc(title(c)) + "</b><small>" + esc(tr.name) + '</small></div><div id="lptoclist"><p class="site-count">' + t("l.loading") + "</p></div></aside>" +
      '<main class="lp-main aq-glass" id="lpmain"><p class="site-count">' + t("l.loading") + "</p></main></div>";
    if (window.SITE && SITE.setLang) SITE.setLang(SITE.lang);
    if (window.AQ && AQ.setTheme) AQ.setTheme(AQ.getTheme());
    var flat = [], mods = [];
    var tocBtn = $(".lp-tocbtn", el);
    tocBtn.onclick = function () { var o = el.classList.toggle("lp-toc-open"); tocBtn.setAttribute("aria-expanded", o); };
    function progress() {
      var p = P.get(c.slug), d = flat.filter(function (l) { return p.done[l.key]; }).length;
      $("#lpbar", el).style.width = Math.round(100 * d / Math.max(flat.length, 1)) + "%";
      $("#lpn", el).textContent = t("l.progress").replace("{d}", d).replace("{n}", flat.length);
      el.querySelectorAll(".lp-toc li[data-key]").forEach(function (li) { li.classList.toggle("is-done", !!p.done[li.dataset.key]); });
    }
    function toc(cur) {
      $("#lptoclist", el).innerHTML = mods.map(function (m, i) {
        return '<div class="lp-mod"><div class="lp-mod__t"><span>' + (i + 1) + "</span>" + esc(m.title) + "</div><ol>" + m.lessons.map(function (l) {
          return '<li data-key="' + esc(l.key) + '"' + (l.key === cur ? ' class="is-cur" aria-current="page"' : "") + '><a href="' + U.learn(c, l.key) + '" data-go="' + esc(l.key) + '">' +
            '<i class="lp-chk">' + svg("check") + "</i><span>" + esc(l.title) + "</span>" + (l.activity ? '<em>' + t("l.activity") + "</em>" : "") + "</a></li>"; }).join("") + "</ol></div>";
      }).join("");
      progress();
      var on = el.querySelector(".lp-toc li.is-cur"); if (on) on.scrollIntoView({ block: "nearest" });
    }
    function rewrite(root) {
      var baseUrl = U.content("");
      root.querySelectorAll("a[href],img[src],video[src],source[src]").forEach(function (n) {
        var at = n.hasAttribute("href") ? "href" : "src", v = n.getAttribute(at);
        if (!v || /^(https?:|mailto:|tel:|data:|#|\/)/.test(v)) { if (n.tagName === "A" && /^https?:/.test(v)) { n.target = "_blank"; n.rel = "noopener"; } return; }
        n.setAttribute(at, new URL(v, baseUrl).href);
        if (n.tagName === "A") { n.target = "_blank"; n.rel = "noopener"; }
      });
      root.querySelectorAll("pre").forEach(function (pre) {
        var b = document.createElement("button"); b.type = "button"; b.className = "lp-copy aq-btn aq-btn--sm"; b.textContent = t("l.copy");
        b.onclick = function () { var code = pre.querySelector("code"); SITE.copy((code || pre).innerText).then(function () { b.textContent = t("l.copied"); setTimeout(function () { b.textContent = t("l.copy"); }, 1400); }); };
        pre.appendChild(b);
      });
    }
    function activity(l) {
      if (l.activity === "skills") {
        return fetch(U.content("data/gemini-skills.json"), { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (j) {
          var items = (j.items || []).filter(function (s) { return s.enabled !== false && s.url && (c.skills && c.skills.length ? c.skills.indexOf(s.id) >= 0 : (s.tracks || []).indexOf(c.track) >= 0); });
          return '<p class="aq-lead">' + esc(j.description || "") + '</p><div class="lp-skills">' + items.map(function (s) {
            return '<div class="lms-note aq-glass"><h3>' + esc(s.title) + "</h3><p>" + esc(s.description) + '</p><a class="aq-btn aq-btn--primary aq-btn--sm" href="' + esc(s.url) +
              '" target="_blank" rel="noopener">' + t("l.open") + " ↗</a></div>"; }).join("") + "</div>";
        });
      }
      var hash = l.activity === "ar-lab" ? "#lab" : "#game", app = U.content("");
      return Promise.resolve('<div class="lp-embed"><iframe src="' + app + "?embed=1" + hash + '" title="' + esc(l.title) + '" allow="camera; microphone; fullscreen; clipboard-write" loading="lazy"></iframe></div>' +
        '<p><a class="lms-more" href="' + app + hash + '" target="_blank" rel="noopener">' + t("l.fullscreen") + "</a></p>");
    }
    function show(key, push) {
      var keys = flat.map(function (l) { return l.key; }), i = keys.indexOf(key);
      // "<file>" alone (or a stale key) opens the first lesson of that file
      if (i < 0 && key) { var fk = String(key).split(".")[0]; i = keys.findIndex(function (k) { return k.split(".")[0] === fk; }); }
      if (i < 0) i = 0;
      var l = flat[i], prev = flat[i - 1], next = flat[i + 1], main = $("#lpmain", el);
      P.set(c.slug, function (p) { p.last = l.key; });
      if (push) history.pushState({ l: l.key }, "", U.learn(c, l.key)); else history.replaceState({ l: l.key }, "", U.learn(c, l.key));
      el.classList.remove("lp-toc-open"); tocBtn.setAttribute("aria-expanded", "false");
      toc(l.key);
      var locked = c.access === "paid" && !l.preview;
      var bodyP = locked ? Promise.resolve('<div class="lms-note aq-glass">' + svg("lock") + "<p>" + t("l.locked") + "</p>" + cta(c) + "</div>")
        : l.activity ? activity(l) : Promise.resolve('<div class="markdown-body lp-md">' + (window.marked ? marked.parse(l.body) : "<pre>" + esc(l.body) + "</pre>") + "</div>");
      var mod = mods.filter(function (m) { return m.lessons.indexOf(l) >= 0; })[0];
      bodyP.then(function (html) {
        var done = !!P.get(c.slug).done[l.key];
        main.innerHTML = '<div class="lp-head"><small>' + esc(mod ? mod.title : "") + " · " + (i + 1) + "/" + flat.length + "</small><h1>" + esc(l.title) + "</h1></div>" + html +
          '<div class="lp-nav">' + (prev ? '<a class="aq-btn aq-btn--sm" href="' + U.learn(c, prev.key) + '" data-go="' + esc(prev.key) + '">← ' + t("l.prev") + "</a>" : "<span></span>") +
          '<button type="button" class="aq-btn aq-btn--sm lp-done' + (done ? " is-done" : "") + '">' + svg("check") + t(done ? "l.undone" : "l.done") + "</button>" +
          (next ? '<a class="aq-btn aq-btn--primary aq-btn--sm" href="' + U.learn(c, next.key) + '" data-go="' + esc(next.key) + '" data-complete="1">' + t("l.next") + " →</a>"
                : '<a class="aq-btn aq-btn--primary aq-btn--sm" href="' + U.course(c) + '" data-finish="1">' + t("l.finish") + "</a>") + "</div>";
        rewrite(main.querySelector(".lp-md") || main);
        main.scrollTop = 0; window.scrollTo({ top: 0 });
        main.querySelector(".lp-done").onclick = function () {
          P.set(c.slug, function (p) { if (p.done[l.key]) delete p.done[l.key]; else p.done[l.key] = Date.now(); });
          show(l.key, false);
        };
        var fin = main.querySelector("[data-finish]");
        if (fin) fin.addEventListener("click", function () { P.set(c.slug, function (p) { p.done[l.key] = Date.now(); }); });
      }).catch(function () { main.innerHTML = '<p class="site-empty">' + t("l.err") + "</p>"; });
    }
    el.addEventListener("click", function (e) {
      var a = e.target.closest("[data-go]"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      if (a.dataset.complete) { var cur = new URL(location.href).searchParams.get("l"); P.set(c.slug, function (p) { if (cur) p.done[cur] = Date.now(); }); }
      show(a.dataset.go, true);
    });
    window.addEventListener("popstate", function () { show(new URL(location.href).searchParams.get("l"), false); });
    lessonsOf(c).then(function (m) {
      mods = m; flat = [].concat.apply([], m.map(function (x) { return x.lessons; }));
      var want = qs.get("l") || P.get(c.slug).last;
      show(want, false);
    }).catch(function () { $("#lpmain", el).innerHTML = '<p class="site-empty">' + t("l.err") + "</p>"; });
  };

  window.LMS = {
    page: function (kind, arg) {
      var el = document.getElementById("app");
      SITE.catalog().then(function (cat) {
        CAT = cat; R[kind](el, arg);
        if (kind !== "learn") Sync.redraw = function () { R[kind](el, arg); };
        window.addEventListener("site:lang", function () { if (kind === "learn") location.reload(); else R[kind](el, arg); });
      }).catch(function (e) { console.error(e); el.innerHTML = '<p class="site-empty">' + t("l.err") + "</p>"; });
    },
    splitDoc: splitDoc, lessonsOf: lessonsOf, urls: U, progress: P,
    catalog: function () { return SITE.catalog().then(function (c) { CAT = c; return c; }); }
  };
})();
