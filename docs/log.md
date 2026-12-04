---
title: "SOC-CRRU Wiki & Decision Log"
type: "guide"
status: "active"
updated: 2026-12-04
tags: [llm-wiki, log, decisions]
---

# 📜 Wiki & Decision Log (`docs/log.md`)

บันทึกเหตุการณ์แบบ **Append-only** (เพิ่มต่อท้าย/บนสุดตามลำดับเวลา ห้ามลบประวัติเก่า) สำหรับติดตามการสังเคราะห์ความรู้ (Ingest), การสรุปสถาปัตยกรรม (Consolidate), และการตรวจแก้ความขัดแย้ง (Lint)

> [!tip]
> รูปแบบรายการ: `## [YYYY-MM-DD] <ingest | consolidate | lint | sync> | <หัวข้อสั้นๆ>`

---

## [2026-12-04] init | เปิดใช้งานระบบ LLM Wiki บน Obsidian PKM (`docs/`)
- **สรุป:** เพิ่มชั้น `docs/raw/` (ต้นฉบับดิบ), `docs/log.md` (บันทึกแบบ append-only), อัปเกรด `soc-crru-docs-governance` ให้รองรับ Ingest / Consolidate / Lint และเพิ่มกฎ `.agents/rules/llm-wiki.md` สำหรับอัปเดตอัตโนมัติก่อน Commit/Push และช่วง `/compact`
- **ไฟล์ที่เกี่ยวข้อง:** [[00_Dashboard]], [[raw/README]]

## [2026-12-04] sync | ควบคุมการเปิดเผยงบประมาณ (Research & Academic Services) และแก้บันทึก Admin
- **การตัดสินใจ:** เพิ่มฟิลด์ `isBudgetPublic` (`is_budget_public`, `boolean DEFAULT false NOT NULL`) ใน `research_projects` และ `academic_services` (`0008_budget_visibility.sql`) โดยปิดเป็นค่าเริ่มต้นเพื่อคุ้มครองข้อมูลสัญญา/ทุนเอกชน และให้ Public API (`research`, `academic-services`, `staff`) ตัดค่า `budget` เป็น `null` เมื่อ `isBudgetPublic === false` ส่วนฝั่ง Admin (`admin/:id`) ยังคงเห็นและแก้ไขยอดเต็มได้
- **การแก้ไขเพิ่มเติม:** เพิ่ม `credentials: 'include'` และแปลง `budget`/`slug` ที่เป็นค่าว่าง (`""`) เป็น `undefined` ในฟอร์ม Admin เพื่อแก้ปัญหาบันทึก `/admin/research/edit/[id]` และ `/admin/academic-services` ไม่ผ่าน Validation/Auth
- **ไฟล์ที่เกี่ยวข้อง:** [[01_Active_Tasks/Current_Status]]
