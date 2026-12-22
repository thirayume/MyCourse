# -*- coding: utf-8 -*-
"""Privacy notice and terms of use for the LMS (used by build_pages.py -> privacy/, terms/).

Describes what the site actually does TODAY: a static site with no accounts, no analytics and no server-side
storage. Update this file (and UPDATED) before learner accounts or payments go live (LMS-PLAN Phase 2-3).
"""

UPDATED_TH = "22 ธันวาคม 2569"
UPDATED_EN = "22 December 2026"
LINE = "https://lin.ee/O83WAG3"
PORTFOLIO = "https://thirayume.github.io/#contact"

PRIVACY_TH = f"""
<h1>นโยบายความเป็นส่วนตัว</h1>
<p class="lms-doc__meta">ปรับปรุงล่าสุด {UPDATED_TH}</p>
<p>นโยบายนี้อธิบายว่าเว็บไซต์ My Courses (thirayume.github.io/MyCourse) จัดการข้อมูลของคุณอย่างไร ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)
ผู้ควบคุมข้อมูลคือ <b>ถิรายุ มีฤกษ์สม</b> เจ้าของและผู้ดูแลเว็บไซต์</p>

<h2>สรุปสั้น ๆ</h2>
<ul>
<li>ตอนนี้ <b>ไม่มีระบบสมาชิก ไม่มีการเก็บข้อมูลส่วนบุคคลบนเซิร์ฟเวอร์ของเรา และไม่มีเครื่องมือวิเคราะห์หรือโฆษณาติดตามผู้ใช้</b></li>
<li>ความคืบหน้าการเรียนบันทึกไว้ <b>ในเบราว์เซอร์ของคุณเท่านั้น</b></li>
<li>ถ้าคุณติดต่อเราทาง LINE เราจะใช้ข้อมูลนั้นเพื่อตอบคำถามและจัดการการสมัครเรียนเท่านั้น</li>
</ul>

<h2>1. ข้อมูลที่เก็บไว้ในเบราว์เซอร์ของคุณ (localStorage)</h2>
<ul>
<li>ภาษาและธีม (สว่าง/มืด) ที่คุณเลือก</li>
<li>ความคืบหน้าการเรียน: บทที่เรียนจบและบทล่าสุดของแต่ละคอร์ส และความคืบหน้า Mission ของ Workshop Day 0</li>
</ul>
<p>ข้อมูลเหล่านี้ไม่ถูกส่งมาที่เรา ลบได้ทุกเมื่อที่หน้า <a href="../my/">คอร์สของฉัน</a> → "ล้างความคืบหน้า" หรือล้างข้อมูลเว็บไซต์ในเบราว์เซอร์ เว็บไซต์นี้ไม่ใช้คุกกี้ของเราเอง</p>

<h2>2. เกม AI Bug Spotter แบบห้องเรียนสด</h2>
<p>เมื่อเข้าห้องเรียนสด ชื่อเล่นที่คุณพิมพ์และคะแนนจะถูกส่งตรงระหว่างเครื่องผู้เล่นกับเครื่องผู้สอน (peer-to-peer) โดยใช้บริการเชื่อมต่อของ PeerJS
เราไม่ได้บันทึกชื่อหรือคะแนนไว้ แนะนำให้ใช้ชื่อเล่น ไม่ใช้ชื่อ-นามสกุลจริงหรือข้อมูลระบุตัวตน</p>

<h2>3. กล้องใน AR / Game Lab</h2>
<p>กล้องจะเปิดหลังจากคุณกดปุ่มอนุญาตเท่านั้น ภาพจากกล้องประมวลผลในเบราว์เซอร์ ไม่ถูกบันทึกหรืออัปโหลด</p>

<h2>4. บริการภายนอกที่เว็บไซต์เรียกใช้</h2>
<ul>
<li><b>GitHub Pages</b> — ให้บริการเว็บไซต์ อาจบันทึกข้อมูลการเข้าชมทางเทคนิค เช่น หมายเลข IP ตามนโยบายของ GitHub</li>
<li><b>Google Fonts, jsDelivr, cdnjs, unpkg</b> — ส่งไฟล์ฟอนต์และสคริปต์ เบราว์เซอร์ของคุณจะติดต่อบริการเหล่านี้โดยตรง</li>
<li><b>PeerJS</b> — เชื่อมต่อห้องเรียนสด (ข้อ 2)</li>
<li>ลิงก์ไปยังบริการอื่น เช่น LINE, Gemini, Google AI Studio, Claude, Suno — เมื่อคุณเปิดลิงก์ จะอยู่ภายใต้นโยบายของบริการนั้น</li>
</ul>

<h2>5. การติดต่อทาง LINE</h2>
<p>ข้อมูลที่คุณส่งมาทาง <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a> เช่น ชื่อ หน่วยงาน หรือคอร์สที่สนใจ ใช้เพื่อตอบคำถาม สมัครเรียน และนัดอบรมเท่านั้น
ไม่ขายหรือส่งต่อให้ผู้อื่น และเก็บไว้เท่าที่จำเป็นต่อการให้บริการ</p>

<h2>6. ข้อมูลที่คุณพิมพ์ลงในเครื่องมือ AI</h2>
<p>Prompt ในคอร์สใช้กับบริการ AI ภายนอกที่คุณเลือกเอง ข้อมูลที่คุณพิมพ์ลงในบริการเหล่านั้นอยู่ภายใต้นโยบายของผู้ให้บริการ
อย่าใส่ข้อมูลส่วนบุคคลของผู้อื่น ข้อมูลผู้ป่วย ข้อมูลนักเรียน หรือเอกสารลับ ก่อนลบหรือปิดบังข้อมูลที่ระบุตัวตนได้</p>

<h2>7. สิทธิของคุณ</h2>
<p>คุณมีสิทธิขอเข้าถึง แก้ไข ลบ หรือคัดค้านการใช้ข้อมูลส่วนบุคคลที่คุณส่งให้เรา ติดต่อได้ทาง <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a>
หรือช่องทางในหน้า <a href="{PORTFOLIO}">ติดต่อ</a> และมีสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล</p>

<h2>8. การเปลี่ยนแปลงนโยบาย</h2>
<p>ก่อนเปิดระบบบัญชีผู้เรียนหรือการชำระเงิน เราจะปรับนโยบายนี้และขอความยินยอมจากคุณในส่วนที่จำเป็น วันที่ปรับปรุงล่าสุดแสดงไว้ด้านบน</p>
"""

PRIVACY_EN = f"""
<h1>Privacy notice</h1>
<p class="lms-doc__meta">Last updated {UPDATED_EN}</p>
<p>This notice explains how the My Courses website (thirayume.github.io/MyCourse) handles your data under Thailand's Personal Data Protection Act B.E. 2562 (PDPA).
The data controller is <b>Thirayu Meererksom</b>, who owns and runs the site.</p>

<h2>In short</h2>
<ul>
<li>Today there are <b>no accounts, no personal data stored on our servers, and no analytics or advertising trackers</b>.</li>
<li>Your learning progress is saved <b>in your own browser only</b>.</li>
<li>If you contact us on LINE, we use what you send only to answer you and handle enrolment.</li>
</ul>

<h2>1. What is kept in your browser (localStorage)</h2>
<ul>
<li>Your language and light/dark theme.</li>
<li>Learning progress: completed and last-opened lessons per course, and Day 0 workshop mission progress.</li>
</ul>
<p>This never reaches us. Clear it any time under <a href="../my/">My learning</a> → "Clear progress", or by clearing site data in your browser. The site sets no cookies of its own.</p>

<h2>2. AI Bug Spotter live classroom</h2>
<p>In a live classroom, the nickname you type and your score travel directly between the players' and the host's devices (peer-to-peer) via the PeerJS connection service.
We do not store names or scores. Please use a nickname rather than your full name.</p>

<h2>3. Camera in the AR / Game Lab</h2>
<p>The camera only starts after you allow it. Video is processed in your browser and is never recorded or uploaded.</p>

<h2>4. Third-party services the site loads</h2>
<ul>
<li><b>GitHub Pages</b> hosts the site and may log technical data such as IP addresses under GitHub's policy.</li>
<li><b>Google Fonts, jsDelivr, cdnjs, unpkg</b> serve fonts and scripts; your browser contacts them directly.</li>
<li><b>PeerJS</b> connects live classrooms (section 2).</li>
<li>Links to other services — LINE, Gemini, Google AI Studio, Claude, Suno — follow those services' own policies once opened.</li>
</ul>

<h2>5. Contacting us on LINE</h2>
<p>What you send through <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a> — such as your name, organisation or the course you're interested in — is used only to reply, enrol you and arrange training.
It is never sold or shared, and kept only as long as needed to serve you.</p>

<h2>6. What you type into AI tools</h2>
<p>Course prompts are used with external AI services of your choice, under those providers' policies.
Don't paste other people's personal data, patient or student records, or confidential documents without first removing anything that identifies a person.</p>

<h2>7. Your rights</h2>
<p>You may ask to access, correct, delete or object to the use of personal data you have sent us — contact us on <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a>
or via the <a href="{PORTFOLIO}">contact page</a>. You may also complain to Thailand's Personal Data Protection Committee.</p>

<h2>8. Changes</h2>
<p>Before learner accounts or payments go live we will update this notice and ask for your consent where required. The date above shows the latest revision.</p>
"""

TERMS_TH = f"""
<h1>เงื่อนไขการใช้งาน</h1>
<p class="lms-doc__meta">ปรับปรุงล่าสุด {UPDATED_TH}</p>
<p>การใช้เว็บไซต์ My Courses ถือว่าคุณยอมรับเงื่อนไขต่อไปนี้</p>

<h2>1. การใช้เนื้อหา</h2>
<ul>
<li>คอร์สฟรี บทเรียน และ Prompt ใช้เพื่อการเรียนรู้และนำไปใช้ในงานของคุณหรือหน่วยงานของคุณได้ รวมถึงดัดแปลง Prompt ให้เหมาะกับงาน</li>
<li>ห้ามนำเนื้อหาคอร์ส ภาพ หรือชุด Prompt ไปเผยแพร่ซ้ำ ขาย หรืออ้างว่าเป็นผลงานของตนเอง โดยไม่ได้รับอนุญาต ถ้าต้องการนำไปสอนต่อหรือใช้ในหลักสูตร ติดต่อทาง <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a></li>
<li>ข้อมูลตัวอย่างในคอร์ส (ร้านค้า บุคคล หน่วยงาน ตัวเลข) เป็นข้อมูลสมมติเพื่อการฝึก</li>
</ul>

<h2>2. ผลลัพธ์จาก AI</h2>
<p>คำตอบจาก AI อาจผิดพลาด ไม่ครบ หรือไม่เป็นปัจจุบัน ต้องตรวจสอบข้อเท็จจริง แหล่งอ้างอิง ระเบียบ และข้อกฎหมายก่อนใช้งานจริงทุกครั้ง
โดยเฉพาะงานด้านสุขภาพ กฎหมาย การเงิน และเอกสารราชการ ผู้ใช้เป็นผู้รับผิดชอบการตัดสินใจและเอกสารที่นำไปใช้</p>

<h2>3. การใช้ข้อมูลอย่างปลอดภัย</h2>
<p>ห้ามใส่ข้อมูลส่วนบุคคลของผู้อื่น ข้อมูลผู้ป่วย ข้อมูลนักเรียน หรือข้อมูลลับของหน่วยงานลงในเครื่องมือ AI โดยไม่ได้รับอนุญาต และให้ปฏิบัติตาม PDPA และนโยบายของหน่วยงานคุณ</p>

<h2>4. เครื่องมือและบริการภายนอก</h2>
<p>คอร์สแนะนำบริการภายนอก เช่น Gemini, Claude, Suno และ Google Flow บริการเหล่านี้มีเงื่อนไข ค่าบริการ และข้อจำกัดของตนเอง ซึ่งอาจเปลี่ยนแปลงได้โดยไม่ขึ้นกับเรา</p>

<h2>5. คอร์สเสียเงินและการอบรม</h2>
<p>รายละเอียดราคา การชำระเงิน และสิทธิ์การเข้าเรียนของคอร์สเสียเงินหรือการอบรม On-site จะแจ้งเป็นรายกรณีทาง LINE OA หรือในใบเสนอราคา
เงื่อนไขส่วนนี้จะปรับเมื่อเปิดระบบชำระเงินออนไลน์</p>

<h2>6. ข้อจำกัดความรับผิด</h2>
<p>เนื้อหาให้ไว้ "ตามสภาพ" เพื่อการเรียนรู้ เราพยายามให้ถูกต้องและเป็นปัจจุบัน แต่ไม่รับประกันผลลัพธ์จากการนำไปใช้ และอาจปรับปรุง เพิ่ม หรือยกเลิกเนื้อหาได้</p>

<h2>7. ติดต่อ</h2>
<p>สอบถามเรื่องเงื่อนไขการใช้งานได้ทาง <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a> ดูเรื่องข้อมูลส่วนบุคคลได้ที่ <a href="../privacy/">นโยบายความเป็นส่วนตัว</a></p>
"""

TERMS_EN = f"""
<h1>Terms of use</h1>
<p class="lms-doc__meta">Last updated {UPDATED_EN}</p>
<p>By using the My Courses website you agree to these terms.</p>

<h2>1. Using the content</h2>
<ul>
<li>Free courses, lessons and prompts are for learning and for use in your own or your organisation's work, including adapting the prompts.</li>
<li>Don't republish, sell or present course content, images or prompt packs as your own without permission. To teach with them or include them in a curriculum, ask on <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a>.</li>
<li>Sample data in the courses (shops, people, agencies, figures) is fictional and for practice only.</li>
</ul>

<h2>2. AI output</h2>
<p>AI answers can be wrong, incomplete or out of date. Always check facts, sources, regulations and the law before real use —
especially for health, legal, financial and official documents. You remain responsible for decisions and documents you use.</p>

<h2>3. Using data safely</h2>
<p>Don't put other people's personal data, patient or student records, or confidential organisational data into AI tools without authorisation. Follow the PDPA and your organisation's policies.</p>

<h2>4. External tools and services</h2>
<p>Courses recommend external services such as Gemini, Claude, Suno and Google Flow. They have their own terms, fees and limits, which may change independently of us.</p>

<h2>5. Paid courses and training</h2>
<p>Prices, payment and access for paid courses or on-site training are agreed case by case via LINE OA or a quotation.
This section will be updated when online payment opens.</p>

<h2>6. Limitation of liability</h2>
<p>Content is provided "as is" for learning. We aim to keep it accurate and current but cannot guarantee results from its use, and may update, add or withdraw content.</p>

<h2>7. Contact</h2>
<p>Questions about these terms: <a href="{LINE}" target="_blank" rel="noopener">LINE OA</a>. For personal data, see the <a href="../privacy/">privacy notice</a>.</p>
"""

PAGES = {
    "privacy": {"title_th": "นโยบายความเป็นส่วนตัว", "title_en": "Privacy notice", "th": PRIVACY_TH, "en": PRIVACY_EN,
                "desc": "นโยบายความเป็นส่วนตัวของ My Courses — ไม่มีระบบสมาชิก ความคืบหน้าเก็บในเบราว์เซอร์ของคุณ"},
    "terms": {"title_th": "เงื่อนไขการใช้งาน", "title_en": "Terms of use", "th": TERMS_TH, "en": TERMS_EN,
              "desc": "เงื่อนไขการใช้งานคอร์ส บทเรียน และ Prompt ของ My Courses"},
}
