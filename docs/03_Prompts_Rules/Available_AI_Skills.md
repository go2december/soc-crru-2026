---
title: "สารานุกรม AI Skills"
type: "guide"
status: "active"
updated: 2026-11-26
tags: [skills, ai, index]
---

# 🤖 สารบัญ AI Skills สำหรับโปรเจกต์ SOC-CRRU

รายการ Skill ที่ติดตั้งใน `.agent/skills/` (เรียกใช้ผ่าน `@[ชื่อสกิล]` หรือปล่อยให้ระบบเลือกอัตโนมัติตาม [GEMINI.md](file:///e:/web2026/soc-crru-web/.agent/rules/GEMINI.md))

---

## 🏛️ สายเฉพาะทางของโปรเจกต์ (SOC-CRRU Domain)
- **`soc-crru-public-frontend`** — มาตรฐานหน้าเว็บสาธารณะ Next.js App Router (Editorial Lanna Modernist)
- **`soc-crru-admin-dashboard`** — โครงสร้าง, Form Validation และ UX สำหรับ Admin Dashboard
- **`soc-crru-backend-nest-drizzle`** — NestJS Monorepo, `DatabaseService`, Drizzle ORM และ Controllers
- **`soc-crru-media-upload-cleanup`** — การอัปโหลดสื่อ/เอกสารและล้างไฟล์ตกค้าง
- **`soc-crru-seo-metadata`** — Next.js Metadata API, Sitemap, Open Graph และ Webometrics SEO
- **`soc-crru-docs-governance`** — การซิงค์เอกสารใน `docs/`, `Current_Status.md` และ `99_Archive/`
- **`soc-crru-windows-ops`** — Windows Server Production (PM2, NSSM, Backup, IIS/Caddy)

## 🎨 สายออกแบบและหน้าบ้าน (Frontend, UI & Motion)
- **`hallmark`** / **`oil-ui`** — Anti-AI-Slop Design และ Visual Subtraction
- **`frontend-design`** / **`ui-ux-pro-max`** / **`tailwind-patterns`** — Design System, Tailwind v4, Layout
- **`emil-design-eng`** / **`apple-design`** / **`improve-animations`** — Motion Polish, Spring Physics, UI Craft
- **`thai-web-accessibility-wcag`** / **`web-design-guidelines`** — เกณฑ์ WCAG 2.1/2.2 AA และ UX Audit
- **`nextjs-react-expert`** — Performance & Server/Client Components สำหรับ Next.js 16

## ⚡ สายระบบหลังบ้าน, ฐานข้อมูล และความปลอดภัย
- **`drizzle-expert`** / **`database-design`** / **`postgres-fulltext-search`** — PostgreSQL, Drizzle, `pg_trgm` / `tsvector`
- **`api-patterns`** / **`nodejs-best-practices`** / **`architecture`** — NestJS API & Architecture Decisions
- **`vulnerability-scanner`** / **`red-team-tactics`** / **`lint-and-validate`** — Security Audit และ Code Quality

## 🧠 สายจัดการความรู้, วางแผน และทำงานอัตโนมัติ
- **`obsidian-pkm`** / **`obsidian-bases`** / **`defuddle`** — จัดการ Vault `docs/`, Atomic Notes, `.base`, `.canvas`
- **`ponytail`** / **`ponytail-review`** / **`ponytail-audit`** — Minimalist Engineering & Code Review
- **`brainstorming`** / **`plan-writing`** / **`systematic-debugging`** / **`verification-before-completion`** — วางแผน, ดีบัก, ตรวจสอบก่อนส่งงาน

---
> 💡 **เทคนิค:** พิมพ์ระบุสกิลตรงๆ เช่น `"ช่วยแก้หน้าแรกโดยอ้างอิง @[soc-crru-public-frontend] และ @[hallmark]"` หรือดูรายการเต็มทั้งหมดใน `.agent/skills/`
