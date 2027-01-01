import { API_KEY_TABS } from '../../data/site.js';

export const AI_GROUP = {
  id: 'ai',
  label: 'AI & Multi-Key',
  pages: [
    {
      slug: 'providers',
      title: 'Providers & OS keyring',
      summary: 'Store multiple named API keys safely in your OS keyring and assign default models.',
      blocks: [
        {
          t: 'p',
          v: 'ContextOS **never** stores plaintext API keys inside your repository, `.cos/config.toml`, `~/.cos/providers.json`, or SQLite — and **never embeds a shared key** inside the binary. Use environment variables for a quick single key, or store **multiple named profiles** securely inside your OS keyring via `/ai-provider`.',
        },
        { t: 'h2', v: 'Free-tier providers (no credit card required)' },
        {
          t: 'p',
          v: 'Because `.cos` packs only high-signal code and graph context, even fast free-tier cloud models stay accurate without running a local LLM:',
        },
        {
          t: 'table',
          head: ['Provider', 'Default model', 'Env variable', 'Notes'],
          rows: [
            ['**Google AI Studio (`gemini`)**', '`gemini-2.5-flash`', '`GEMINI_API_KEY`', 'Large context window; free-tier prompts may be used by Google to improve models'],
            ['**OpenRouter (`openrouter`)**', '`openrouter/free`', '`OPENROUTER_API_KEY`', 'Auto-routes to active free models (~20 RPM / 50 RPD free; higher after $10 credit)'],
            ['**Groq (`groq`)**', '`llama-3.3-70b-versatile`', '`GROQ_API_KEY`', 'Very fast OpenAI-compatible inference with strict free prototyping caps'],
          ],
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'You stay safe even if any AI provider changes pricing or shuts down: general project explanations answered by AI are saved as plain, provider-agnostic Markdown inside **`.cos/memory/qa/`** (`<!-- cos:qa saved=YYYY-MM-DD provider=... -->`), so future offline questions reuse them at **0 tokens** forever.',
        },
        { t: 'h2', v: 'Option 1: Environment variable' },
        {
          t: 'tabs',
          tabs: API_KEY_TABS,
        },
        { t: 'h2', v: 'Option 2: Multi-key vault (/ai-provider)' },
        {
          t: 'p',
          v: 'Open **`/ai-provider`** inside `cos` (or run **`cos providers`** from your terminal). Metadata — nickname, provider, model, assigned roles, and last-4 `masked_hint` (e.g., `...8a2f`) — is stored globally in `~/.cos/providers.json` with `0600` permissions. Actual secrets live in **Windows Credential Manager**, **macOS Keychain**, or **Linux Secret Service** via pure-Go `zalando/go-keyring`.',
        },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos providers           # open interactive manager\ncos providers --json    # list masked metadata only (never raw keys)',
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'Use **`[t]`** in `/ai-provider` to send a tiny 10s ping test confirming your key works. Leave the model dropdown blank to pick the provider’s default — or type any custom model ID.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'On headless Linux / Docker containers without a D-Bus keyring daemon, choose **Environment Variable** as the key source so no plaintext secret ever touches disk.',
        },
      ],
    },
    {
      slug: 'orchestrator',
      title: 'Orchestrator & /lanes',
      summary: 'Route plan, implement, review, and quick tasks to different models — or compare lanes side by side.',
      blocks: [
        {
          t: 'p',
          v: 'Save tokens and improve quality by assigning each saved profile to one or more roles: **`default`**, **`plan`**, **`implement`**, **`review`**, and **`quick`**. If you skip selecting a role, profiles default safely to `default`.',
        },
        { t: 'h2', v: 'How roles route automatically' },
        {
          t: 'table',
          head: ['Role', 'Used for'],
          rows: [
            ['`plan`', 'Design, architecture, multi-step planning (first step of `auto` pipeline)'],
            ['`implement`', 'Writing code edits and unified diffs'],
            ['`review`', 'Optional `semantic_verify` check and commit message drafting'],
            ['`quick`', 'Horizontal sub-chats, vague-query enhancer, short explanations'],
            ['`default`', 'Fallback for any unassigned role'],
          ],
        },
        {
          t: 'p',
          v: 'When `/orchestrator auto` is active and a distinct `plan` profile exists, coding tasks run **`plan → implement (→ optional review) → verify`**, showing a subtle step pill in the transcript (`plan: claude-plan → implement: work-gemini`). With only **1** key, `cos` runs a single clean call with zero extra overhead.',
        },
        { t: 'h2', v: 'WebStorm-style 3-pane /lanes view' },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos orchestrate "add rate limiting middleware" --compare\n# or inside cos:\n/lanes add rate limiting middleware',
        },
        {
          t: 'p',
          v: 'Runs Left and Right model lanes concurrently with cancellable context into a Center **Merged Result** (`≥ 115` cols; tabbed single-pane below `115` cols). Controls: `↑`/`↓` focus hunk · **`1`** take Left · **`2`** take Right · **`x`** skip · **`m`** auto-merge · **`v`** run `verify` live · **`a`** apply via `ConfirmModal` · **`Esc`** cancel in-flight requests.',
        },
        {
          t: 'image',
          src: '/screenshots/cos-lanes.png',
          alt: 'Parallel /lanes 3-pane merge view',
          caption: 'Compare two AI models side by side and merge verified hunks interactively.',
        },
      ],
    },
    {
      slug: 'ext-cli',
      title: 'External CLI bridge',
      summary: 'Inspect stats, token usage, and allowlisted info commands from agy, claude, cursor, and codex.',
      blocks: [
        {
          t: 'p',
          v: 'Already use Antigravity CLI, Claude Code, Cursor CLI, or Codex CLI? `cos` provides a safe, strictly allowlisted read-only bridge so you can check versions, help, MCP lists, and statuses without switching terminals.',
        },
        {
          t: 'code',
          lang: 'text',
          v: '/stats                 # local cos indexed counts, memory, token totals & models\n/usage                 # same local stats + installed external CLIs\n/clis                  # list installed CLIs & allowlisted commands\n/ext agy version       # Antigravity CLI version\n/ext agy mcp           # Antigravity MCP servers\n/ext claude mcp        # Claude Code MCP servers\n/ext claude doctor     # Claude Code diagnostics\n/ext cursor status     # Cursor CLI status\n/ext codex status      # Codex CLI login status',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'Every external command runs with a **5-second timeout**, ANSI escape stripping, and capped output. It **never** reads private OAuth tokens, scrapes interactive screens, or executes arbitrary shell commands.',
        },
      ],
    },
  ],
};

export const MCP_GROUP = {
  id: 'mcp',
  label: 'MCP Integration',
  pages: [
    {
      slug: 'mcp-overview',
      title: 'MCP overview',
      summary: 'Use the full local ContextOS engine inside Antigravity, Claude Code, and Cursor with zero API key.',
      blocks: [
        {
          t: 'p',
          v: '`cos mcp` exposes the ContextOS engine over the **Model Context Protocol (MCP)** using the official Go SDK (`github.com/modelcontextprotocol/go-sdk/mcp`). Your host editor spawns `cos mcp` as a local subprocess and communicates over `stdio` JSON-RPC — **zero API key, zero login token sharing, zero ban risk**.',
        },
        { t: 'h2', v: 'Warm performance' },
        {
          t: 'p',
          v: 'Unlike cold CLI invocations, `cos mcp` keeps SQLite, the Radix Trie, and the `gonum` graph **warm in memory**. Before serving each call, it checks `xxHash` fingerprints and branch HEAD — incrementally syncing changed files and `.cos/wiki/` only when needed.',
        },
        {
          t: 'table',
          head: ['Capability', 'cos CLI (API Key)', 'cos mcp'],
          rows: [
            ['`cos_context`, `cos_wiki`, `cos_status`', 'Yes', 'Yes'],
            ['`cos_blast_radius`, `cos_why`, `cos_search`', 'Yes', 'Yes'],
            ['`cos_verify_patch`, `cos_save_decision`, `cos_handoff`, `cos_web_chats`', 'Yes', 'Yes'],
            ['`cos_save_wiki_summary`, `cos_save_wiki_page`', 'Yes', 'Yes'],
            ['Horizontal sub-chats, `cos graph`, `/lanes`', 'Yes', 'Host IDE owns chat UI'],
            ['Grace bar, `Ctrl+E`, `Ctrl+V` images, `/setting`', 'Yes', 'Host IDE owns chat UI'],
          ],
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: '`cos mcp` returns a **Project Briefing + Code Map** by default (`include_code=false`) instead of dumping raw file bodies — the host AI reads only the listed lines with its own file tools. Before ending a session, it can save a zero-token handoff via `cos_handoff` (pinned into `.cos/wiki/NOW.md` for the next session).',
        },
        {
          t: 'image',
          src: '/screenshots/cos-mcp.png',
          alt: 'cos mcp inside host editors',
          caption: 'Antigravity, Claude Code, or Cursor calling local ContextOS MCP tools over stdio.',
        },
      ],
    },
    {
      slug: 'mcp-connect',
      title: 'Connecting editors',
      summary: 'Safely install cos mcp into Antigravity, Claude Code, and Cursor configs.',
      blocks: [
        {
          t: 'p',
          v: 'Run one command to merge `cos` globally into your editor configs without touching other MCP servers. Without `--repo`, `cos mcp` **auto-detects `.cos/`** in whichever project you open and stays passive everywhere else:',
        },
        {
          t: 'code',
          lang: 'bash',
          v: '# Recommended: install once globally (auto-activates only in .cos/ repos)\ncos mcp install --global\n\n# Or per-project (pins --repo to one folder):\ncos mcp install --target all\ncos mcp install --target antigravity\ncos mcp install --target claude\ncos mcp install --target cursor\n\n# inspect JSON without writing files:\ncos mcp config --target all',
        },
        { t: 'h2', v: 'Exact config paths' },
        {
          t: 'table',
          head: ['Host', 'Project config', 'Global config (`--global`)'],
          rows: [
            ['**Antigravity Desktop**', '`.agents/mcp_config.json`', '`~/.gemini/antigravity/mcp_config.json`'],
            ['**Antigravity CLI (`agy`)**', '`.agents/mcp_config.json`', '`~/.gemini/antigravity-cli/mcp_config.json`'],
            ['**Claude Code**', '`.mcp.json`', '`~/.claude.json`'],
            ['**Cursor**', '`.cursor/mcp.json`', '`~/.cursor/mcp.json`'],
            ['**Codex CLI**', '`.codex/config.toml`', '`~/.codex/config.toml`'],
          ],
        },
        { t: 'h2', v: 'Native CLI one-liners (alternative)' },
        {
          t: 'code',
          lang: 'bash',
          v: '# Claude Code\nclaude mcp add cos -- /abs/path/to/cos mcp\n\n# Codex CLI\ncodex mcp add cos -- /abs/path/to/cos mcp',
        },
        { t: 'h2', v: 'Generated entry format' },
        {
          t: 'code',
          lang: 'json',
          v: '// Global (--global): auto-detects .cos/ per workspace\n{\n  "mcpServers": {\n    "cos": {\n      "command": "/abs/path/to/cos",\n      "args": ["mcp"]\n    }\n  }\n}\n\n// Project-local: pinned to one repo\n{\n  "mcpServers": {\n    "cos": {\n      "command": "/abs/path/to/cos",\n      "args": ["mcp", "--repo", "/abs/path/to/your-project"]\n    }\n  }\n}',
        },
        {
          t: 'callout',
          kind: 'warning',
          title: 'WARNING',
          v: 'If an existing JSON config is malformed, `cos mcp install` aborts with an error instead of overwriting your file. Reload or restart your editor after installing.',
        },
      ],
    },
    {
      slug: 'mcp-tools',
      title: 'Tools, prompts & resources',
      summary: 'Complete reference for all 12 MCP tools, 4 slash prompts, and cos://sitemap.',
      blocks: [
        {
          t: 'p',
          v: 'All MCP server logs go strictly to `stderr`; `stdout` emits only JSON-RPC frames. Eight tools declare `ReadOnlyHint: true`, while `cos_save_decision`, `cos_save_wiki_summary`, `cos_save_wiki_page`, and `cos_handoff` are non-destructive and idempotent.',
        },
        {
          t: 'table',
          head: ['Tool', 'Inputs', 'Returns'],
          rows: [
            ['`cos_context`', '`query` (req), `budget`, `files[]`, `include_code`, `session_id`', 'Project Briefing (wiki index, `NOW.md`, active + `[AVOID]` decisions) + topo-ordered Code Map (`include_code=false` default), per-chat working memory, token stats'],
            ['`cos_wiki`', '`page` (default `README.md`)', 'Auto-synced `.cos/wiki/` page (`modules/<name>.md` appends AI summary or staleness; flags one-time bootstrap when needed)'],
            ['`cos_status`', 'none', 'Branch, HEAD SHA, architecture patterns, frameworks, file/symbol/edge/ADR/wiki counts, bootstrap state, cached `update_available`'],
            ['`cos_web_chats`', '`session_id`, `limit`', 'List saved browser-extension web AI chats from `.cos/index.db`, or load one chosen chat\'s topic, active files, and symbols on demand'],
            ['`cos_blast_radius`', '`target` (req), `depth`', 'Symbol-level (`file.go:Symbol` or `SymbolName`) or file-level direct callers, transitive callers, and related tests'],
            ['`cos_why`', '`target` (req), `limit`', 'Commit timeline, intent notes, ADRs, and `[AVOID]` lessons'],
            ['`cos_search`', '`query` (req), `scope`, `limit`', 'Radix Trie + FTS5 matches across symbols and memory (plus exact grep fallback)'],
            ['`cos_verify_patch`', '`diff` (req), `run_typecheck`', 'In-memory syntax, local import, optional typecheck, doc link report'],
            ['`cos_save_decision`', '`title` (req), `body` (req), `target_path`, `kind` (`adr`\\|`rejected`)', 'Writes `.cos/memory/decisions/<slug>.md` + updates `memory_fts` (slug validated)'],
            ['`cos_save_wiki_summary`', '`module` (req), `summary` (req)', 'Writes `.cos/wiki/summaries/<slug>.md` + content-addressed shard `<slug>-<hash12>.json`, updates `_overview.md`, and indexes into `memory_fts`'],
            ['`cos_save_wiki_page`', '`page` (req), `content` (req)', 'Saves LLM Wiki core/concept page (`architecture.md`, `conventions.md`, `decisions.md`, `concepts/<name>.md`) and indexes into `memory_fts`'],
            ['`cos_handoff`', '`focus`, `next`, `blockers`, `summary`, `files[]`, `clear`', 'Zero-token session handoff persisted across restarts and pinned into `.cos/wiki/NOW.md` + Project Briefing'],
          ],
        },
        { t: 'h2', v: 'MCP slash prompts' },
        {
          t: 'list',
          v: [
            '`/cos` — Smart check (sync status, update available, bootstrap, stale wiki) + task guide.',
            '`/cos-web` — List saved browser-extension web AI chats and resume the one you pick.',
            '`/cos_bootstrap` — One-time paced LLM Wiki bootstrap (`0` tokens if already up to date).',
            '`/cos_sync_wiki` — Refresh only stale/changed module summaries.',
            '`/cos_handoff` — Save current focus, next steps, blockers, and key files into `.cos/wiki/NOW.md`.',
          ],
        },
        { t: 'h2', v: 'Downloadable skills (guaranteed / commands)' },
        {
          t: 'p',
          v: 'Some CLIs do not turn MCP prompts into `/` autocomplete commands. Install these two optional `SKILL.md` files once — restart/reload your CLI or IDE and **`/cos`** + **`/cos-web`** always show up:',
        },
        { t: 'h3', v: 'Option 1: One-click download' },
        {
          t: 'list',
          v: [
            '**[Download `/cos` SKILL.md](/skills/cos/SKILL.md)** — Checks `.cos/` first (never auto-runs `cos init`), runs status/bootstrap/stale sync, and guides `cos_context`.',
            '**[Download `/cos-web` SKILL.md](/skills/cos-web/SKILL.md)** — Lists and resumes saved browser-extension web AI chats via `cos_web_chats`.',
          ],
        },
        { t: 'h3', v: 'Option 2: One-line install (no manual copy-paste)' },
        {
          t: 'tabs',
          tabs: [
            {
              label: 'PowerShell (Windows)',
              lang: 'powershell',
              code: '# Pick the folder for your tool (Antigravity CLI shown; swap path from the table below)\n$base = "$HOME\\.gemini\\antigravity-cli\\skills"\nNew-Item -ItemType Directory -Force "$base\\cos", "$base\\cos-web" | Out-Null\nInvoke-WebRequest -Uri "https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos/SKILL.md" -OutFile "$base\\cos\\SKILL.md"\nInvoke-WebRequest -Uri "https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos-web/SKILL.md" -OutFile "$base\\cos-web\\SKILL.md"\nGet-ChildItem "$base\\cos\\SKILL.md", "$base\\cos-web\\SKILL.md" | Select-Object FullName, Length\n',
              note: 'Press Enter after pasting. Confirm BOTH cos\\SKILL.md and cos-web\\SKILL.md are listed, then restart your CLI/IDE.',
            },
            {
              label: 'Bash (macOS / Linux)',
              lang: 'bash',
              code: '# Pick the folder for your tool (Claude Code shown; swap path from the table below)\nBASE="$HOME/.claude/skills"\nmkdir -p "$BASE/cos" "$BASE/cos-web"\ncurl -fsSL https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos/SKILL.md -o "$BASE/cos/SKILL.md"\ncurl -fsSL https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos-web/SKILL.md -o "$BASE/cos-web/SKILL.md"\nls -la "$BASE/cos/SKILL.md" "$BASE/cos-web/SKILL.md"\n',
              note: 'Confirm BOTH cos/SKILL.md and cos-web/SKILL.md are listed, then restart your CLI/IDE.',
            },
          ],
        },
        { t: 'h3', v: 'Option 3: Let your AI set up both MCP & skills for you' },
        {
          t: 'p',
          v: 'Paste this into Claude Code, Codex, Antigravity (`agy`), or Cursor and let it detect your OS/config paths and install everything safely:',
        },
        {
          t: 'code',
          lang: 'text',
          v: 'Set up ContextOS (cos) MCP and both optional skills in your own config folders.\n1. Check `cos --version` (or find the absolute path to `cos`).\n2. Add MCP server "cos" running `cos mcp` (no --repo flag so it auto-detects .cos/) into your exact MCP config file without overwriting other servers.\n3. Download https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos/SKILL.md to <your-skills-dir>/cos/SKILL.md and https://raw.githubusercontent.com/pratapP3453S/contextos/main/skills/cos-web/SKILL.md to <your-skills-dir>/cos-web/SKILL.md.\n4. Print every exact file path you edited or created, and tell me when to restart.',
        },
        { t: 'h3', v: 'Where to place SKILL.md files' },
        {
          t: 'table',
          head: ['Tool', 'Skills folder'],
          rows: [
            ['**Claude Code**', '`~/.claude/skills/`'],
            ['**Antigravity CLI (`agy`)**', '`~/.gemini/antigravity-cli/skills/`'],
            ['**Antigravity Desktop**', '`~/.gemini/antigravity/skills/` (or `~/.gemini/config/.../skills/`)'],
            ['**Codex CLI**', '`~/.codex/skills/`'],
            ['**Custom CLI**', 'Any folder your CLI scans for `<name>/SKILL.md`'],
          ],
        },
        { t: 'h2', v: 'Troubleshooting' },
        {
          t: 'table',
          head: ['Problem', 'Why it happens', 'Fix'],
          rows: [
            ['`/cos` says **unknown command**', 'Your CLI does not turn MCP prompts into `/` commands, or needs a reload', 'Install the `SKILL.md` files into the exact folder from the table above and restart your CLI/IDE'],
            ['MCP works in Desktop, not in **`agy` CLI**', 'Windows has separate config folders for Desktop and CLI', 'Check both `~/.gemini/antigravity/mcp_config.json` and `~/.gemini/antigravity-cli/mcp_config.json`'],
            ['MCP connected but seems unused', 'No `.cos/` in the current repo, or AI skipped calling `cos_context`', 'Run `cos init` in the project root, then start with `/cos`'],
            ['Invalid JSON / server fails to start', 'Trailing comma, bad path, or old `cos` binary', 'Run `cos mcp config --target all` to verify JSON and confirm `cos` is on `PATH` (use absolute path if needed)'],
            ['Still stuck?', 'Stale cache or broken config', 'Run `cos doctor` inside your repo and fully restart your editor/CLI'],
          ],
        },
        { t: 'h2', v: 'Resource: cos://sitemap' },
        {
          t: 'p',
          v: 'Read-only JSON resource returning `branch`, `head_sha`, `patterns`, `workspaces`, `role_map`, `frameworks`, `dirs`, `total_files`, `total_symbols`, `total_edges`, `adr_count`, and `wiki_doc_count`.',
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'If a host AI calls any tool inside a repository where `.cos/` has not been initialized yet, the server returns a clean `IsError: true` message asking you to run `cos init` — it never crashes.',
        },
      ],
    },
  ],
};
