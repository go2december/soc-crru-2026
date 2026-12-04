---
title: "Raw Sources (Immutable Inputs)"
type: "guide"
status: "active"
updated: 2026-12-04
tags: [llm-wiki, raw-sources]
---

# 📥 Raw Sources (`docs/raw/`)

โฟลเดอร์นี้ใช้เก็บ **เอกสารต้นฉบับดิบ (Immutable Sources)** สำหรับให้ AI อ่านและสังเคราะห์ (Ingest) เข้าสู่หน้าความรู้ใน `docs/02_Architecture/` หรือ `docs/04_Webometrics_Guidelines/`

> [!important]
> **กฎของ `docs/raw/`:** ไฟล์ในโฟลเดอร์นี้เป็นข้อมูลอ้างอิงต้นฉบับ ห้าม AI แก้ไขเนื้อหาต้นฉบับโดยตรง ให้สรุปและเชื่อมโยงความรู้ไปยังหน้า Wiki อื่นแทน พร้อมบันทึกประวัติลง [[../log|log.md]]

## ตัวอย่างสิ่งที่วางในโฟลเดอร์นี้ได้
- ประกาศ / ระเบียบคณะและมหาวิทยาลัย (PDF, Markdown, ข้อความ)
- เอกสารเกณฑ์ Webometrics / PDPA / มาตรฐานภายนอก
- สเปกหรือ Requirement ดิบจากผู้ใช้งาน / ผู้บริหาร
- บทความหรือเอกสารอ้างอิงที่ดึงด้วย `defuddle`
