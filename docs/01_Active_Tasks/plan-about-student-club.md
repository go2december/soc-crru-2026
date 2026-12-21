---
title: Plan - สโมสรนักศึกษาคณะสังคมศาสตร์ (/about/student-club)
tags: [plan, about, student-club, qa, site-settings]
updated: 2026-12-21
related:
  - "[[00_Dashboard]]"
  - "[[Organization_Structure]]"
---

# Plan: สโมสรนักศึกษาคณะสังคมศาสตร์ (`/about/student-club`)

## เป้าหมาย
สร้างหน้าเว็บสโมสรนักศึกษาคณะสังคมศาสตร์ที่ `/about/student-club` เพื่อรองรับการตอบตัวบ่งชี้ **ระบบประกันคุณภาพการศึกษา (IQA / EdPEx / AUN-QA)** โดยใช้ข้อมูลจาก `site_settings` ร่วมกับโมดูล `/news` (กิจกรรม) และ `/about/awards` (รางวัลนักศึกษา) ที่มีอยู่แล้ว

## ขอบเขตงาน
1. **Backend (`site_settings` & `upload`)**
   - เพิ่มคอลัมน์ `student_club_data` (`jsonb`) ใน `site_settings` (`backend/libs/database/src/schema.ts`) + รัน SQL migration
   - อัปเดต `UpdateSiteSettingsDto` รองรับ `studentClubData`
   - รองรับการอัปโหลดรูปแกนนำและไฟล์ PDF คำสั่ง/แผนงาน ผ่าน `UploadController` (`site_settings` permission)
2. **Admin CMS (`/admin/site-settings`)**
   - เพิ่มแท็บ **"สโมสรนักศึกษา"** ใน `/admin/site-settings`
   - จัดการข้อมูลทั่วไป (ปีการศึกษา, ชื่อ, คำขวัญ, วิสัยทัศน์/พันธกิจ), เอกสาร QA (คำสั่งแต่งตั้ง, แผนปฏิบัติการ), ช่องทางติดต่อ
   - จัดการ **รายชื่อแกนนำหลัก**: เพิ่ม/ลบ/เรียงลำดับ, อัปโหลด **รูปภาพแกนนำ**, ระบุ **ชื่อ-นามสกุล, สาขาวิชา, ตำแหน่ง, และหน้าที่ความรับผิดชอบ** ของแต่ละคน
3. **Public Page (`/about/student-club`) & Navigation**
   - หน้า `/about/student-club` ตามธีม Editorial Lanna Modernist (`rounded-sm`, Prompt, Motion)
   - ดึงกิจกรรมจาก `/api/news?category=EVENT` และรางวัลนักศึกษาจาก `/api/awards?category=STUDENT` อัตโนมัติ
   - เพิ่มลิงก์ใน `Navbar.tsx` (ใต้เมนูเกี่ยวกับคณะ) และเชื่อมโยงจาก `/about/structure` และ `/eservice/student`
4. **Verification & E2E (`soc-crru-persona-uat`)**
   - เพิ่มเทสต์ใน `prospective-student-journey.spec.ts` และ `admin-upload-and-system.spec.ts`
   - ตรวจสอบ TypeScript / Build และรัน Playwright E2E
