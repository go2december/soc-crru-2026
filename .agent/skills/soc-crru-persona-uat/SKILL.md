---
name: soc-crru-persona-uat
description: Standards, persona definitions, sandbox rules, and Playwright E2E expansion patterns for Persona Testing and UAT in SOC-CRRU.
---

# SOC-CRRU Persona Testing & Auto-UAT Playbook

This skill is the **Single Source of Truth** for Persona Testing, E2E, and Sandbox UAT in `soc-crru-web`.
**Zero-Question Default:** Whenever a new model, module, page, or upload endpoint is created or modified, apply this playbook automatically without re-asking about sandbox URLs, test structure, or cleanup rules.

---

## 1. Sandbox & Data Safety Rules (Always Apply)

1. **Sandbox Targets:**
   - Docker Full-Stack Sandbox: `PLAYWRIGHT_BASE_URL=http://localhost:3000`, `PLAYWRIGHT_API_URL=http://localhost:3001` (or `4000`/`4001` when configured).
   - Never run mutation/CRUD tests against production URLs.
2. **Test Data Prefix & Cleanup:**
   - Prefix every created record with `UAT_PREFIX` (`[UAT-TEST]`) from `frontend/e2e/fixtures/personas.ts`.
   - Always delete created records and uploaded files in a `finally` block (`DELETE /api/<module>/:id`, `DELETE /api/upload/<module>`).
3. **Auth & Guardrails (Learned from Project Audits):**
   - All authenticated admin `fetch` calls (`POST`, `PATCH`, `PUT`, `DELETE`) MUST include `credentials: 'include'`.
   - Strip empty optional email/URL strings to `undefined` before submitting to NestJS DTOs (`@IsEmail()`, `@IsUrl()`).
   - Collapse fixed sidebars automatically on mobile (`window.innerWidth < 768`) so forms stay clickable.

---

## 2. Core Personas (`soc-crru-web`)

| Persona | Role / Auth | Primary Goals & Routes |
| :--- | :--- | :--- |
| **1. Prospective Student / Visitor** | Unauthenticated (`GUEST`) | Browse `/`, `/news`, `/programs`, `/academics/*`, `/about/*`, check mobile layout & Thai readability |
| **2. Student / Researcher** | Public / Portal User | Explore `/research/*`, `/eservice/*`, `/chiang-rai-studies/*`, search/filter content |
| **3. Faculty Admin / Editor** | `ADMIN` / `EDITOR` | Dev Login at `/admin/login`, full CRUD across `/admin/(dashboard)/*` & media uploads |
| **4. Chiang Rai Studies Admin** | `ADMIN` | Dev Bypass Login at `/chiang-rai-studies/admin/login`, CRUD across `/chiang-rai-studies/admin/*` |

---

## 3. Organized E2E Suite Map (`frontend/e2e/`)

```text
frontend/e2e/
├── fixtures/
│   └── personas.ts                      # UAT_PREFIX, PERSONAS, expectHealthyPage, expectNoHorizontalOverflow
├── personas/                            # Level 1 — @smoke @persona
│   ├── visitor.spec.ts                  # Public landing, discovery, student/research portals
│   └── admin-guard.spec.ts              # Unauthenticated redirects & login page health
└── flows/                               # Level 2 & 3 — @journey @edge @a11y @security @crud @upload
    ├── prospective-student-journey.spec.ts
    ├── researcher-journey.spec.ts
    ├── edge-and-a11y.spec.ts            # 404 handling, <html lang> + <h1>, deep admin guards
    ├── admin-crud.spec.ts               # Faculty Admin: News CRUD
    ├── admin-modules-batch1.spec.ts     # Faculty Admin: Research, Academic Services, Procurement
    ├── admin-modules-batch2.spec.ts     # Faculty Admin: MOU, Short Courses, Banners
    ├── admin-modules-batch3.spec.ts     # Faculty Admin: Departments, Positions, Programs
    ├── admin-modules-batch4.spec.ts     # Faculty Admin: Staff, Journal, Admissions
    ├── admin-upload-and-system.spec.ts  # News UI image upload + System/Service admin pages
    ├── chiang-rai-admin-crud.spec.ts    # Chiang Rai: About pages + Articles CRUD + sub-module health
    ├── chiang-rai-modules-batch5.spec.ts# Chiang Rai: Activities, Artifacts, Learning Sites CRUD
    └── upload-all-types.spec.ts         # All 9 upload endpoints (PNG, PDF, DOCX, EXE magic-byte block)
```

---

## 4. Auto-Expansion Checklist (When Adding Any New Model / Module)

Whenever you add or modify a model/module, update or add the corresponding spec using these 4 checks:

1. **Public Route Check:** Add the new public route(s) to `prospective-student-journey.spec.ts` or `researcher-journey.spec.ts` using `expectHealthyPage(page, route)`.
2. **Auth Guard Check:** If it has an admin route, add it to `edge-and-a11y.spec.ts` (`protectedRoutes`) to verify unauthenticated visitors redirect to `/login`.
3. **Admin CRUD Check (`@crud`):** Add a `[UAT-TEST]` Create → Verify → `finally` Delete test in a new or matching `e2e/flows/<module>-crud.spec.ts` (Desktop + Mobile).
4. **Upload Check (`@upload`):** If the module introduces a new upload endpoint, add both valid file upload + cleanup and disguised `.exe` rejection (`400`) to `upload-all-types.spec.ts`.

---

## 5. Standard Commands (`frontend/`)

- `npm run test:e2e:smoke` — Level 1: Fast `@smoke` checks
- `npm run test:e2e:journey` — Level 2: Public `@journey` flows
- `npm run test:e2e:edge` — Level 3: `@edge`, `@a11y`, `@security` checks
- `npm run test:e2e:crud` — All Admin `@crud` flows (Faculty + Chiang Rai Studies)
- `npm run test:e2e:upload` — All `@upload` (PNG, PDF, DOCX, Magic Bytes) tests
- `npm run test:e2e` — Full suite (all levels, Desktop + Mobile)
- `npm run test:e2e:ui` — Interactive Playwright UI
