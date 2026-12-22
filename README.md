# My Courses — thirayume.github.io/MyCourse

หน้ารายการคอร์สของ Thirayu Meererksom (เดิมคือ AI Workshop Hub) — เชื่อมกับ Portfolio ที่ https://thirayume.github.io/

## โครงสร้าง LMS (ธ.ค. 2026)

```text
courses/catalog.json            แหล่งข้อมูลเดียวของ LMS: tracks (5 กลุ่ม) + courses (slug, track, order, title, summary, level,
                                audience, duration, access = free|paid, status = open|soon, price, cover, featured,
                                skills, outcomes, modules[{title, items:[{src:"content/x.md"} | {activity:"bug-spotter|ar-lab|skills"}]}])
tools/build_pages.py            สร้างหน้า HTML ทั้งหมดจาก catalog.json — รันใหม่ทุกครั้งที่เพิ่ม/แก้คอร์ส
index.html                      หน้าหลัก LMS: ค้นหา · 5 กลุ่ม · คอร์สแนะนำ · วิธีเรียน · ผู้สอน · FAQ · LINE
courses/index.html              คอร์สทั้งหมด (?track=gov&q=…) กรองตามกลุ่ม/ฟรี/เสียเงิน/เร็วๆ นี้
tracks/<track>/                 หน้ากลุ่ม: เส้นทางการเรียน + ลิงก์ Prompt ของกลุ่ม
courses/<slug>/                 หน้ารายละเอียดคอร์ส: สิ่งที่จะได้เรียน · หลักสูตร (โมดูล/บทเรียน) · ผู้สอน · คอร์สที่เกี่ยวข้อง
learn/?c=<slug>&l=<lesson>      ห้องเรียน (player): สารบัญ · บทเรียน Markdown + ปุ่ม Copy Prompt · ก่อน/ถัดไป · ทำเครื่องหมายว่าเรียนจบ
my/                             คอร์สของฉัน — ความคืบหน้าจาก localStorage (lms.progress.v1)
privacy/, terms/                นโยบายความเป็นส่วนตัว (PDPA) และเงื่อนไขการใช้งาน — แก้ข้อความที่ tools/legal.py (ต้องปรับก่อนเปิดบัญชีผู้เรียน/ชำระเงิน)
courses/stats.json              จำนวนคอร์ส/กลุ่ม/Prompt (สร้างอัตโนมัติ) — หน้าหลัก LMS และ Portfolio อ่านไฟล์นี้
sitemap.xml                     ทุกหน้าสาธารณะ (สร้างอัตโนมัติ); robots.txt อยู่ที่ root ของ repo portfolio
prompts.html                    Prompt Library — กรองตามกลุ่มและคอร์ส (?track=&course=) การ์ดลิงก์ไปบทเรียนใน learn/
tools.html                      Gemini Skills + ตัวอย่างแอป
assets/site.js, site.css        แถบบนร่วม (หน้าหลัก LMS · คอร์สทั้งหมด + mega menu · Prompt Library · เครื่องมือ · คอร์สของฉัน) + footer
assets/lms.js, lms.css          ตัวเรนเดอร์ทุกหน้า LMS (LMS.page(kind, arg))
assets/aqua/                    ธีม Aqua Splash — คัดลอกจาก repo portfolio ด้วย cv_build/sync_aqua_theme.py ห้ามแก้ที่นี่
courses/smart-teacher-day0/     แอป Day 0 Workshop (ห้องเรียนสด, AI Bug Spotter, AR Lab) + ไฟล์เนื้อหา content/*.md ของทุกคอร์ส
                                ?embed=1 = แสดงใน player โดยไม่มีแถบเมนู; ?course=<slug> เดิมถูกส่งต่อไป learn/
docs/LMS-PLAN.md                แผนพัฒนา LMS เต็มรูปแบบ (บัญชีผู้เรียน, ชำระเงิน, Neon Postgres)
```

- บทเรียน = ไฟล์ `content/*.md` ที่ถูกแบ่งตามหัวข้อการ์ด (`# M03 — …`, `## Card 01 — …`, `## A1 — …`)
  รหัสบทเรียน `<ชื่อไฟล์>.<รหัสการ์ด>` เช่น `prompt-marketing-brand-pack.M03` (ใช้เป็น key ความคืบหน้าและลิงก์จาก Prompt Library)
- ลิงก์เดิม `/MyCourse/#game`, `?room=PIN-xxxx`, `?doc=...` → `courses/smart-teacher-day0/`; `/MyCourse/?track=x` → `courses/?track=x`
- **ห้ามใส่เนื้อหาคอร์สเสียเงินใน repo นี้** (GitHub Pages เป็นสาธารณะ) — คอร์ส `access: paid` มีแค่หน้ารายละเอียดและปุ่มสมัครทาง LINE OA
- เพิ่มคอร์สใหม่: เพิ่ม entry ใน `courses/catalog.json` แล้วรัน `python tools/build_pages.py`

### กลุ่มคอร์ส (track)

| track | ชื่อ | คอร์สย่อย |
|---|---|---|
| `msme` | AI for MSME | กลยุทธ์แบรนด์ · Landing Page (Claude Artifacts) · เพลงแบรนด์ + MV · AI for MSME (เร็วๆ นี้) |
| `health` | AI for Healthcare | สื่อสุขศึกษาด้วย AI · AI ในงานสาธารณสุข (เร็วๆ นี้) |
| `edu` | AI for Edu | Day 0 Workshop · ครูยุค AI · เกมการเรียนรู้และ AR · Visual Story · งานบริหารสถานศึกษาและวัดผล |
| `citizen` | AI for Digital Citizen | รู้ทัน AI (Safety/Fact Check/PDPA) · เกม AI Bug Spotter · พลเมืองดิจิทัล (เร็วๆ นี้) |
| `gov` | AI for Government | ผู้ช่วยงานประจำ · หนังสือราชการและรายงานการประชุม · การตัดสินใจและกำกับงาน |

- เอกสารใน `content/manifest.json` มี `tracks: [...]` และ `library: true` — Prompt Library อ่านการ์ดจากไฟล์เหล่านี้แล้วจับคู่กับคอร์สผ่าน `modules[].items[].src`
- Day 1 / Day 2 เดิมถูกแยกเป็น `edu-teaching.md`, `edu-school-admin.md`, `edu-assessment.md`, `gov-everyday-work.md`,
  `gov-official-docs.md`, `gov-executive-review.md` — ลิงก์เก่า `?doc=content/day1-education.md` / `day2-workplace.md` ถูก alias ไปไฟล์ใหม่
- Gemini Gems เปลี่ยนชื่อเป็น **Gemini Skills** (`data/gemini-skills.json`) — ลิงก์ `#gems` เดิมยังใช้ได้ และมี `#skills`

---

# AI Workshop Hub — Day 0 Edition

Static web app สำหรับ GitHub Pages พัฒนาต่อจากโครงเดิม **AI Workshop Hub + AI Bug Spotter** และเพิ่ม Day 0 สำหรับ Workshop ครู + นักเรียนแกนนำ 4 ชั่วโมง

## สิ่งที่มีในเวอร์ชันนี้

- **Day 0 Dashboard** — Timeline 6 Missions + Progress บันทึกใน `localStorage`
- **Dynamic Markdown Library** — โหลดจาก `content/manifest.json` แบบเดิม แต่เพิ่ม Day 0 / Prompt Cards / Facilitator Guide
- **Search + Section Filters** — ค้นเนื้อหาและ Prompt ในเอกสาร
- **Copy Prompt** — ปุ่ม Copy อัตโนมัติใน code block
- **AI Bug Spotter** — Single Player + Live Classroom (PeerJS) + ตัวอย่าง Hallucination/Privacy/Phishing/Prompt
- **AR / Game Lab** — Interactive Quiz + Camera AR Word Hunt ผ่าน iframe หรือเปิดแท็บใหม่
- **Workshop Assets** — ภาพสรุป, Prompt Formula, AI Safety, AR Game Loop และ Intro MP4
- **PWA shell** — มี Service Worker cache ไฟล์หลักสำหรับ fallback บางส่วน
- **GitHub Pages ready** — ใช้ Relative Path ทั้งหมด และมี `.nojekyll`


## Responsive UI v4

เวอร์ชันนี้ปรับหน้าเว็บใหม่สำหรับการใช้งานจริงบนหลายขนาดหน้าจอ:

- **Desktop ≥ 1180px** — Hero แบบ 2 คอลัมน์, Mission 3 คอลัมน์, Markdown Sidebar แบบ Sticky
- **Tablet 761–1179px** — Hero ปรับลง 1 คอลัมน์เมื่อพื้นที่ไม่พอ, Mission 2 คอลัมน์, คลังเอกสารปรับเป็นแนวนอน/ด้านบน
- **Mobile ≤ 760px** — เมนูหลักย้ายเป็น Bottom Navigation, Card/เกมเป็น 1 คอลัมน์, ปุ่มมี Touch Target ใหญ่ขึ้น
- รองรับ `viewport-fit=cover` และ Safe Area สำหรับมือถือที่มี Notch/Home Indicator
- Markdown table/code สามารถ scroll แนวนอนโดยไม่ดัน Layout
- AI Bug Spotter, Lobby, Leaderboard, Modal และ AR/Game Lab ปรับขนาดอัตโนมัติ
- ตัวอย่าง `interactive-quiz.html` และ `ar-word-hunt.html` ปรับ Responsive แยกด้วย
- รองรับ `prefers-reduced-motion` และ `prefers-contrast` เพื่อ Accessibility

### Breakpoints หลัก

```text
Desktop XL : > 1180px
Desktop/Tablet : 981–1180px
Tablet : 761–980px
Mobile : 481–760px
Small Mobile : <= 480px
Landscape Phone : height <= 520px
```

## โครงสร้าง

```text
/
├─ index.html
├─ style.css
├─ app.js
├─ manifest.webmanifest
├─ service-worker.js
├─ .nojekyll
├─ content/
│  ├─ manifest.json
│  ├─ day0.md
│  ├─ prompt-cards.md
│  ├─ facilitator-guide.md
│  ├─ edu-teaching.md · edu-school-admin.md · edu-assessment.md   (เดิม day1-education.md)
│  └─ gov-everyday-work.md · gov-official-docs.md · gov-executive-review.md   (เดิม day2-workplace.md)
├─ data/
│  └─ spot-the-bug.json
├─ examples/
│  ├─ interactive-quiz.html
│  └─ ar-word-hunt.html
└─ assets/
   ├─ day0/
   └─ game/
```

## ทดลองในเครื่อง

> ไม่แนะนำดับเบิลคลิก `index.html` โดยตรง เพราะ Fetch/Camera/Service Worker บางฟีเจอร์ต้องใช้ HTTP/HTTPS

### Python

```bash
python -m http.server 8080
```

เปิด `http://localhost:8080`

### VS Code
ใช้ Live Server แล้วเปิดหน้า `index.html`

## Deploy GitHub Pages

1. แตก ZIP แล้ว Commit ไฟล์ทั้งหมดไว้ที่ root ของ repository
2. Push ไป GitHub
3. ไปที่ **Settings → Pages**
4. Source: **Deploy from a branch**
5. Branch: `main` / `(root)`
6. Save และรอ GitHub สร้าง URL

ระบบใช้ relative URLs จึงรองรับ URL แบบ:

```text
https://<username>.github.io/<repository>/
```

## Camera / AR

GitHub Pages ใช้ HTTPS อยู่แล้ว จึงรองรับ `getUserMedia()` บนอุปกรณ์/เบราว์เซอร์ที่อนุญาตกล้อง

- ผู้ใช้ต้องกดอนุญาต Camera
- Demo AR ในชุดนี้ไม่บันทึกหรืออัปโหลด Camera Stream
- ถ้าปฏิเสธ Camera ตัวอย่าง AR มี fallback background ให้ Workshop เดินต่อได้

## Live Classroom / PeerJS

หน้าเว็บทั้งหมดเป็น Static และไม่ต้องมี Backend ของโครงการ แต่ **Live Classroom** ใช้ PeerJS สำหรับการเชื่อมต่อแบบ peer-to-peer/signaling จึงต้องใช้อินเทอร์เน็ตและขึ้นกับบริการ PeerJS ภายนอก

Single Player, Markdown, และ Demo หลักยังใช้งานได้แม้ไม่ใช้ Multiplayer

## เพิ่มเนื้อหา Markdown ใหม่

1. วางไฟล์ `.md` ใน `content/`
2. เพิ่ม entry ใน `content/manifest.json`

```json
{
  "title": "หัวข้อใหม่",
  "file": "content/new-topic.md",
  "icon": "fa-book",
  "category": "Day 0",
  "tags": ["Prompt", "Game"]
}
```

## แก้คำถาม AI Bug Spotter

แก้ `data/spot-the-bug.json` โดยแต่ละข้อมี:

```json
{
  "category": "AI Fact Check",
  "promptContext": "โจทย์...",
  "aiOutput": "ข้อความจาก AI...",
  "options": [{"text":"A"},{"text":"B"},{"text":"C"},{"text":"D"}],
  "correctIndex": 1,
  "explanation": "คำอธิบาย"
}
```

ถ้าเป็น Photo Hunt ให้เพิ่ม `image` เช่น `assets/game/example.svg`

## จุดที่แก้ง่ายสำหรับ Workshop

- `content/day0.md` — เนื้อหาหลัก
- `content/prompt-cards.md` — Prompt Cards
- `data/spot-the-bug.json` — เกม Fact Checking
- `examples/interactive-quiz.html` — ตัวอย่างเกม Quiz
- `examples/ar-word-hunt.html` — ตัวอย่าง Camera AR


## v4.1 — Thai Rendering Fix

- แก้ปัญหาข้อความภาษาไทยใน PNG/MP4 ที่เคยแสดงเป็นสี่เหลี่ยม เนื่องจาก asset รุ่นก่อนใช้ฟอนต์ rasterization ที่ไม่มี Thai glyphs
- สร้าง Day 0 assets ใหม่ด้วยฟอนต์ที่รองรับภาษาไทย
- Prompt Formula และ AI Safety บนหน้า Dashboard เปลี่ยนเป็น Native HTML/CSS เพื่อให้คมชัด อ่านได้ และ Responsive ทุกขนาดจอ
- ยืนยันว่าไฟล์ HTML/CSS/JS/Markdown/JSON ใช้ UTF-8
- เพิ่ม Service Worker cache version ใหม่ เพื่อไม่ให้ browser ใช้ asset รุ่นเก่าจาก cache


## v4.2 — AR Interaction + Mission Deep Links + Gemini Build

- แก้ AR Word Hunt ให้ใช้ Pointer Events + Event Delegation เพื่อรองรับ Mouse / Touch / Stylus อย่างเสถียร
- แตะคำตอบแล้วล็อกการตอบซ้ำ แสดง Feedback และเปลี่ยนรอบอัตโนมัติ
- Mission Cards บนหน้า Day 0 คลิกได้ทั้งใบ และเปิด Prompt/กิจกรรมที่เกี่ยวข้องโดยตรง
- เพิ่ม Google AI Studio Build workflow ใน AR / Game Lab
- เพิ่ม AR Prompt พร้อม Copy และลิงก์ไป Google AI Studio Build
- แนะนำ Workflow: Import GitHub → Prompt Gemini → Live Preview → Test Camera → Push/Export กลับ GitHub


## v4.3 — Restored & Expanded Prompt Library

สาเหตุที่ Prompt Card ดูเหมือนหาย: v4.2 มีเพียง Starter Prompt Cards 8 ใบ และยังไม่ได้แยก Prompt จากเอกสารต้นทางทั้งหมดเข้า Sidebar

v4.3 เพิ่ม Prompt Library แบบแยก Pack:
- Starter Cards
- Learning Games
- Visual & Story
- AR & Gesture
- Review & Teach

รวมมากกว่า 30 Prompt Cards และ Mission Cards บนหน้า Day 0 จะเปิด Prompt Pack ที่ตรงกับ Mission โดยตรง


## v4.4 — Full Production + Marketing & Brand Strategy

เพิ่มและรวมจากระบบเดิมทั้งหมด:
- Day 0 Workshop 4 ชั่วโมง
- Prompt Library ที่มี Template + Assets + ตัวอย่าง Prompt พร้อมใช้
- Day 1 AI เพื่อการศึกษา
- Day 2 AI เพื่อการทำงานประจำ
- Game Prompt Pack
- Visual & Story Pack
- AR & Gesture Pack
- Review / Safety / Teach Pack
- AI Safety / Ethics / PDPA Checklist
- Marketing & Brand Strategy Pack
- Mock Workshop Assets
- Interactive Quiz
- AR Word Hunt
- AI Bug Spotter
- Gemini / Google AI Studio Build Workflow
- PWA / Service Worker / GitHub Pages

### Marketing Workflow
Research Demand → Research Competitor → Business Brain → Brand Value → Positioning → Persona → Pain Point → USP → 10 Topics → Content → Polish → KV → Jingle

Research Prompt ที่ต้องใช้ข้อมูลล่าสุดควรรันบน AI ที่มี Web/Search และต้องตรวจลิงก์/วันที่ข้อมูลก่อนใช้จริง


## v4.5 — Workshop Map Ordered Navigation

Sidebar และ Prompt Library เรียงตาม Workshop Map โดยใช้ `order` + `group` ใน `content/manifest.json`:
M1 Safety → M2 Prompt → M3 Visual Story → M4 Web Game → M5 AR → M6 Review/Teach.
`app.js` จะ sort ตาม `order` ก่อน render ทำให้เพิ่มเอกสารใหม่ภายหลังโดยไม่ทำลำดับ Workshop.


## v4.6 — Suno + Google Flow Music Video Production

เพิ่ม Creative Production Workflow:
- Reference Music DNA Analysis
- Original Song Brief
- Original Thai Lyrics
- Suno Custom Mode workflow
- Producer revision
- Export final audio
- Google Flow Music: Add Audio → Music Video
- Character continuity
- 8-second cinematic shot workflow
- Final MV QA

Reference URL ถูกใช้เพื่อวิเคราะห์คุณลักษณะระดับสูงเท่านั้น
ไม่คัดลอกเนื้อร้อง ทำนอง Hook ตัวตนนักร้อง หรือ MV แบบ shot-for-shot

### Prompt Ready-to-use fix
ลบ placeholder label เช่น `[สมมติฐาน]` และ `[ต้อง Validate Competitor]`
ออกจากส่วน “ตัวอย่าง Prompt พร้อมใช้” แล้ว
โดยเปลี่ยนเป็นคำสั่งภาษาธรรมชาติที่ใช้งานได้ทันที


## v4.7 — Web & Landing Page / Claude Artifacts

เพิ่ม:
- Master Prompt สำหรับ Aroma Specialty Coffee
- Production Master Prompt แบบพร้อมใช้
- Responsive QA Prompt
- Refactoring Prompt
- Publish Checklist
- Mock Brand Assets
- Aroma Landing Page Demo
- Claude shortcut ใน AR / Game Lab
- Manifest / Service Worker integration

Production safety:
Testimonials ในตัวอย่างเป็น Mock Data และแสดง Label ชัดเจน
หากใช้เว็บจริงต้องแทนด้วยรีวิวจริงที่ได้รับอนุญาต


## v4.8 — Downloadable Assets in Markdown

Markdown Renderer รองรับ Local Asset Reference อัตโนมัติแล้ว

ตัวอย่างข้อความเดิม:

`assets/examples/music-mv/ai-workshop-original-lyrics.md`

จะแสดงเป็น:
- Path ของ Asset
- ปุ่ม **เปิด**
- ปุ่ม **ดาวน์โหลด**

รองรับไฟล์ภายใต้:
- `assets/...`
- `examples/...`
- `content/...`
- `data/...`

ระบบใช้ Fetch → Blob → Browser Download เพื่อให้ดาวน์โหลดได้จาก GitHub Pages
และมี fallback เปิดไฟล์ใน Tab ใหม่หาก Browser ไม่อนุญาตการดาวน์โหลดอัตโนมัติ

Markdown Link เดิมที่ชี้ไป Local Asset จะได้รับปุ่มดาวน์โหลดเพิ่มโดยอัตโนมัติด้วย
จึงไม่ต้องแก้ Markdown ทุกไฟล์ทีละไฟล์

## v4.9 — Google Flow Bonus Challenge

เพิ่ม Special Bonus Prompt: **Thai Infinite Possibilities Challenge**

- 10-second cinematic live action
- Contemporary Thailand
- Ordinary → Impossible → Unforgettable
- One continuous physical reality
- 9:16
- 1080×1920+
- 24fps
- Immersive spatial sound
- No subtitles / captions / logos / UI
- Strong anti-stereotype and anti-cliché diversity rules

ดาวน์โหลด Prompt ได้จาก:
`assets/examples/music-mv/google-flow-thai-infinite-challenge.md`


## v4.10 — Google Flow Bonus Navigation Fix

แก้ปัญหา v4.9 ที่ปุ่ม `data-find` ใช้ Search Filter ทำให้เห็นเพียงหัวข้อ Bonus
แต่ส่วน Asset และ Prompt ที่อยู่ใน Subsection ถัดไปถูก Filter ออก

v4.10:
- `data-find` ทำหน้าที่เป็น Deep Link / Scroll เท่านั้น
- แสดงเอกสาร Markdown เต็มทั้งหน้าเสมอ
- Highlight section ที่เปิดจาก Mission/Lab ชั่วคราว
- เพิ่ม Sidebar entry แยก:
  `BONUS — Google Flow: Thai Infinite Challenge`
- Bonus Prompt มี Asset ดาวน์โหลด + Prompt ฉบับเต็มในหน้าเดียว


## v4.11 — Special Gemini Gems (v5: เปลี่ยนเป็น Gemini Skills — `data/gemini-skills.json`)

เพิ่มเมนูหลัก **Special Gemini Gems** แบบ Data-driven

Data source:
`data/special-gemini-gems.json`

รายการเริ่มต้น:
1. Storyboard สุขภาพ
2. Storyboard วิดีโอทำอาหาร

คุณสมบัติ:
- Main navigation ใหม่
- Dynamic JSON loader
- เรียงด้วย `order`
- ซ่อนรายการด้วย `enabled: false`
- Search รายการ
- Reload JSON
- External links เปิด New Tab
- `rel="noopener noreferrer"`
- Responsive Desktop / Tablet / Mobile
- Mobile bottom navigation ปรับเป็น 5 เมนู

เพิ่ม Gem ในอนาคตโดยแก้ JSON เท่านั้น
ไม่ต้องแก้ `index.html` หรือ `app.js`

รายละเอียด schema:
`data/special-gemini-gems.README.md`
