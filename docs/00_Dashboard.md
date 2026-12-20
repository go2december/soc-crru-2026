---
title: "SOC-CRRU Project Dashboard"
type: "moc"
aliases: ["Index", "Home"]
---

# 🎯 Project Knowledge Base (MOC)

ยินดีต้อนรับสู่ศูนย์กลางข้อมูลของโปรเจกต์ SOC-CRRU! 
หน้านี้ทำหน้าที่เป็น **"สารบัญหลัก (Map of Content)"** เพื่อใช้เชื่อมโยงกับ AI และป้องกันปัญหา Token Overload

---

## 🚀 1. Active Space (พื้นที่ทำงานปัจจุบัน)
โฟลเดอร์นี้ใช้เป็นจุดพักไฟล์สำหรับฟีเจอร์หรือบัคที่เรากำลังแก้อยู่ **(ห้ามเก็บของเก่าไว้เด็ดขาด)**
- `[[Project_Tracker.base|📊 Project Tracker (.base — Tasks & Architecture)]]` (ตาราง/Kanban ติดตามสถานะงานอัตโนมัติ)
- `[[Project_Map.canvas|🗺️ Project Visual Map]]` (แผนที่เชื่อมโยงโปรเจกต์เชิงภาพ)
- `[[log|📜 Wiki & Decision Log]]` (บันทึกประวัติการอัปเดตความรู้และการตัดสินใจแบบ append-only)
- `[[raw/README|📥 Raw Sources]]` (คลังเอกสารต้นฉบับดิบสำหรับให้ AI สังเคราะห์เข้า Wiki)
- `[[01_Active_Tasks/Current_Status.md]]` (ภาพรวมสถานะล่าสุด)
- `[[01_Active_Tasks/plan-short-courses-strategy.md|📋 Plan: Short Courses Strategy]]` (Freeze ฟีเจอร์ — รอเนื้อหาหลักสูตรจริงจากคณะ)
- **วิธีสั่ง AI:** "เข้าไปอ่านรายละเอียดที่ `01_Active_Tasks/<ชื่อไฟล์>.md` แล้วเริ่มทำงานได้เลย"

---

## 🌐 2. Webometrics & Audit Standards (มาตรฐานและแนวทางตรวจสอบเว็บไซต์)
เอกสารมาตรฐานและแนวทางยกระดับ Webometrics Ranking มหาวิทยาลัยราชภัฏเชียงราย:
- `[[04_Webometrics_Guidelines/00_Webometrics_MOC|🌐 Webometrics Standard Map of Content (MOC)]]`
- `[[04_Webometrics_Guidelines/01_Policy_and_Governance|📋 นโยบายระดับมหาวิทยาลัย บทบาทหน่วยงาน และ Roadmap 3-12 เดือน]]`
- `[[04_Webometrics_Guidelines/02_Technical_SEO_Checklist|⚙️ มาตรฐานเทคนิค, โดเมน, HTTPS, Sitemap, Robots.txt และ Core Web Vitals]]`
- `[[04_Webometrics_Guidelines/03_Content_and_Academic_Checklist|📝 มาตรฐานเนื้อหา, ข่าววิจัย, หน้าอาจารย์/นักวิจัย, บริการวิชาการ และ Repository]]`
- `[[04_Webometrics_Guidelines/04_Webometrics_Core_Indicators|📊 เช็กลิสต์ตัวชี้วัด 3 มิติ (Visibility, Openness, Excellence) และ Dashboard]]`
- `[[04_Webometrics_Guidelines/05_Faculty_Unit_Quick_Audit|✅ แบบประเมินตนเองรายหน่วยงาน 21 ข้อ (Quick Audit)]]`

---

## 🏛️ 3. Architecture & Systems (โครงสร้างระบบ)
เอกสารอธิบายสถาปัตยกรรม ฐานข้อมูล และโครงสร้างของโค้ดที่มีความซับซ้อนสูง:
- `[[02_Architecture/design|🎨 SOC-CRRU Design System & Color Architecture (Tailwind v4, shadcn, Motion, GSAP)]]`
- `[[02_Architecture/Editorial_Lanna_Page_Pattern|🏛️ Editorial Lanna Page Pattern & Template Guide (PageMasthead, MotionReveal)]]`
- `[[02_Architecture/CR-STD-Structure.txt|📄 โครงสร้างมาตรฐาน CR-STD]]`
- `[[02_Architecture/WINDOWS_DEPLOYMENT|🪟 คู่มือติดตั้งระบบบน Windows Server 2022]]`
*(หมายเหตุ: แตกไฟล์ใหญ่ๆ เป็นไฟล์เล็กๆ จะช่วย AI ได้มาก)*

---

## 🧩 4. AI Prompts & Rules (ชุดคำสั่งและกฎ)
โฟลเดอร์สำหรับก็อปปี้คำสั่ง หรือเปิดให้ AI เข้ามาอ่านเงื่อนไขที่เราบันทึกไว้ใน Obsidian
- เข้าไปดูเทมเพลต: `[[03_Prompts_Rules/AI_Task_Template.md]]`
- สารานุกรมทักษะ AI: `[[03_Prompts_Rules/Available_AI_Skills.md]]`
- กฎหลักของระบบ: `[[.agent/rules/GEMINI.md|GEMINI.md (Antigravity Rules)]]`

---

## 🗄️ 5. Archive (กรุสมบัติ / เอกสารที่ประมวลผลเสร็จแล้ว)
เพื่อไม่ให้ AI หลอนข้อมูลซ้ำซ้อน ไฟล์ `PLAN` หรือบัคที่แก้เสร็จแล้ว ให้โยนเข้ามาหมกไว้ที่นี่ทั้งหมด
- `[[99_Archive/Academic_Services_CRUD.md]]` (ระบบบริหารจัดการบริการวิชาการ - ✅ เสร็จสมบูรณ์เมื่อ May 11, 2026)
- `[[99_Archive/Webometrics_Audit_SOC_CRRU.md]]` (งานตรวจสอบและติดตั้งมาตรฐาน Webometrics - ✅ เสร็จสมบูรณ์เมื่อ August 18, 2026)
- `[[99_Archive/skills-creation.md]]` (การสร้างชุด Skills พื้นฐาน SOC-CRRU - ✅ เสร็จสมบูรณ์เมื่อ July 07, 2026)
- `[[99_Archive/admin-rbac-workflow-plan.md]]` (ระบบกำหนดสิทธิ์ RBAC & Approval Workflow - ✅ เสร็จสมบูรณ์เมื่อ October 12, 2026)
- `[[99_Archive/eservice-calendar-plan.md]]` (ระบบปฏิทินกิจกรรมคณะสังคมศาสตร์ Google Calendar iCal - ✅ เสร็จสมบูรณ์)
- `[[99_Archive/plan-openalex-integration.md]]` (เชื่อมต่อ OpenAlex Publications Sync - ✅ เสร็จสมบูรณ์)
- `[[99_Archive/audit-database-admin-gap-analysis.md]]` (Audit & อุดช่องว่าง Site Settings, Banners, Chiang Rai Admin, RBAC/Audit Logs - ✅ เสร็จสมบูรณ์)
- `[[99_Archive/plan-program-tracks-first-class-entity.md]]` (ระบบ Program Tracks แขนงวิชาแยกอิสระ - ✅ เสร็จสมบูรณ์)
- `[[99_Archive/plan-staff-profile-data-minimization.md]]` (จำกัดการแสดงผลงานวิจัย/บริการวิชาการล่าสุด 3 เรื่อง & Resume PDF - ✅ เสร็จสมบูรณ์)

---
> **💡 Tip for AI:** เมื่อหลงทาง ให้ AI กลับมาตั้งหลักอ่านไฟล์นี้เพื่อทำความเข้าใจเป้าหมายของโปรเจกต์

