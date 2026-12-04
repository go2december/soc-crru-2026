## LLM Wiki Synchronization (Always-On)

This project maintains an Obsidian-based LLM Wiki in `docs/` (`00_Dashboard.md`, `raw/`, `log.md`, `01_Active_Tasks/`, `02_Architecture/`, `99_Archive/`). Follow `.agent/skills/soc-crru-docs-governance/SKILL.md` and `.agent/skills/obsidian-pkm/SKILL.md`.

### Automatic Update Triggers

Run a concise **Wiki Sync & Lint** whenever any of these occur:

1. **Before `git commit` / Push to GitHub** (when the user asks to commit or push significant feature, schema, RBAC, or architecture work):
   - Check `git status` / `git diff --stat`. If the change affects architecture, database schema, routes, or an active task in `docs/01_Active_Tasks/`:
     - Update `docs/01_Active_Tasks/Current_Status.md` (and archive completed plans to `docs/99_Archive/`).
     - Consolidate lasting architectural decisions into `docs/02_Architecture/` (keep notes <= 150-200 lines).
     - Append a dated entry (`## [YYYY-MM-DD] sync | ...`) to `docs/log.md`.
   - Include the updated `docs/` files in the same commit so the working tree stays clean. (Skip for trivial typo/formatting-only commits.)

2. **Before `/compact` or Major Session Wrap-up** (when the user asks to prepare for `/compact`, mentions compacting, or wraps up a major multi-step task):
   - Flush any unsaved architectural decisions, trade-offs, or progress from the session into `docs/01_Active_Tasks/Current_Status.md`, relevant `docs/02_Architecture/*.md`, and `docs/log.md` *before* context is compacted.

3. **On New Raw Sources (`docs/raw/`)**:
   - Ingest new files from `docs/raw/` into `docs/02_Architecture/` or `docs/04_Webometrics_Guidelines/` without modifying the raw file, update `docs/00_Dashboard.md` if needed, and log `ingest` in `docs/log.md`.

### Guardrails
- Keep `docs/` notes concise and atomic (<= 150-200 lines).
- Do not duplicate AST/code-graph duties handled by `graphify-out/`; focus the wiki on **why** decisions were made, domain/business rules, and active task state.
