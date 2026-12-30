export const WORKFLOW_GROUP = {
  id: 'workflow',
  label: 'CLI & Workflow',
  pages: [
    {
      slug: 'interactive-shell',
      title: 'Interactive shell',
      summary: '3-zone responsive layout, / & @ popups, /setting modal, ConfirmModal, and Ctrl+O drawer.',
      blocks: [
        {
          t: 'p',
          v: 'Running `cos` inside an initialized repository opens a minimal, responsive terminal interface built with **Charm v2** (`bubbletea/v2`, `lipgloss/v2`, `bubbles/v2`, `glamour/v2`, `huh/v2`). You never have to type `cos ask`, `--dry-run`, or `--retry` inside the shell — everything runs cleanly behind natural input and `/` commands.',
        },
        {
          t: 'image',
          src: '/screenshots/cos-shell.png',
          alt: 'Interactive cos shell',
          caption: 'The 3-zone Charm v2 shell with live status bar, context token pill, and pinned composer.',
        },
        { t: 'h2', v: 'Full-screen macOS-style layout' },
        {
          t: 'list',
          v: [
            '**Clean full-screen start (`AltScreen`):** Opens inside its own terminal view so previous shell output never clutters `cos`, with a true-color C-cube pixel logo, Quick Start chips, and an automatic `/update to install vX.Y.Z` banner when a newer release exists.',
            '**Minimal top bar:** Clean `◆ cos` header bar (zero gimmicky window buttons) showing active chat title, repo/branch, indexed file count, update indicator, and honest mode badge (`Local · MCP ready` or `AI: <model>`).',
            '**Scrollable chat + elevated user cards:** Each user message sits inside a dark card with a thick emerald left bar (`▌`) so turns stay unmistakably clear. Raw packed prompts stay **hidden** behind `Ctrl+O`. Press **`PgUp`/`PgDn`** to scroll history anytime.',
            '**Right Context sidebar (`≥ 112` cols):** Live token bar, `% used` / `% saved`, repository summary, and shortcut legend.',
            '**Rounded composer & highlighted `/` popup:** Typing `/` opens a two-column floating menu with an emerald selection bar; typing `@` autocompletes files and symbols from the Radix Trie.',
          ],
        },
        { t: 'h2', v: 'Live engine drawer (Ctrl+O)' },
        {
          t: 'p',
          v: 'While `cos` is working, internals stay collapsed to a clean 1-line status ticker (`Reading AST · internal/auth/jwt.go`, `Mapping callers`, `Packing context`, `Thinking`, `Checking patch`). Press **`Ctrl+O`** (or `/details`) anytime — live or on **past saved turns** — to expand timestamps, token counts, and reasoning summaries.',
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'Every destructive or disk/git-write confirmation in the TUI (patch apply, commit, delete provider key, delete chat branch, MCP install) goes through one shared **`ConfirmModal`** with default focus safely set to **`Cancel`**.',
        },
        { t: 'h2', v: 'Full settings modal (/setting)' },
        {
          t: 'p',
          v: 'Type **`/setting`** (or `/settings`) to open the centered split settings dialog with a **left sidebar** and **wide right detail panel** (stacks cleanly below `80` cols):',
        },
        {
          t: 'table',
          head: ['Section', 'What you configure'],
          rows: [
            ['**General**', 'Repo/branch summary, retention days, MCP hosts, rule files'],
            ['**Profile**', 'Optional local display name (no cloud account required)'],
            ['**AI & API Keys**', 'Jump straight into the OS keyring multi-key manager'],
            ['**Orchestrator**', 'Toggle `auto`/`off` and cycle which saved profile owns each role (`default`, `plan`, `implement`, `review`, `quick`)'],
            ['**Verify & Limits**', '`token_budget`, `max_reverify` (`0..5`), `send_grace_ms`, `prompt_enhancer`, `semantic_verify`'],
            ['**Theme**', 'Live preview for `auto`, `dark`, `light`, and `plain`'],
            ['**Chat History**', 'Browse, jump into, or recursively delete saved conversations'],
          ],
        },
        {
          t: 'image',
          src: '/screenshots/cos-settings.png',
          alt: '/setting split modal',
          caption: 'Centered split settings modal with sidebar navigation and live config preview.',
        },
      ],
    },
    {
      slug: 'editing-attachments',
      title: 'In-flight edits & attachments',
      summary: 'Grace bar, Ctrl+E replace/amend, clipboard screenshots, PDF, DOCX, and smart doc excerpts.',
      blocks: [
        {
          t: 'p',
          v: 'Forgot one requirement right after pressing `Enter`? Want to paste a screenshot or spec doc without leaving your terminal? Both are built straight into `cos`.',
        },
        { t: 'h2', v: 'Pre-send grace bar (zero wasted tokens)' },
        {
          t: 'p',
          v: 'Instead of an annoying confirmation popup on every message, `cos` holds your prompt for a tiny grace window (default **`1500ms`**, configurable in `/setting → Verify & Limits`, set `0` for instant send):',
        },
        {
          t: 'code',
          lang: 'text',
          v: 'Holding before send · ████░░░░ · ctrl+e edit · enter send now · esc cancel',
        },
        {
          t: 'list',
          v: [
            '**`Ctrl+E`:** Holds before the API call leaves your machine and restores your prompt + attachments in the composer (**0 tokens spent**).',
            '**`Enter`:** Skips the remaining wait and sends immediately.',
            '**`Esc`:** Cancels cleanly.',
          ],
        },
        { t: 'h2', v: 'Interrupt & edit mid-response (Ctrl+E)' },
        {
          t: 'p',
          v: 'If the AI already started replying, pressing **`Ctrl+E`** cancels the in-flight stream immediately so you stop paying for unwanted output tokens, then automatically picks the cheapest edit mode:',
        },
        {
          t: 'list',
          v: [
            '**Replace mode** (`< 400` chars streamed): Reloads your original prompt. Checks **`ShouldReuseCache`** — reuses the already-packed `.cos` context only if keywords, `@mentions`, and attachments stayed the same; rebuilds locally in milliseconds if intent changed.',
            '**Amend mode** (`≥ 400` chars streamed): Sends only the partial streamed draft + your short addition (delta-only continuation — skips re-sending the entire repository context).',
            '**`Alt+M`:** Toggles manually between `replace` and `amend` anytime.',
          ],
        },
        { t: 'h2', v: 'Clipboard image & document pasting (Ctrl+V)' },
        {
          t: 'p',
          v: 'Press **`Ctrl+V`** (or `/paste`, or `/attach <path>`) to attach files directly into the composer as compact chips (`[img: shot.png · 142KB] [doc: spec.md · ~420 tok]`). Under the hood, `cos` uses pure-Go OS clipboard commands (PowerShell `-STA` on Windows, `pngpaste`/`osascript`/`pbpaste` on macOS, `wl-paste`/`xclip` on Linux).',
        },
        {
          t: 'table',
          head: ['Type', 'How cos processes it', 'Limit'],
          rows: [
            ['**Images** (`.png`, `.jpg`, `.webp`, `.gif`)', 'Saved temporarily to `.cos/cache/attachments/` (gitignored) and sent as native multimodal payload to Gemini, Claude, or OpenAI', '10 MB'],
            ['**Text / Code / Markdown**', 'Small docs stay whole; large docs are chunk-ranked by local BM25 against your prompt so only matching sections are sent', '64 KB'],
            ['**DOCX**', 'Pure-Go `archive/zip` extracts `word/document.xml` text and ranks excerpts locally', '64 KB'],
            ['**PDF**', 'Sent natively as `inlineData` on Gemini; skipped with an explicit note on other providers', '10 MB'],
            ['**Video** (`.mp4`, `.mov`, `.mkv`, ...)', 'Skipped in v1 with a clear hint to attach 1–2 screenshots or a short transcript', '—'],
          ],
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'Use `/detach [n]` to remove a single staged chip or `/clear-attachments` to clear them all. Over SSH, `/attach <file-path>` works everywhere even without a GUI clipboard.',
        },
      ],
    },
    {
      slug: 'horizontal-chats',
      title: 'Horizontal sub-chats & cos graph',
      summary: 'Branch sideways from any reply without breaking main context, plus git-style chat graphs.',
      blocks: [
        {
          t: 'p',
          v: 'In normal chat tools, asking *"wait, what does TarjanSCC actually do?"* halfway through a feature refactor pollutes the main thread forever. Horizontal sub-chats let you **branch sideways** into a fully isolated child conversation — and nest sub-chats inside sub-chats — while keeping your main chat’s context, scroll position, and half-typed draft untouched.',
        },
        { t: 'h2', v: 'How layout adapts to your terminal width' },
        {
          t: 'list',
          v: [
            '**Wide terminals (`≥ 110` cols):** Renders a true **2-pane split** — parent chat on the left for reference, active sub-chat on the right.',
            '**Normal / narrow terminals (`< 110` cols):** Slides smoothly into a full-width view with a top breadcrumb (`Main › TarjanSCC › Cycle example`).',
          ],
        },
        { t: 'h2', v: 'Navigation commands & shortcuts' },
        {
          t: 'table',
          head: ['Command / Key', 'What it does'],
          rows: [
            ['`/branch [topic]` or `Ctrl+]`', 'Open a new isolated horizontal sub-chat'],
            ['`/back` or `Alt+Left`', 'Return to parent chat (restores scroll offset & draft)'],
            ['`/open <n>` or `Alt+Right`', 'Step into child sub-chat `#n`'],
            ['`/main` or `Ctrl+G`', 'Jump straight back to the root Main chat from any depth'],
            ['`/threads` or `Ctrl+T`', 'Open interactive conversation tree picker'],
            ['`/graph` or `cos graph`', 'Show `git log --oneline --graph` style chat branch tree'],
          ],
        },
        { t: 'h2', v: 'Example: cos graph' },
        {
          t: 'code',
          lang: 'text',
          v: '* 01JQ7A (main) Add rate limiting to invoices · 6m · 3.1k tok\n|\\\n| * 01JQ7B [TarjanSCC] What is TarjanSCC? · 3m · quick · 480 tok\n| |\\\n| | * 01JQ7D [cycle] Cycle example in Go · 2m · 290 tok\n| |/\n| * 01JQ7C [Redis] Token bucket vs sliding window · 1m · 210 tok\n|/\n* 01JQ6Z (main) Fix JWT expiry bug · 4m · 1.8k tok',
        },
        {
          t: 'image',
          src: '/screenshots/cos-graph.png',
          alt: 'Horizontal sub-chats & cos graph',
          caption: 'Split-pane sub-chat navigation and git-style chat graph.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'Sub-chats automatically pick your **`quick`** orchestrator role (when configured) so side explanations stay fast and inexpensive. Deleting a parent branch removes all descendant FTS5 entries atomically (after `ConfirmModal`).',
        },
      ],
    },
    {
      slug: 'memory-git',
      title: 'Institutional memory & Git',
      summary: 'Exact git commands cos runs, auto-captured inline intents, /save-point checkbox modal, cos push, and cos why.',
      blocks: [
        {
          t: 'p',
          v: 'Git records *what* lines changed and *who* committed them, but loses **why**. ContextOS captures that rationale automatically during your session and commits it as clean Markdown inside `.cos/memory/` — right alongside your actual Git commits.',
        },
        { t: 'h2', v: 'Auto-intent capture (zero extra AI calls)' },
        {
          t: 'p',
          v: 'Whenever the AI proposes a code change inside `cos`, it appends one tiny trailing line: `INTENT: <under 15 words explaining why>`. ContextOS strips that line from the visible reply and appends it to your **pending session intent ledger** (`.cos/cache/pending_intents.json`, gitignored) — costing **zero extra API calls**.',
        },
        {
          t: 'code',
          lang: 'text',
          v: '/intent                         # view all pending session intents\n/intent Keep backward compat    # add a manual intent note anytime',
        },
        { t: 'h2', v: 'What cos commit / /save-point actually runs underneath' },
        {
          t: 'p',
          v: '`cos commit` is a safe wrapper around standard **Git commands** — it never invents a custom VCS and **never pushes automatically**:',
        },
        {
          t: 'list',
          v: [
            '**1. Inspect changes:** Runs `git status --porcelain -uall` (respects `.gitignore`).',
            '**2. Secret safety filter:** Flags `.env`, `.env.*` (except `.env.example`/`.env.sample`), `*.pem`, `*.key`, `id_rsa`, `id_ed25519`, and `credentials.json`.',
            '**3. Stage files:** In the TUI (`/commit` or `/save-point`), opens a **checkbox staging modal** (safe files checked, secrets unchecked with `!secret`). On CLI `cos commit`, runs `git add -- <safeFiles>`.',
            '**4. Draft commit message & intent:** Uses your **saved pending intents first** (zero extra AI call!). Only asks the AI to draft from `git diff --cached` if no pending intents exist and you didn’t pass `-m` / `--intent`.',
            '**5. Commit & record:** After confirmation (`ConfirmModal` in TUI or `[y/e/n]` in CLI), runs **`git commit -m <message>`**, saves the commit row in SQLite, writes **`.cos/memory/commits/{SHA}.md`**, clears only the committed files’ pending intents, links the latest applied chat patch SHA, and syncs **`.cos/wiki/`**.',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          v: '# Interactive checkbox modal inside cos shell:\n/commit\n/save-point\n\n# CLI script usage (uses pending intents first; zero AI calls when -m and --intent given):\ncos commit\ncos commit -m "refactor(auth): switch to JWT" --intent "Faster mobile login"',
        },
        {
          t: 'image',
          src: '/screenshots/cos-commit-modal.png',
          alt: '/save-point checkbox commit modal',
          caption: 'Stage safe files selectively with secret warnings and pre-filled session intents.',
        },
        { t: 'h2', v: 'When does git push run?' },
        {
          t: 'p',
          v: '**Only** when you explicitly run **`cos push`** or **`/push`** — never automatically during `cos commit` or `/save-point`. Under the hood, `cos push` runs smart commit *only* if the working tree has uncommitted changes (skipping cleanly if everything is already committed), syncs `.cos/memory/`, and executes **`git push -u origin <branch>`** (never `--force`).',
        },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos push',
        },
        {
          t: 'callout',
          kind: 'warning',
          title: 'WARNING',
          v: 'Sensitive files are **never** auto-staged — not even when passing `--yes` on `cos commit`. Unchecking a file in `/save-point` leaves both the file and its pending intent safely untouched for your next commit.',
        },
        { t: 'h2', v: 'Reading team history with cos why' },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos why internal/auth/jwt.go\ncos why ValidateToken --summarize --limit 10',
        },
        {
          t: 'p',
          v: 'Combines `git blame`, recent commits, matching `.cos/memory/commits/{SHA}.md` intent notes, and project ADRs in `.cos/memory/decisions/`. Pass `--summarize` to ask the AI for one concise chronological summary of older commits.',
        },
      ],
    },
    {
      slug: 'verify',
      title: 'Blast radius & verification',
      summary: 'Upstream caller analysis, 4 deterministic patch checks, max_reverify loop, and semantic verify.',
      blocks: [
        {
          t: 'p',
          v: 'Before refactoring shared code — or writing any AI-generated patch to disk — ContextOS checks impact and correctness locally.',
        },
        { t: 'h2', v: 'Blast radius' },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos blast-radius internal/invoice/service.go\ncos blast-radius service.go:ValidateToken --depth 3 --json',
        },
        {
          t: 'p',
          v: 'Accepts either file paths or symbol targets (`SymbolName`, qualified name, or `file.go:Symbol`). Walks reverse edges (`To`) via BFS across the `gonum` call/import graph and prints three clear groups: **Direct callers (depth 1)**, **Transitive callers (depth 2+)**, and **Related test files** (`*_test.go`, `*.test.*`, `*.spec.*`, `test_*.py`, `*Test.java`, `*Tests.cs`).',
        },
        { t: 'h2', v: '4 in-memory patch verification gates' },
        {
          t: 'p',
          v: 'Patches are parsed and applied **strictly in memory** (rejecting `../` path traversal immediately). Disk files are never touched until you confirm.',
        },
        {
          t: 'list',
          v: [
            '**1. Syntax (`syntax`):** Parses patched bytes with Tree-sitter across all 12 languages and flags the first `ERROR`/`MISSING` line.',
            '**2. Local imports (`import`):** Checks relative imports (`./`, `../`) and the current Go module path — never false-positiving stdlib (`fmt`, `os`, `json`) or third-party packages (`react`, `fastapi`).',
            '**3. Optional type check (`typecheck`):** Runs your configured tool from `[type_checker]` in `.cos/config.toml` (e.g., `go vet ./...`, `npx tsc --noEmit`, `pyright`, `cargo check`) when `--run-typecheck` is passed.',
            '**4. Doc links (`doclink`):** Verifies relative Markdown links exist (ignoring `http://`, `https://`, `#anchor`, `mailto:`).',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos verify --patch fix.diff\ncos verify --patch fix.diff --run-typecheck --apply',
        },
        { t: 'h2', v: 'Automatic reverify loop (same chat turn)' },
        {
          t: 'p',
          v: 'When a proposed patch fails verification inside `cos`, the bounded **`max_reverify`** loop (default `2`, valid `0..5`) retries **inside that same turn** by feeding back the exact error diagnostics. If the **exact same error fingerprint repeats**, the loop stops immediately so tokens are never wasted.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'Turn on **`semantic_verify`** in `/setting → Verify & Limits` (off by default) to run one cheap `review`-role check after deterministic checks pass, confirming the diff meets your request requirements.',
        },
      ],
    },
  ],
};
