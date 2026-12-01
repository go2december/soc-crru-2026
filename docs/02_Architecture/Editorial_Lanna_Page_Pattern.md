---
title: "Editorial Lanna Page Pattern & Template Guide"
type: "architecture"
tags: ["design-system", "frontend", "motion", "template", "editorial-lanna"]
aliases: ["Page Template Guide", "Editorial Lanna Pattern"]
---

# 🏛️ Editorial Lanna Page Pattern & Template Guide

> [!IMPORTANT] มาตรฐานการสร้างหน้าใหม่ (Sharp & Professional Monograph)
> เอกสารนี้ต่อยอดจาก [[02_Architecture/design|SOC-CRRU Design System]] เพื่อกำหนดโครงสร้างหน้าเว็บจริง คอมโพเนนต์กลาง (`PageMasthead`, `MotionReveal`) และกฎป้องกันงานดีไซน์แบบ AI Template

---

## 1. Visual Rules (Sharp & Professional)

- **Canvas & Surface:** พื้นหลังหน้าหลัก `bg-[#F8FAFC]`, การ์ดใช้ `bg-white border border-slate-200 rounded-sm` (ไม่ใช้ `rounded-2xl` หรือเงาฟุ้งหนัก)
- **Masthead & Accent:** หัวหน้าใช้ `#0B132B` + `border-b-4 border-[#C2410C]` และกล่อง Callout/Dark Card ใช้ `border-t-4 border-[#C2410C]`
- **Anti-AI-Slop (ห้ามใช้):**
  - ❌ `<Sparkles />`, พื้นหลัง dot-grid, แสงฟุ้ง `blur-3xl`
  - ❌ ตัวอักษรไล่สีใน H1 (`bg-clip-text text-transparent`) หรือพื้นหลัง Gradient สีม่วง

---

## 2. Shared Components ที่ต้องใช้ซ้ำ

| Component | Path | หน้าที่ |
| :--- | :--- | :--- |
| **`PageMasthead`** | `frontend/components/PageMasthead.tsx` | ส่วนหัว `#0B132B` 8:4 Grid พร้อม `Breadcrumb` และ `MotionHero` |
| **`MotionReveal`** | `frontend/components/MotionReveal.tsx` | `MotionHero`, `MotionSection`, `MotionItem` (`motion/react` + `useReducedMotion`) |
| **`Breadcrumb`** | `frontend/components/Breadcrumb.tsx` | เส้นทางนำทาง + JSON-LD `BreadcrumbList` อัตโนมัติ |

> [!TIP] Server Component First
> หน้า `page.tsx` ควรเป็น Server Component เพื่อให้ส่งออก `export const metadata` ได้ ส่วนแอนิเมชันให้ห่อด้วย `MotionSection` / `MotionItem` หรือแยก Interactive Filter เป็น Client Component ที่มี `AnimatePresence`

---

## 3. Boilerplate หน้าใหม่ (Copy-Paste Ready)

```tsx
import type { Metadata } from 'next';
import { FileText } from 'lucide-react';
import PageMasthead from '@/components/PageMasthead';
import { MotionSection, MotionItem } from '@/components/MotionReveal';

export const metadata: Metadata = {
  title: 'ชื่อหน้า | คณะสังคมศาสตร์ มร.ชร.',
  description: 'คำอธิบายหน้าเว็บสำหรับ SEO',
  alternates: { canonical: '/your-route' },
};

export default function NewPage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-20">
      <PageMasthead
        breadcrumbItems={[{ label: 'ชื่อหน้า' }]}
        eyebrow="Section · Category"
        eyebrowIcon={<FileText className="size-3.5" aria-hidden="true" />}
        title="หัวข้อหลักของหน้า"
        description="คำอธิบายสั้นกระชับ 1-2 บรรทัด"
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <MotionSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <MotionItem index={0} className="bg-white border border-slate-200 rounded-sm p-6">
              เนื้อหาการ์ด
            </MotionItem>
          </div>
        </MotionSection>
      </section>
    </main>
  );
}
```

---

## 4. Pre-Release Checklist

- [ ] เพิ่ม Route ใน `frontend/app/sitemap.ts` และ `frontend/app/sitemap/page.tsx`
- [ ] หากมี `<iframe>` หรือ Image Host ใหม่ ต้องอัปเดต `Content-Security-Policy` / `remotePatterns` ใน `frontend/next.config.ts`
- [ ] รัน `Set-Location frontend; npx tsc --noEmit` ผ่านโดยไม่มี Error

---
*ดูภาพรวมโปรเจกต์ได้ที่ [[00_Dashboard|SOC-CRRU Project Dashboard]]*
