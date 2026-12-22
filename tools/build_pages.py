"""Generate the static LMS page shells from courses/catalog.json.

    python tools/build_pages.py

Writes (all thin HTML shells; assets/lms.js renders the content):
  index.html                     LMS home
  courses/index.html             course catalog (?track=&q=)
  courses/<slug>/index.html      course detail, one per catalog course
  tracks/<k>/index.html          track page, one per track
  learn/index.html               lesson player (?c=<slug>&l=<lessonKey>)
  my/index.html                  my learning (localStorage progress)
  privacy/, terms/               privacy notice + terms of use (text in tools/legal.py)
  courses/stats.json             course/track/prompt counts (read by the LMS home and the portfolio)
  sitemap.xml                    every public page (learn/ and my/ are noindex)
Course titles/summaries go into <title>, description and OpenGraph so each page is shareable and indexable.
"""
import html
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://thirayume.github.io/MyCourse/"
CAT = json.load(open(os.path.join(ROOT, "courses", "catalog.json"), encoding="utf-8"))
RESERVED = {"smart-teacher-day0"}  # the Day 0 workshop app lives here; never overwrite it

e = lambda s: html.escape(str(s or ""), quote=True)

# Old links to the Day 0 app (/MyCourse/#game, ?room=, ?doc=) and the old ?track= course list.
HOME_FWD = """<script>
(function () {
  function fwd() {
    var h = location.hash.replace('#', ''), q = location.search;
    if (/^(home|gems|skills|prompts|game|lab)$/.test(h) || /[?&](room|doc)=/.test(q)) {
      location.replace('courses/smart-teacher-day0/' + q + location.hash); return;
    }
    var t = new URLSearchParams(q).get('track');
    if (t) location.replace('courses/?track=' + encodeURIComponent(t));
  }
  fwd(); window.addEventListener('hashchange', fwd);
})();
</script>
"""


def page(rel, *, title, desc, canonical, body, page_id, call, image=None, extra_head="", body_class="", top=True):
    up = "../" * rel.count("/")
    img = image or SITE + "assets/og-courses.png"
    head = f"""<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="theme-color" content="#06131A">
<link rel="canonical" href="{e(canonical)}">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(canonical)}">
<meta property="og:image" content="{e(img)}">
<meta property="og:locale" content="th_TH">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="{up}favicon.ico" sizes="any">
<link rel="icon" href="{up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{up}apple-touch-icon.png">
{extra_head}<script>(function(d){{try{{d.dataset.theme=localStorage.getItem("theme")||"dark";d.lang=localStorage.getItem("lang")||"th";}}catch(e){{}}}})(document.documentElement);</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{up}assets/aqua/aqua-theme.css">
<link rel="stylesheet" href="{up}assets/site.css">
<link rel="stylesheet" href="{up}assets/lms.css">
</head>
<body{(' class="' + body_class + '"') if body_class else ''}>
"""
    chrome_top = f'<header id="site-top" data-page="{page_id}"></header>\n' if top else ""
    chrome_foot = '<footer id="site-foot"></footer>\n' if top else ""
    out = (head + chrome_top + body + "\n" + chrome_foot +
           f'<script src="{up}assets/aqua/aqua-ui.js"></script>\n'
           f'<script src="{up}assets/site.js"></script>\n'
           f'<script src="{up}assets/lms.js"></script>\n'
           f'<script src="{up}assets/aqua/ambient.js" defer></script>\n'
           + (f"<script>LMS.page({call});</script>\n" if call else "") + "</body>\n</html>\n")
    path = os.path.join(ROOT, *rel.split("/"))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(out)
    return rel


def main_wrap(noscript):
    return f'<main class="aq-wrap site-main lms-main" id="app" aria-live="polite">\n  <noscript><p class="site-empty">{noscript}</p></noscript>\n</main>'


def course_list_html(courses):
    return "".join(f'<a href="{c["slug"]}/">{e(c["title"])}</a> · ' for c in courses).rstrip(" · ")


written = []
tracks = {t["k"]: t for t in CAT["tracks"]}
courses = CAT["courses"]

written.append(page(
    "index.html", page_id="home", call='"home"',
    title="My Courses — คอร์สเรียน AI ใช้ได้จริง | Thirayu Meererksom",
    desc="คอร์สเรียน AI ออนไลน์และ Workshop 5 กลุ่ม: ธุรกิจ (MSME), สาธารณสุข, การศึกษา, ประชาชน และภาครัฐ พร้อม Prompt ภาษาไทยที่คัดลอกไปใช้ได้ทันที",
    canonical=SITE, extra_head=HOME_FWD,
    body=main_wrap('เปิด JavaScript เพื่อดูคอร์ส หรือไปที่ <a href="courses/">คอร์สทั้งหมด</a>')))

written.append(page(
    "courses/index.html", page_id="catalog", call='"catalog"',
    title="คอร์สทั้งหมด — My Courses | Thirayu Meererksom",
    desc="รวมคอร์ส AI ทุกกลุ่ม เลือกตามกลุ่มงาน ระดับ คอร์สฟรีหรือเสียเงิน และค้นหาจากหัวข้อที่สนใจ",
    canonical=SITE + "courses/",
    body=main_wrap("เปิด JavaScript เพื่อดูรายการคอร์ส: " + course_list_html(courses))))

for k, t in tracks.items():
    cs = [c for c in courses if c["track"] == k]
    written.append(page(
        f"tracks/{k}/index.html", page_id="track", call=f'"track", "{k}"',
        title=f"{t['name']} — {t['th']} | My Courses",
        desc=t.get("d_th") or t["name"], canonical=SITE + f"tracks/{k}/",
        body=main_wrap(f"{e(t['name'])}: " + "".join(f'<a href="../../courses/{c["slug"]}/">{e(c["title"])}</a> · ' for c in cs).rstrip(" · "))))

for c in courses:
    if c["slug"] in RESERVED:
        sys.exit(f"slug {c['slug']} is reserved")
    t = tracks.get(c["track"], {"name": c["track"]})
    img = None
    if c.get("cover") and not c["cover"].startswith("http"):
        img = SITE + CAT["content_base"] + c["cover"]
    written.append(page(
        f"courses/{c['slug']}/index.html", page_id="course", call=f'"course", "{c["slug"]}"',
        title=f"{c['title']} — {t['name']} | My Courses", desc=c.get("summary") or c["title"],
        canonical=SITE + f"courses/{c['slug']}/", image=img,
        body=main_wrap(f"<b>{e(c['title'])}</b> — {e(c.get('summary'))}")))

written.append(page(
    "learn/index.html", page_id="learn", call='"learn"', top=False, body_class="lp-page",
    title="บทเรียน — My Courses", desc="ห้องเรียนออนไลน์ My Courses",
    canonical=SITE + "learn/",
    extra_head='<meta name="robots" content="noindex">\n<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>\n',
    body='<div class="lp" id="app" aria-live="polite"><noscript><p class="lp-msg">เปิด JavaScript เพื่อเรียน</p></noscript></div>'))

written.append(page(
    "my/index.html", page_id="my", call='"my"',
    title="คอร์สของฉัน — My Courses", desc="คอร์สที่คุณกำลังเรียนและความคืบหน้า",
    canonical=SITE + "my/", extra_head='<meta name="robots" content="noindex">\n',
    body=main_wrap("เปิด JavaScript เพื่อดูคอร์สของคุณ")))

import legal  # tools/legal.py — privacy notice + terms (TH/EN)

for slug, doc in legal.PAGES.items():
    written.append(page(
        f"{slug}/index.html", page_id="policy", call=None,
        title=f"{doc['title_th']} — My Courses", desc=doc["desc"], canonical=SITE + f"{slug}/",
        body='<main class="aq-wrap site-main lms-main lms-legal">\n'
             f'<nav class="lms-crumbs" aria-label="breadcrumb"><a href="../"><span class="i18n-th">หน้าหลัก LMS</span><span class="i18n-en">LMS home</span></a><span aria-hidden="true">›</span>'
             f'<span aria-current="page"><span class="i18n-th">{e(doc["title_th"])}</span><span class="i18n-en">{e(doc["title_en"])}</span></span></nav>\n'
             f'<article class="lms-doc aq-glass"><div class="i18n-th" lang="th">{doc["th"]}</div><div class="i18n-en" lang="en">{doc["en"]}</div></article>\n</main>'))


# ---------- prompt count (same card rules as prompts.html parsePack) -> courses/stats.json ----------
import re

CARD = re.compile(r"^(Card|Prompt)\s+\S+\s+[—–-]")
CODE = re.compile(r"^[A-Z]{1,5}\d+(?:\.\d+)?\s+[—–-]\s")
EMOJI = re.compile("[\U0001F000-\U0001FFFF\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D]")


def count_cards(md):
    md = re.sub(r"\A\ufeff?---\r?\n(?:.*?\r?\n)?---\r?\n?", "", md, flags=re.S)  # CMS front matter, if any
    units, pre, cur, fence, lang = [], [], None, None, ""
    for line in md.replace("\r", "").split("\n"):
        if fence:
            if line.strip() == fence:
                fence = None
                if lang == "text":
                    (cur["blocks"] if cur else pre).append(1)
            continue
        f = re.match(r"^\s*(```+|~~~+)\s*([\w-]*)\s*$", line)
        if f:
            fence, lang = f.group(1), f.group(2).lower()
            continue
        h = re.match(r"^(#{1,6})\s+(.*?)\s*#*\s*$", line)
        if not h:
            continue
        level, text = len(h.group(1)), re.sub(r"\s+", " ", EMOJI.sub("", h.group(2))).strip()
        if (level == 2 and CARD.match(text)) or (level <= 2 and CODE.match(text)):
            cur = {"level": level, "blocks": []}
            units.append(cur)
        elif cur and level <= cur["level"]:
            cur = None
    n = sum(1 for u in units if u["blocks"])
    return n if units else (1 if pre else 0)


base = os.path.join(ROOT, *CAT["content_base"].strip("/").split("/"))
manifest = json.load(open(os.path.join(base, "content", "manifest.json"), encoding="utf-8"))
# a pack used only by "soon" (draft) courses is hidden from the Prompt Library, so it is not counted either
used = lambda opened: {it["src"] for c in courses if (c.get("status") != "soon") == opened
                       for md in c.get("modules", []) for it in md["items"] if it.get("src")}
draft_only = used(False) - used(True)
prompts = sum(count_cards(open(os.path.join(base, *m["file"].split("/")), encoding="utf-8").read())
              for m in manifest if m.get("library") and m["file"] not in draft_only)
stats = {"courses": len(courses), "tracks": len(tracks), "open": sum(c.get("status") != "soon" for c in courses), "prompts": prompts}
with open(os.path.join(ROOT, "courses", "stats.json"), "w", encoding="utf-8", newline="\n") as f:
    json.dump(stats, f, ensure_ascii=False, indent=1)
    f.write("\n")
written.append("courses/stats.json " + json.dumps(stats))

# ---------- sitemap.xml (learn/ and my/ are noindex) ----------
urls = ["", "courses/", "prompts.html", "tools.html", "privacy/", "terms/", CAT["content_base"]]
urls += [f"tracks/{k}/" for k in tracks] + [f"courses/{c['slug']}/" for c in courses]
with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8", newline="\n") as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n')
    f.writelines(f"  <url><loc>{SITE}{u}</loc></url>\n" for u in urls)
    f.write("</urlset>\n")
written.append(f"sitemap.xml ({len(urls)} urls)")

print("\n".join(written))
print(len(written), "outputs")
