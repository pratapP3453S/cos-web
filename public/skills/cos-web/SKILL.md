---
name: cos-web
description: List and resume a saved ContextOS browser-extension web AI chat (ChatGPT, Claude, Gemini, etc.) via cos_web_chats without polluting fresh sessions.
---

# ContextOS Web Chats (`/cos-web`)

1. **Check `.cos/` first:**
   - If the active workspace does **not** contain a `.cos/` folder, do **not** run `cos init` automatically. Tell the user: *"ContextOS is not initialized here yet. Run `cos init` in this project folder first."* and stop.
2. **If `.cos/` exists and `cos_web_chats` is available:**
   - Call `cos_web_chats` with no arguments to list saved browser-extension chats from `.cos/index.db`.
   - Show the numbered list (`source`, `topic`, `timestamp`, `file count`) and ask the user which chat they want to resume.
   - Once the user picks one, call `cos_web_chats` with that `session_id` and continue seamlessly from its active files, symbols, and topic.
3. **If `cos_web_chats` is not available (CLI fallback):**
   - Run `cos web-chats` to list saved browser-extension chats, ask the user which one to resume, then run `cos web-chats "<session-id>"` to load its topic, active files, and symbols. If `cos web-chats` is missing, tell the user to run `cos update` (`v0.1.17+`).
