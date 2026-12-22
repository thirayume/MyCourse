# แผนปรับปรุง LMS — thirayume.github.io/MyCourse

สถานะ: ร่างแผน (22 ธ.ค. 2026) — รอยืนยันก่อนลงมือ

## 1. ปัญหาปัจจุบัน

- หน้าในคอร์สมีแถบนำทางสองชั้น คือแถบบนของเว็บ และ navbar เดิมของแอป "AI Workshop Hub · Full Production v4.11" ซึ่งมีแท็บ Day 0 / Gemini Skills / คลังเนื้อหา / Bug Spotter / AR Lab
  - แถบเดิมไม่เข้ากับดีไซน์ใหม่
  - เมื่ออยู่ในคอร์สย่อย แท็บเหล่านี้ไม่เกี่ยวกับคอร์สนั้น
- ไม่มีทางกลับหน้าหลัก LMS ที่ชัดเจนจากในคอร์ส
- ทุกคอร์สใช้ตัวอ่าน Markdown ตัวเดียวกัน จึงยังไม่มีบทเรียน ลำดับ โมดูล หรือความคืบหน้าแบบ LMS
- Prompt Library แยกจากคอร์ส เมื่อกด "เปิดในคอร์ส" จะไปที่คลังเนื้อหารวม ไม่ใช่บทเรียนของคอร์สนั้น
- ขายคอร์สได้แค่ผ่าน LINE (ปุ่มสมัคร) ยังไม่มีบัญชีผู้เรียน การชำระเงิน หรือการเปิดสิทธิ์อัตโนมัติ
- ข้อจำกัดสำคัญ: GitHub Pages เป็น repo สาธารณะ จึงเก็บเนื้อหาคอร์สเสียเงินไว้ใน repo ไม่ได้

## 2. โครงสร้างเนื้อหา (Content model)

```
Track (5 กลุ่ม) → Course → Module → Lesson → Blocks (เนื้อหา · Prompt card · Asset · Activity · Quiz)
```

- `courses/<slug>/course.json` (หรือ front-matter ใน course.md) มีฟิลด์ต่อไปนี้:
  - ข้อมูลคอร์ส: track, ราคา, ระดับ, ผลลัพธ์การเรียนรู้, ผู้สอน, FAQ
  - `modules[]`: แต่ละโมดูลมี lessons
  - แต่ละ lesson มี `id`, `title`, `type`, `src`, `preview`, `duration`
    - `type` เป็นหนึ่งใน `doc` · `prompts` · `video` · `activity` · `quiz`
    - `src` คือไฟล์ Markdown หรือหัวข้อ
    - `preview: true` คือบทเรียนตัวอย่างที่เปิดฟรีในคอร์สเสียเงิน
- Prompt card อยู่ในบทเรียนของคอร์สนั้น โดย Prompt Library ดึงมาจากบทเรียน
  - การ์ดแต่ละใบจึงรู้ว่าอยู่ใน track › course › lesson ไหน
  - ปุ่ม "เปิดในบทเรียน" พาไปที่บทเรียนนั้นโดยตรง
- Bug Spotter, AR Lab และ Gemini Skills เปลี่ยนจากแท็บของแอปเป็น activity ในบทเรียนของคอร์สที่เกี่ยวข้อง และยังมีหน้ารวมใน "เครื่องมือ"

## 3. Site map

| URL | หน้า | เนื้อหา |
|---|---|---|
| `/MyCourse/` | **LMS Home (Landing)** | Hero + ค้นหาคอร์ส · 5 กลุ่ม (track tiles) · คอร์สแนะนำ/ใหม่ · ฟรี vs เสียเงิน · ขั้นตอนเรียน (เลือก → สมัคร → เรียน → ใบประกาศ) · ผู้สอน · หน่วยงานที่เคยอบรม · FAQ · CTA |
| `/MyCourse/courses/` | Catalog | กรองตามกลุ่ม ระดับ ราคา รูปแบบ (ออนไลน์/On-site) · ค้นหา · เรียงลำดับ |
| `/MyCourse/tracks/<track>/` | หน้ากลุ่ม (5 หน้า) | ภาพรวม · Learning path · คอร์สในกลุ่ม · Prompt pack ของกลุ่ม · Gemini Skills ของกลุ่ม |
| `/MyCourse/courses/<slug>/` | **หน้าคอร์ส (หน้าขาย)** | ผลลัพธ์การเรียนรู้ · หลักสูตร (โมดูล/บทเรียน, ติดป้าย "ดูตัวอย่าง") · ผู้สอน · ระยะเวลา · ราคา · ปุ่ม เริ่มเรียนฟรี / ซื้อคอร์ส / สมัคร On-site · FAQ · คอร์สที่เกี่ยวข้อง |
| `/MyCourse/learn/<slug>/<lesson>` | **Course player** | แถบบนแบบบาง · สารบัญโมดูล/บทเรียนด้านซ้ายพร้อมเครื่องหมายเรียนจบ · เนื้อหาบทเรียน · บทก่อนหน้า/ถัดไป · ปุ่ม "เรียนจบบทนี้" |
| `/MyCourse/prompts/` | Prompt Library | จัดตาม กลุ่ม › คอร์ส › ชุด · คัดลอก · ลิงก์ไปบทเรียน |
| `/MyCourse/tools/` | เครื่องมือ | Gemini Skills · Bug Spotter · AR Lab · ตัวอย่างแอป (จัดตามกลุ่ม) |
| `/MyCourse/my/` | คอร์สของฉัน | คอร์สที่ลงทะเบียน · ความคืบหน้า · ใบประกาศ · ใบเสร็จ (Phase 2+) |
| `/MyCourse/checkout/<slug>` | ชำระเงิน | สรุปคำสั่งซื้อ · คูปอง · ช่องทางชำระเงิน (Phase 3) |
| `/MyCourse/about/`, `/faq/`, `/policies/` | ผู้สอน · FAQ · นโยบาย | เงื่อนไขการใช้งาน · คืนเงิน · ความเป็นส่วนตัว (PDPA) — จำเป็นสำหรับการขาย |

ลิงก์เดิมทุกลิงก์ยังใช้ได้ผ่าน redirect ได้แก่ `courses/smart-teacher-day0/`, QR ห้องเรียนสด, `?doc=` และ `#game`

## 4. Navigation

**แถบบน LMS (ทุกหน้ายกเว้น player)**

```
[โลโก้ THIRAYUME · Academy] → หน้าหลัก LMS
คอร์สทั้งหมด ▾ (เมนูใหญ่ 5 กลุ่ม + คอร์สเด่นของแต่ละกลุ่ม) · Prompt Library · เครื่องมือ · เกี่ยวกับ
[ค้นหา] [คอร์สของฉัน / เข้าสู่ระบบ] [TH/EN] [ธีม] [ปุ่ม LINE]
```

- ลิงก์ "← Portfolio" ย้ายไปไว้ที่ footer และตัวสลับเว็บไซต์
- หน้าภายในทุกหน้ามี breadcrumb: `LMS › AI for Government › หนังสือราชการ…`

**แถบบนในคอร์ส (player)** ใช้แทน navbar "AI Workshop Hub v4.11"

```
[← โลโก้ = หน้าหลัก LMS]  LMS › กลุ่ม › ชื่อคอร์ส   ▓▓▓░░ 3/8 บทเรียน   [คอร์สของฉัน]
```

- Mobile: สารบัญบทเรียนเป็น drawer · ปุ่ม ก่อนหน้า/ถัดไป อยู่ด้านล่าง

## 5. ระบบขายคอร์ส — ทางเลือกสถาปัตยกรรม

| | A. Static + Supabase + Payment gateway (แนะนำ) | B. แพลตฟอร์ม LMS สำเร็จรูป (Teachable/Thinkific/LearnWorlds) | C. ย้ายทั้งระบบเป็นแอป (Next.js บน Vercel + Supabase) |
|---|---|---|---|
| หน้าเว็บ/แบรนด์ | คงดีไซน์ Aqua Splash เดิมทั้งหมด | ดีไซน์ตามแพลตฟอร์ม | ควบคุมได้ทั้งหมด |
| บัญชีผู้เรียน | Supabase Auth (อีเมล OTP, Google, LINE Login) | มีให้ | Supabase/Auth.js |
| ชำระเงิน | Omise หรือ Stripe (บัตร + PromptPay QR) → webhook (Edge Function) → เปิดสิทธิ์อัตโนมัติ | Stripe/PayPal (PromptPay จำกัด) | เหมือน A |
| เนื้อหาเสียเงิน | Private bucket + RLS + signed URL (ไม่อยู่ใน repo) | อยู่บนแพลตฟอร์ม | เหมือน A |
| ค่าใช้จ่าย | เริ่มที่ free tier + ค่าธรรมเนียมชำระเงิน | ค่ารายเดือน + ค่าธรรมเนียม | ค่า hosting + ค่าพัฒนามากที่สุด |
| งานพัฒนา | ปานกลาง | น้อย | มาก |

### ตัวเลือก A′ — ใช้ Neon แทน Supabase (ผู้ใช้ขอ 22 ธ.ค. 2026)

Neon มีแค่ฐานข้อมูล Postgres แบบ serverless จึงต้องเพิ่มส่วนต่อไปนี้ให้ครบเท่า Supabase

| หน้าที่ | ใช้อะไร |
|---|---|
| ฐานข้อมูล: courses, enrollments, orders, progress, certificates | **Neon Postgres** (มี branch แยก dev/prod) |
| เข้าสู่ระบบ | **Neon Auth** (อีเมล/Google) หรือ Auth.js / Clerk — LINE Login ต้องต่อเพิ่ม |
| API ที่ปลอดภัย: checkout, webhook ชำระเงิน, ออกใบประกาศ, signed URL | **Cloudflare Workers** (หรือ Vercel Functions) + `@neondatabase/serverless` — connection string อยู่ใน secret ของ Worker เท่านั้น ห้ามอยู่ในหน้าเว็บ |
| ไฟล์คอร์สเสียเงิน (private) | **Cloudflare R2** + signed URL อายุสั้น (Neon ไม่มี object storage) |
| ชำระเงิน | Omise / Stripe เหมือนเดิม → webhook เข้า Worker → เขียน enrollment ลง Neon |

- หน้าเว็บยังเป็น static บน GitHub Pages เหมือนเดิม และเรียก API ของ Worker ผ่าน `fetch` พร้อม token ของผู้เรียน
- ตาราง (ร่าง):
  - `users`
  - `courses (slug, price, status)`
  - `enrollments (user_id, course_slug, source, created_at)`
  - `orders (id, user_id, items, amount, provider_ref, status)`
  - `lesson_progress (user_id, course_slug, lesson_key, done_at)`
  - `certificates (id, user_id, course_slug, code, issued_at)`
  - `coupons`
- `lesson_key` ใช้รูปแบบเดียวกับ Phase 1 (`<ไฟล์>.<รหัสบท>` เช่น `prompt-marketing-brand-pack.M03`) ความคืบหน้าใน localStorage จึงย้ายขึ้นฐานข้อมูลได้ตรง ๆ
- งานที่ผู้ใช้ทำเอง: สร้าง project/branch ใน Neon แล้วเก็บ connection string เป็น secret ของ Worker — Claude ไม่ใส่หรือเก็บรหัสผ่าน/โทเค็นเอง

ช่วงเริ่มต้นใช้ระหว่างรอได้ (Phase 0): สมัครผ่าน LINE OA → โอน PromptPay → ส่ง "รหัสเปิดคอร์ส" ให้ผู้เรียน (ทำมือ)

### การเข้าระบบหลังบ้าน (admin) — ผู้ใช้ขอ 22 ธ.ค. 2026

เงื่อนไข: เข้าได้เฉพาะบัญชี Google ของเจ้าของ **2 บัญชี** เท่านั้น ถ้าใช้ Google ไม่ได้ ให้ใช้รหัสผ่าน + แอป Authenticator (TOTP)
รายชื่ออีเมลที่อนุญาต **ห้ามเขียนลง repo** (ทั้งสอง repo เป็นสาธารณะ) — เก็บเป็น secret `ADMIN_EMAILS` ของ Worker เท่านั้น

| ส่วน | ปัจจุบัน | แนวทาง |
|---|---|---|
| Portfolio `/admin` (Sveltia CMS) | เข้าด้วยบัญชี GitHub — บันทึกได้เฉพาะบัญชีที่มีสิทธิ์เขียน repo (คือเจ้าของคนเดียว) | **ทันที:** เปิด 2FA ของ GitHub ด้วยแอป Authenticator (= รหัสผ่าน + TOTP) · **ถ้าต้องการ Google:** ย้ายเว็บไปโดเมนของตัวเองที่ผ่าน Cloudflare แล้วครอบ `/admin` ด้วย Cloudflare Access (Google login + allowlist 2 อีเมล, ฟรีถึง 50 ผู้ใช้) — Sveltia ยังต้องล็อกอิน GitHub ต่ออีกชั้นเพื่อ commit |
| LMS admin (Phase 2–3: คำสั่งซื้อ ผู้เรียน คอร์ส) | ยังไม่มี | Google OAuth ผ่าน Neon Auth / Auth.js บน Cloudflare Worker · Worker ตรวจ `email_verified` และอีเมลต้องอยู่ใน `ADMIN_EMAILS` ทุก request ฝั่ง server (ไม่เชื่อค่าจากเบราว์เซอร์) · สำรอง: รหัสผ่าน (hash argon2/bcrypt) + TOTP เก็บใน Neon · session cookie `HttpOnly; Secure; SameSite=Lax` · log การเข้าใช้ใน `audit_log` |

งานที่ผู้ใช้ทำเอง: สร้าง OAuth Client ใน Google Cloud Console, ตั้ง secret `ADMIN_EMAILS` / `GOOGLE_CLIENT_SECRET` ใน Worker, เปิด 2FA ของ GitHub

## 6. Phases

1. **Phase 1 — IA และดีไซน์ (static, ทำได้ทันที)**
   - แถบบนใหม่ + เมนูใหญ่ 5 กลุ่ม + breadcrumb
   - หน้า LMS Home แบบ landing · หน้ากลุ่ม 5 หน้า · หน้าคอร์ส (หน้าขาย) พร้อม syllabus
   - Course player ใหม่แทน navbar v4.11
     - มีโมดูลและบทเรียน
     - Prompt card อยู่ในบทเรียน
     - activity: Bug Spotter / AR Lab / Gemini Skills
     - ความคืบหน้าเก็บใน localStorage
   - Prompt Library จัดตาม กลุ่ม › คอร์ส และลิงก์ไปบทเรียน
   - หน้านโยบาย/FAQ
   - ลิงก์เดิมทั้งหมดยังใช้ได้
2. **Phase 2 — บัญชีผู้เรียน**
   - เข้าสู่ระบบ · คอร์สของฉัน · ซิงก์ความคืบหน้า
   - ใบประกาศ PDF พร้อมรหัสตรวจสอบ
   - แบบทดสอบท้ายคอร์ส
   - PDPA consent
3. **Phase 3 — ขายคอร์ส**
   - Checkout · ชำระเงิน (บัตร/PromptPay) · เปิดสิทธิ์อัตโนมัติ · เนื้อหาเสียเงินใน private storage
   - คูปอง · ใบเสร็จ / ใบกำกับภาษี
   - หลังบ้าน: คำสั่งซื้อ · ผู้เรียน · รายได้
   - แจ้งเตือนทางอีเมล/LINE
4. **Phase 4 — การตลาด**
   - รีวิวผู้เรียน · Bundle / Membership รายปี
   - แพ็กเกจ On-site สำหรับหน่วยงาน (ใบเสนอราคา)
   - Affiliate · Analytics

## 7. สิ่งที่ต้องตัดสินใจ

- สถาปัตยกรรมระบบขาย (A / B / C) และผู้ให้บริการชำระเงิน (Omise / Stripe / อื่น ๆ) — ต้องตัดสินใจก่อน Phase 2
- ชื่อแบรนด์ของ LMS เช่น "THIRAYUME Academy" หรือคง "My Courses"
- คอร์สไหนเป็นคอร์สเสียเงิน และราคา
- นิติบุคคลที่ออกใบเสร็จ/ใบกำกับภาษี (ใช้ในขั้นตอน checkout)

## Draft courses ("เร็วๆ นี้" with content)

A course with `status: "soon"` can already carry `modules`. Then:

- Its course page shows the syllabus, but the lesson titles are not links and the button is "แจ้งความสนใจทาง LINE".
- Its lessons open only with `?preview=1` (e.g. `courses/ai-in-healthcare/?preview=1`) — for the author's review. The files are still public in this repo, so never put paid content here.
- A lesson file used only by draft courses is left out of the Prompt Library and of the prompt count in `courses/stats.json`.
- Its `content/manifest.json` entry carries `"draft": true`, which hides it from the Day 0 app's sidebar.

To open one: set `status` to `"open"` in `courses/catalog.json`, remove `"draft": true` from its manifest entry, then run `python tools/build_pages.py`.

Opened on 22 Dec 2026 (all 17 courses now open): `ai-for-msme` (msme-business-ai.md, SME1–SME6), `ai-in-healthcare` (health-ai-practice.md, HC1–HC6), `digital-citizen-ai-safety` (citizen-digital-safety.md, DC1–DC6). Sample files are in `courses/smart-teacher-day0/assets/examples/{msme,health,citizen}/`, covers in `assets/covers/`.
