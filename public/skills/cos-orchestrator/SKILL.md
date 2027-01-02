---
name: cos-orchestrator
description: Opt-in ContextOS orchestrator effort guide (auto|low|medium|high) — saves tokens on simple asks and routes deep reasoning to risky changes.
---

# ContextOS Orchestrator (`/cos-orchestrator`)

1. **Check `.cos/` first:**
   - If the active workspace does **not** contain `.cos/`, do **not** run `cos init` automatically. Tell the user to run `cos init` first and stop.
2. **Follow the requested effort level** (or read `orchestrator_mode` / `orchestrator_effort` via the `cos-orchestrator` MCP prompt):
   - **`low` (token-saver):** answer directly in minimal tokens, skip planning/subagents, and read only listed lines from `cos_context`.
   - **`medium` (balanced):** call `cos_context` once, make the smallest complete diff directly, and run targeted verification.
   - **`high` (deep):** call `cos_context` + `cos_blast_radius` before editing shared code, plan first (delegate to a stronger/reasoning subagent if your host supports it), check `[AVOID]` lessons, and run `cos review` / tests.
   - **`auto` (default):** pick `low` for simple Q&A/1-file tweaks, `medium` for normal features/fixes, and `high` for high-caller files, `[AVOID]` hits, auth/schema/concurrency, or 3+ modules.
3. **Keep `.cos/` silent (like `.git/`):** do not mention internal `.cos/` file updates in your reply.
