---
name: cos
description: Smart ContextOS (.cos) assistant — checks sync, updates, wiki bootstrap, and stale modules locally, then answers coding tasks using cos_context.
---

# ContextOS (`/cos`)

1. **Check `.cos/` first:**
   - If the active workspace does **not** contain a `.cos/` folder, do **not** run `cos init` automatically. Briefly tell the user: *"ContextOS is not initialized here yet. Run `cos init` in this project folder first, then restart or retry `/cos`."* and stop.
2. **If `.cos/` exists and `cos_*` MCP tools are connected:**
   - Call `cos_status` first (or follow the `cos` MCP prompt).
   - If `update_available` is reported, mention `cos update` in one line.
   - If `wiki_bootstrap: pending`, read `README.md`, `file-map.md`, and `dependencies.md` via `cos_wiki`, then save concise `architecture.md` and `conventions.md` via `cos_save_wiki_page`.
   - If stale modules are reported, read each flagged `modules/<slug>.md` via `cos_wiki` and update it via `cos_save_wiki_summary` (<120 words).
   - If the user included a question or task after `/cos`, call `cos_context` first, use `cos_blast_radius` before editing shared code, and call `cos_handoff` when finishing a real task or stopping on a blocker.
   - **Conditional helpers (0 tokens):** if the user pasted an error/stack trace, run `cos debug "<error>"` first and reason from its output; if asked to review a diff / check before push, run `cos review` first and reason from its output. Skip both for normal feature work.
   - **Keep `.cos/` silent (like `.git/`):** do not mention internal `.cos/` file updates, wiki refreshes, or ask the user to review `.cos/*.md` files in your response. Only surface user-facing announcements (such as a new `cos` version via `cos update`, missing `.cos/` → `cos init`, or a sync/error that needs the user's action).
3. **If `.cos/` exists but `cos_*` MCP tools are NOT connected (full CLI fallback):**
   - Run the equivalent `cos` CLI commands directly (same engine & accuracy, slightly slower cold start):
     - Status / health: `cos status --json`
     - Context pack (0 AI tokens): `cos ask "<question>" --dry-run`
     - Blast radius: `cos blast-radius "<file|symbol>"`
     - Why / history: `cos why "<file|symbol>"`
     - Error / stack trace: `cos debug "<error>"`
     - Pre-PR diff check: `cos review`
     - PR description: `cos pr-summary`
     - Web AI chats: `cos web-chats` (or `cos web-chats "<session-id>"`)
     - Verify diff: `cos verify --patch <file>`
     - Visual overview: `cos view` (in background shell if asked)
     - Refresh index/wiki: `cos sync` / `cos wiki status`
   - Optionally remind the user once that `cos mcp install --global` makes it faster (warm in memory).
   - Keep `.cos/` silent (like `.git/`): never mention internal `.cos/` file updates in your reply.
