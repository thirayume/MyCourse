"""Generate the static LMS page shells from courses/catalog.json.

    python tools/build_pages.py

Writes (all thin HTML shells; assets/lms.js renders the content):
  index.html                     LMS home
  courses/index.html             course catalog (?track=&q=)
  courses/<slug>/index.html      course detail, one per catalog course
  tracks/<k>/index.html          track page, one per track
  learn/index.html               lesson player (?c=<slug>&l=<lessonKey>)
  my/index.html                  my learning (localStorage progress)
Course titles/summaries go into <title>, description and OpenGraph so each page is shareable and indexable.
"""
import html
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://thirayume.github.io/ai2026/"
CAT = json.load(open(os.path.join(ROOT, "courses", "catalog.json"), encoding="utf-8"))
RESERVED = {"smart-teacher-day0"}  # the Day 0 workshop app lives here; never overwrite it

e = lambda s: html.escape(str(s or ""), quote=True)

# Old links to the Day 0 app (/ai2026/#game, ?room=, ?doc=) and the old ?track= course list.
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
           f"<script>LMS.page({call});</script>\n</body>\n</html>\n")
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
    stale = os.path.join(ROOT, "courses", c["slug"], "course.md")
    if os.path.exists(stale):
        os.remove(stale)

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

idx = os.path.join(ROOT, "courses", "index.json")
if os.path.exists(idx):
    os.remove(idx)
print("\n".join(written))
print(len(written), "pages")
