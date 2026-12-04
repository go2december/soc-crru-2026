---
name: soc-crru-docs-governance
description: Procedures for synchronizing project documentation, updating MOC dashboards, and archiving resolved task plans.
---

# SOC-CRRU Project Documentation Governance

This guide controls how the documentation and knowledge base in Obsidian PKM (`docs/` folder) are synchronized when features are implemented or bugs are solved.

---

## 📂 1. Knowledge Base Layout

Our documentation space is structured to prevent AI token overload while maintaining a single source of truth:
* **`docs/00_Dashboard.md`**: The main Map of Content (MOC). This is the starting index.
* **`docs/Project_Tracker.base`**: Dynamic Obsidian Base view tracking `01_Active_Tasks/`, ready-to-archive plans, and `02_Architecture/`.
* **`docs/raw/`**: Immutable raw sources (PDFs, specs, regulations, web clips) for AI ingestion. Never edit raw sources directly.
* **`docs/log.md`**: Append-only chronological log of wiki ingests, architecture consolidations, and lint passes.
* **`docs/01_Active_Tasks/`**: Temporary project plans and active feature goals.
  * e.g., `Current_Status.md` -> high-level status of all tasks.
* **`docs/02_Architecture/`**: Database schemas, structure charts, and synthesized architectural decisions (compiled from tasks & raw sources).
* **`docs/99_Archive/`**: Storage for completed project plans and solved bug logs.

---

## 🔄 2. Post-Change Synchronization Workflow

Whenever a feature implementation or bug resolution is finished, you **MUST** synchronize documentation:

1. **Update Current Status**: 
   * Open [Current_Status.md](file:///e:/web2026/soc-crru-web/docs/01_Active_Tasks/Current_Status.md).
   * Mark completed tasks as `[x]`. Move them to the "งานที่เพิ่งเสร็จ" (Recently completed) table.
   * Update the `updated` date metadata at the top of the file.

2. **Archive Completed Task Plans**:
   * Ensure frontmatter has `status: completed` and `updated: YYYY-MM-DD` (keeps `Project_Tracker.base` accurate).
   * Move completed `.md` plan files from `docs/01_Active_Tasks/` to `docs/99_Archive/`.
   * Update references to this archived file in [00_Dashboard.md](file:///e:/web2026/soc-crru-web/docs/00_Dashboard.md).
   * Keeping only active plans in `01_Active_Tasks/` prevents AI confusion.

---

## 🧠 3. LLM Wiki Operations (Ingest, Consolidate, Lint, Log)

To prevent knowledge rot across `02_Architecture/` and `99_Archive/`, follow the LLM Wiki loop while keeping every note atomic (<= 150-200 lines per `obsidian-pkm`):

1. **Ingest (`docs/raw/` → Wiki)**:
   * When new raw documents (regulations, Webometrics guidelines, specs) are placed in `docs/raw/`, extract actionable rules and synthesize them into `docs/02_Architecture/` or `docs/04_Webometrics_Guidelines/`.
   * Link back to the raw file (`[[raw/<filename>]]`); never modify files inside `docs/raw/`.

2. **Consolidate (`99_Archive/` / Code → `02_Architecture/`)**:
   * After a major feature or refactor finishes, distill lasting architectural decisions ("why", schema changes, RBAC/API contracts) into the relevant atomic note in `docs/02_Architecture/` so future sessions do not need to dig through `99_Archive/`.

3. **Lint (Contradiction & Staleness Check)**:
   * Verify `docs/02_Architecture/` and `docs/01_Active_Tasks/Current_Status.md` against recent code changes (e.g., `git diff --stat` or `graphify-out/`).
   * Flag or update stale claims, broken `[[wikilinks]]`, and orphaned notes; update `00_Dashboard.md` if new architecture notes were created.

4. **Append to `docs/log.md`**:
   * Record every `ingest`, `consolidate`, `lint`, or major `sync` as a new entry under the header in [log.md](file:///e:/web2026/soc-crru-web/docs/log.md) using:
     `## [YYYY-MM-DD] <ingest|consolidate|lint|sync> | <short title>`

---

## 🔗 4. Standard Link Patterns (Obsidian PKM)

* Use double square brackets for linking files (e.g. `[[01_Active_Tasks/Current_Status.md]]`).
* If communicating file locations to the user, format them as clickable Markdown file links (e.g. `[Current_Status.md](file:///absolute/path/to/file)`).
