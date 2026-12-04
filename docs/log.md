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
