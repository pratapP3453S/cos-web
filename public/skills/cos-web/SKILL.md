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
3. **If `cos_web_chats` is not available:**
   - Tell the user to upgrade (`cos update` to `v0.1.14+`) and restart their MCP session.
