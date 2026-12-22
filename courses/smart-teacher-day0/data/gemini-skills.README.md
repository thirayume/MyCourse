# Gemini Skills — Data Source

หน้า **Gemini Skills** (เดิมชื่อ Special Gemini Gems) อ่านรายการจากไฟล์:

`data/gemini-skills.json`

## เพิ่ม Skill ใหม่

เพิ่ม object ใหม่ใน `items`:

```json
{
  "id": "my-new-skill",
  "title": "ชื่อ Skill",
  "description": "คำอธิบายสั้น ๆ",
  "category": "Storyboard",
  "icon": "fa-wand-magic-sparkles",
  "url": "https://gemini.google.com/...",
  "order": 40,
  "enabled": true,
  "tracks": ["msme"]
}
```

### Fields

- `id` — ค่าไม่ซ้ำกัน (ใช้อ้างใน `skills` ของคอร์สใน `courses/catalog.json`)
- `title` — ชื่อที่แสดงบนหน้าเว็บ
- `description` — คำอธิบาย
- `category` — ป้ายหมวด
- `icon` — Font Awesome icon เช่น `fa-heart-pulse`
- `url` — External URL (http/https)
- `order` — ตัวเลขสำหรับเรียงลำดับ
- `enabled` — `true` แสดง, `false` ซ่อน
- `tracks` — กลุ่มคอร์ส: `msme`, `health`, `edu`, `citizen`, `gov`
- `note` — บันทึกภายใน (ไม่แสดงบนหน้าเว็บ)

ไม่จำเป็นต้องแก้ `index.html` หรือ `app.js` เมื่อเพิ่มรายการใหม่
เพียงแก้ JSON แล้ว Push ขึ้น GitHub Pages
