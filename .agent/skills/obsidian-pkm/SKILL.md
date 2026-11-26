---
name: obsidian-pkm
description: กฎการจัดการความรู้ (PKM) สำหรับ Obsidian. ควบคุมการทำ MOC, Atomic notes, [[wiki-links]], และการคุมขนาด Token เพื่อลดภาระ AI ให้มีประสิทธิภาพสูงสุด
---

# obsidian-pkm

Skill นี้ออกแบบมาเพื่อให้ AI และผู้ใช้งานทำงานร่วมกันในรูปแบบฉบับของ **Obsidian Personal Knowledge Management (PKM)** โดยมีเป้าหมายสูงสุดคือ **"ลดการสิ้นเปลือง Token และรักษาความสะอาดของ Context Window"**

## 📂 1. โครงสร้างโฟลเดอร์หลัก (The Vault Architecture)

โฟลเดอร์ `docs/` ในโปรเจกต์นี้ทำงานเป็น Obsidian Vault AI จะต้องเคารพและรักษาโครงสร้างเหล่านี้เสมอ:
- `docs/00_Dashboard.md` (MOC): ศูนย์กลางและสารบัญหลัก (อ่านที่นี่ถ้าหลงทิศทาง)
- `docs/01_Active_Tasks/`: พื้นที่สำหรับ "งานที่กำลังทำอยู่ตอนนี้" เท่านั้น
- `docs/02_Architecture/`: ข้อมูลโครงสร้างระบบ เช่น Database Schema หรือหน้าจอ UI (ควรแตกย่อยเป็นส่วนๆ)
- `docs/03_Prompts_Rules/`: เป็นแหล่งรวม Template การสั่งงาน AI หรือสารานุกรม
- `docs/99_Archive/`: ถังสำหรับเก็บงานที่ "เสร็จแล้ว" หรือ "รอรื้อฟื้น" ห้าม AI ยุ่งกับโฟลเดอร์นี้เพื่อประหยัด Token (เว้นแต่ถูกสั่งให้ค้นหา)

## 🧠 2. กฎการประหยัด Token และ Atomic Notes (CRITICAL)

- **การซอยไฟล์ (Atomicity):** ห้าม AI สร้างหรือตอบสนองเป็นไฟล์ Markdown (MD) เดี่ยวๆ ที่มีความยาวเกิน 150-200 บรรทัด. หากระบบยาวเกินไป จะต้องทำการซอยไฟล์ (Split Files) แบ่งออกเป็นกระบวนการย่อยๆ
- **การใช้ Wiki-links:** เมื่อมีการพูดถึงส่วนอื่น ให้ใช้โครงสร้างแบบ Obsidian คือ `[[ชื่อไฟล์หรือหัวข้อ]]` เพื่อให้ผู้ใช้สามารถกดคลิกไปยังไฟล์นั้นได้โดยตรง และเป็นการบอก AI ถึงความเชื่อมโยง

## 🔄 3. กฎเมื่อปฏิบัติงานเสร็จสิ้น (The Archive Rule)

> [!important] 
> เมื่อฟีเจอร์ใดฟีเจอร์หนึ่ง หรือแผนงานใน `docs/01_Active_Tasks/` มีสถานะเป็น **완료 (Completed)** AI มีหน้าที่ **บังคับ** แจ้งเบาะแสอัปเดตไฟล์ให้ผู้ใช้ทราบ ดังนี้:
> *"งานนี้เสร็จสิ้นแล้ว เพื่อป้องกันการเปลือง Token ในอนาคต ให้ย้ายไฟล์นี้ไปที่ `99_Archive/` ได้เลยครับ"* 

## ✍️ 4. ฟอร์แมตการสร้าง Note ใหม่ของ Obsidian

ทุกครั้งที่มีคำสั่งให้ AI สร้างไฟล์ Markdown เอกสารใหม่ใน `docs/` ไฟล์เหล่านั้นบังคับต้องมีคุณสมบัติ:
1. **Frontmatter (มาตรฐานสำหรับ `.base`):** หัวไฟล์มี YAML (`---`) ใช้คีย์มาตรฐานเดียวกัน:
   - `title`: ชื่อเอกสาร
   - `type`: `plan` | `audit` | `moc` | `architecture` | `guide`
   - `status`: `planned` | `active` | `completed`
   - `updated`: `YYYY-MM-DD`
   - `tags`: `[tag1, tag2]`
2. **Callouts:** ใช้ GitHub Callouts (`> [!info]`, `> [!warning]`, `> [!faq]-`) ในการเน้นย้ำข้อความ
3. **Checklist:** หากมีสิ่งที่ต้องทำ ใช้รูปแบบ `- [ ]` เสมอ

## 🛠️ 5. โครงสร้าง Obsidian-Flavored Markdown ขั้นสูง
AI จะต้องใช้ Syntax เฉพาะของ Obsidian เมื่อทำงานกับไฟล์ `.md`:
- **Wikilinks:** ใช้ `[[Note Name]]`, ระบุ Alias ด้วย `[[Note Name|Display Text]]`, อ้างอิง Heading `[[Note#Heading]]`, หรือ Block `[[Note#^block-id]]`
- **Block Identifiers:** สร้าง Block ID ด้วยการเติม `^block-id` ไว้ท้ายย่อหน้า
- **Embeds:** ใช้ `![[Note Name]]` หรือ `![[image.png|300]]` สำหรับฝังไฟล์หรือรูปภาพ
- **Comments:** ใช้ `%% ข้อความ %%` สำหรับข้อความที่ซ่อนไว้ไม่ให้แสดงผลใน Reading View

## 🗺️ 6. การสร้างและจัดการ JSON Canvas (`.canvas`)
หากต้องสร้างแผนภาพ, Mindmap, หรือ Architecture Flow AI สามารถสร้างไฟล์ `.canvas` ได้ตามมาตรฐาน JSON Canvas:
- **โครงสร้างไฟล์:** `{"nodes": [], "edges": []}`
- **ID ของ Node/Edge:** ต้องเป็น Hex String 16 ตัวอักษรที่ไม่ซ้ำกัน (เช่น `"6f0ad84f44ce9c17"`)
- **ประเภท Node (Type):** `text` (ใช้ `\n` สำหรับขึ้นบรรทัดใหม่ ห้ามใช้ `\\n`), `file`, `link`, `group`
- **ตำแหน่ง (x, y) และขนาด:** จัดระยะห่างแต่ละ Node ประมาณ 50-100px ป้องกันการซ้อนทับ
- **Edges:** เชื่อมต่อโดยระบุ `fromNode` และ `toNode` ไปยัง ID ที่มีอยู่จริง

## 💻 7. การใช้งาน Obsidian CLI
หากผู้ใช้ติดตั้ง Obsidian CLI AI สามารถใช้คำสั่งผ่าน Terminal เพื่อสั่งการ Vault ได้โดยตรง:
- `obsidian read file="Name"` หรือ `path="docs/..."` เพื่ออ่านไฟล์
- `obsidian create name="New Note" content="..." silent` เพื่อสร้างไฟล์ใหม่
- `obsidian search query="..."` เพื่อค้นหาข้อมูลใน Vault
- **Plugin Development:** `obsidian plugin:reload id="..."`, `obsidian dev:errors` สำหรับทดสอบปลั๊กอิน

## 🧩 8. การทำงานร่วมกันของ Skills (Low-Token Boundary)
- **`obsidian-pkm` (ไฟล์นี้):** โครงสร้าง `docs/`, Atomic Notes (<= 150-200 บรรทัด), Frontmatter มาตรฐาน, Wikilinks, JSON Canvas
- **`obsidian-bases`:** อ่านเฉพาะเมื่อสร้าง/แก้ไขไฟล์ `.base` (เช่น [Project_Tracker.base](file:///e:/web2026/soc-crru-web/docs/Project_Tracker.base))
- **`defuddle`:** ใช้ดึงเนื้อหาเว็บเป็น Markdown แบบคลีนก่อนสรุปเก็บเข้า `docs/`
- **`soc-crru-docs-governance`:** ขั้นตอนอัปเดต `Current_Status.md` และย้ายงานที่เสร็จไป `99_Archive/`
