import {
  INSTALL_CMD,
  INSTALL_TABS,
  LATEST_VERSION,
  REPO_URL,
  buildReleaseDownloads,
} from '../../data/site.js';

const RELEASES_ROWS = buildReleaseDownloads(LATEST_VERSION).map((d) => [
  `**${d.os}** (${d.arch})`,
  `[${d.file}](${d.url})`,
  `[SHA256](${d.shaUrl})`,
  d.hint,
]);

export const INTRO_GROUP = {
  id: 'introduction',
  label: 'Introduction',
  pages: [
    {
      slug: 'introduction',
      title: 'Introduction',
      summary: 'What ContextOS (.cos) is, what problem it solves, and the 90/10 philosophy.',
      blocks: [
        {
          t: 'p',
          v: 'ContextOS (`.cos`) is a fast, local-first CLI and context engine built in Go. It sits between developers, their Git repositories, and AI coding models (Gemini, Claude, OpenAI) — sending only the exact code, dependencies, and team decisions needed for a task.',
        },
        {
          t: 'p',
          v: 'Think of `.cos` as **what `.git` is for code, built for AI context**. `.git` tracks every line revision of your source code. `.cos` tracks the structure of your repo, which files depend on which, why key changes were made, and what each AI request actually saw.',
        },
        { t: 'h2', v: 'What problems it solves' },
        {
          t: 'list',
          v: [
            '**Token bloat & cost:** Standard AI assistants read full files or entire folders just to change 5 lines. `cos` packs only relevant symbols and signatures within a strict `token_budget`.',
            '**Hallucinated imports & broken contracts:** Blind text search misses who calls whom. `cos` builds a real syntax tree and call/import graph, then verifies every diff before touching disk.',
            '**Lost institutional memory ("The Why"):** `git blame` records *who* edited a line and *when*, never *why*. `cos` captures short intent notes automatically during AI edits and commits.',
            '**Stale branch context:** Vector embedding caches go out of date the moment you switch branches. `cos` scopes every file, symbol, and edge to `branch_id` inside SQLite.',
          ],
        },
        { t: 'h2', v: 'Philosophy (The 90/10 Rule)' },
        {
          t: 'p',
          v: 'If a context tool burns thousands of AI tokens just to maintain itself, it defeats its own purpose. In ContextOS, roughly **90% of work runs deterministically on your local CPU at zero token cost** — Tree-sitter parsing, `xxHash` fingerprinting, Radix Trie prefix search, SQLite FTS5 keyword search, `gonum` graph traversals, token counting, LLM Wiki syncing, and syntax/import verification. The remaining **10%** calls the AI strictly when reasoning or code writing is required.',
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'You do not have to choose between your editor and `cos`. All three modes — **API Key**, **MCP**, and **Local-only** — run the exact same Go binary and local SQLite engine.',
        },
        { t: 'h2', v: 'Three ways to use ContextOS' },
        {
          t: 'table',
          head: ['Mode', 'Who owns the chat', 'What you get'],
          rows: [
            ['**API Key**', '`cos` interactive CLI', 'Full UI control, stateless requests, grace bar + `Ctrl+E`, `Ctrl+V` images, horizontal sub-chats, `/lanes`, `/commit` modal, `/setting`'],
            ['**MCP**', 'Antigravity / Claude Code / Cursor', 'Zero API key, global auto-detect across `.cos/` repos, warm stdio server with 12 local tools + 4 `/` prompts + `cos://sitemap`'],
            ['**Browser Extension**', 'ChatGPT / Claude / Gemini / 6+ more', 'Direct (Native), HTTP Bridge, or Remote GitHub `.cos` mode with safe PR diff apply and `vscode.dev` shortcut'],
            ['**Local-only**', '`cos` interactive CLI', '100% offline lookups (`where`, `find`, `who calls`, `why`, `status`), Local Context Briefs, safe git commit/push, patch verify'],
          ],
        },
      ],
    },
    {
      slug: 'first-steps',
      title: 'First steps',
      summary: 'Install cos, initialize a real project repository, run diagnostics, and launch the shell.',
      blocks: [
        {
          t: 'p',
          v: 'Setting up ContextOS takes under a minute. Once installed, you run `cos init` once per project (just like `git init`) and launch `cos` whenever you work in that repository.',
        },
        { t: 'h2', v: 'Prerequisites' },
        {
          t: 'list',
          v: [
            '**Everyone (recommended):** No Go, Node, or C compiler needed — use the one-line global installer below (downloads the latest prebuilt binary from GitHub Releases and adds `cos` to your `PATH`).',
            '**Installing from source (Go devs):** Requires **Go 1.26+**, **Git**, and **`gcc`** (because `go-tree-sitter` compiles 12 language parsers via CGO).',
          ],
        },
        { t: 'h2', v: 'Global install (no Go required)' },
        {
          t: 'tabs',
          tabs: INSTALL_TABS,
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'The installer automatically fetches the latest release tag (`linux/amd64`, `darwin/arm64`, `windows/amd64`), verifies SHA256 checksums, and installs `cos` globally. Open a new terminal window after installing on Windows so `PATH` refreshes.',
        },
        { t: 'h2', v: 'Direct binary downloads (.zip / .tar.gz)' },
        {
          t: 'p',
          v: `Prefer downloading manually without running a script? Grab the **${LATEST_VERSION}** archive for your OS (or browse [all GitHub Releases](${REPO_URL}/releases)):`,
        },
        {
          t: 'table',
          head: ['OS / Arch', 'Download', 'Checksum', 'Setup'],
          rows: RELEASES_ROWS,
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'To verify a manual download: run `Get-FileHash <zip> -Algorithm SHA256` on Windows, `sha256sum <tar.gz>` on Linux, or `shasum -a 256 <tar.gz>` on macOS and compare with the `.sha256` file.',
        },
        { t: 'h2', v: 'Install from source (Go devs)' },
        {
          t: 'code',
          lang: 'bash',
          v: INSTALL_CMD,
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'On Windows, install MSYS2/MinGW-w64 (or TDM-GCC) so `gcc` is on your `PATH`, and set `CGO_ENABLED=1` before running `go install`.',
        },
        { t: 'h2', v: 'Updating ContextOS later' },
        {
          t: 'code',
          lang: 'bash',
          v: '# From your terminal:\ncos update\n\n# Or inside the cos shell:\n/update',
        },
        {
          t: 'p',
          v: '`cos` silently checks GitHub Releases on startup and displays a subtle `/update to install vX.Y.Z` notice when a newer version is available. Running `/update` downloads the matching archive, verifies SHA256, and replaces the binary cleanly in place.',
        },
        { t: 'h2', v: 'Initialize a repository' },
        {
          t: 'p',
          v: 'Run `cos init` inside your project root. What actually happens under the hood:',
        },
        {
          t: 'list',
          v: [
            '**1. Project guard:** Verifies the folder contains `.git`, a project manifest (`go.mod`, `package.json`, `pyproject.toml`, `pom.xml`, `Cargo.toml`, etc.), or at least one supported source file (depth ≤ 2).',
            '**2. Folder scaffold:** Creates `.cos/config.toml`, `.cos/index.db`, `.cos/sitemap.json`, `.cos/cache/`, `.cos/memory/decisions/`, `.cos/memory/commits/`, and `.cos/wiki/`.',
            '**3. Local scan (0 AI tokens):** Parses all supported files in parallel using goroutines + Tree-sitter, stores symbols and hashes, syncs recent Git commits, and resolves cross-file import/call links.',
            '**4. Architecture & wiki:** Detects monorepo/DDD/MVC/clean layouts, imports any existing `context/*.md` docs untouched, and writes `.cos/wiki/`.',
            '**5. Agent rules:** Adds a compact 5-line managed block (`<!-- cos:start --> ... <!-- cos:end -->`) to `AGENTS.md` and `CLAUDE.md` without overwriting your existing text (pass `--no-rules` to skip).',
          ],
        },
        {
          t: 'code',
          lang: 'bash',
          v: 'cd my-project\ncos init\ncos doctor\ncos status',
        },
        {
          t: 'callout',
          kind: 'warning',
          title: 'WARNING',
          v: '`cos init` refuses random non-code folders (like `Downloads/` or an empty folder). Pass `--force` only if you intentionally want `.cos/` there.',
        },
        { t: 'h2', v: 'Open cos from anywhere inside the repo' },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos',
        },
        {
          t: 'p',
          v: 'Just like `git` searches upward for `.git/`, `cos` searches upward for `.cos/`. Running `cos` from `src/modules/invoice/` opens the exact same project session cleanly.',
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: '`cos init` asks permission (default **Yes**) before appending `.cos/index.db*` and `.cos/cache/` to `.gitignore` (pass `--yes` in scripts, or run **`/gitignore`** anytime inside `cos` if you skipped it), keeping `.cos/config.toml` and `.cos/memory/` tracked for your team. On an existing repo, you can also ask your MCP editor to read `git log -n 20` and save key decisions with `cos_save_decision`.',
        },
      ],
    },
  ],
};

export const OVERVIEW_GROUP = {
  id: 'overview',
  label: 'Overview',
  pages: [
    {
      slug: 'context-packing',
      title: 'How context packing works',
      summary: 'Tree-sitter parsing, xxHash caching, Radix Trie, FTS5, gonum graph, and greedy knapsack.',
      blocks: [
        {
          t: 'p',
          v: 'Traditional RAG slices source code into fixed 500-token chunks and searches with vector cosine similarity. That cuts functions in half, misses cross-file call graphs, and pulls noisy matches for generic names like `utils` or `handler`. ContextOS builds context **deterministically** from the real code graph.',
        },
        { t: 'h2', v: 'The 6-stage local pipeline (0 AI tokens)' },
        {
          t: 'list',
          v: [
            '**1. `xxHash` change check:** Computes a 64-bit fingerprint per file. Unchanged files are skipped in under a millisecond.',
            '**2. `go-tree-sitter` CST parse:** Extracts complete functions, methods, classes, structs, interfaces, imports, calls, and leading docstrings across 12 languages.',
            '**3. Radix Trie + SQLite FTS5:** Matches exact/prefix symbol names (`auth.Service.ValidateToken`) and BM25 full-text keywords across code comments, ADRs, and imported `context/` docs.',
            '**4. `gonum/graph` BFS expansion:** Walks reverse edges (`To`) for upstream callers/tests and forward edges (`From`) for imported dependencies up to depth 2.',
            '**5. Cycle-safe topological sort (`TarjanSCC`):** Orders foundational types and interfaces *before* implementations and callers — handling circular imports safely without crashing.',
            '**6. Greedy knapsack (`tiktoken-go`):** Packs the highest-value items strictly within `token_budget`. If space runs out, helper files automatically shrink to **signatures + docstrings only**.',
          ],
        },
        { t: 'h2', v: 'Knowledge-graph-guided priority order' },
        {
          t: 'p',
          v: 'The graph also decides *which* wiki docs and ADRs matter. Even if your prompt never mentions a neighbor module by name, depth-1 graph neighbors automatically pull in that module’s ADRs and `context/` docs.',
        },
        {
          t: 'table',
          head: ['Item', 'Priority', 'When budget is tight'],
          rows: [
            ['Anchor files & symbols', '100', 'Full body first, signature fallback'],
            ['Depth-1 callers & dependencies', '75', 'Full body or signature digest'],
            ['Graph-linked ADRs & `context/` docs', '65', 'Trimmed to 600-char summary'],
            ['Keyword FTS5 memory hits', '60', 'Trimmed to 600-char summary'],
            ['`.cos/wiki/README.md` router', '55', 'Capped at 800 chars'],
            ['Depth-2 transitive neighbors', '30', 'Included if budget remains'],
          ],
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'If local search finds **0 anchors** (for example, *"fix that slow login bug"*), and `prompt_enhancer = "auto"`, `cos` runs one tiny `quick`-model pass using `.cos/sitemap.json` to pick exact keywords/paths, rebuilds context locally, and then calls your main model.',
        },
        { t: 'h2', v: 'Inspecting what cos would send' },
        {
          t: 'code',
          lang: 'bash',
          v: 'cos ask "add rate limiting to invoice endpoint" --dry-run',
        },
        {
          t: 'p',
          v: 'Inside the interactive `cos` shell, run `/context <query>` to see the packed items and token-savings bar without calling any AI.',
        },
      ],
    },
    {
      slug: 'architecture',
      title: 'Architecture & languages',
      summary: '12 Tree-sitter languages, framework & monorepo detection, role maps, and the .cos/ folder.',
      blocks: [
        {
          t: 'p',
          v: 'All 12 language grammars compile directly into the single Go binary. ContextOS automatically recognizes your tech stack, detects nested workspaces in monorepos, and labels what responsibility lives in every directory.',
        },
        { t: 'h2', v: 'Supported languages & frameworks' },
        {
          t: 'table',
          head: ['Language', 'Detected frameworks'],
          rows: [
            ['**Go**', 'Gin, Fiber, Echo, Chi'],
            ['**TypeScript / TSX**', 'Next.js, NestJS, Angular, React, Express, Fastify'],
            ['**JavaScript / JSX**', 'Node.js, Express, React, Vue, Vite'],
            ['**Python**', 'Django, FastAPI, Flask, PyTorch'],
            ['**Java**', 'Spring Boot, Quarkus, Micronaut'],
            ['**C#**', 'ASP.NET Core, Unity'],
            ['**Rust**', 'Axum, Actix Web, Tokio'],
            ['**C / C++**', 'Systems, Qt, Unreal'],
            ['**PHP**', 'Laravel, Symfony'],
            ['**Ruby**', 'Ruby on Rails'],
            ['**Kotlin**', 'Android, Ktor, Spring Boot'],
          ],
        },
        { t: 'h2', v: 'Automatic architecture & workspace detection' },
        {
          t: 'p',
          v: 'During `cos init` and `cos sync`, ContextOS scans manifests up to **depth 2** (so a monorepo with `backend/package.json` and `frontend/package.json` picks up both NestJS and React!). It classifies patterns into `.cos/sitemap.json`:',
        },
        {
          t: 'list',
          v: [
            '`monorepo` (`pnpm-workspace.yaml`, `turbo.json`, `go.work`, `apps/` + `packages/`, `backend/` + `frontend/`, or 2+ nested manifests)',
            '`ddd` (`domain/` + `application/` or `infrastructure/`)',
            '`clean-architecture` (`entities/` + `usecases/` / `adapters/`)',
            '`layered-mvc` (2+ of `controllers`, `services`, `models`, `repositories`)',
            '`feature-modules` (2+ subfolders under `modules/` or `features/`)',
            '`go-standard-layout` (`cmd/` + `internal/`)',
          ],
        },
        { t: 'h2', v: 'Directory layout' },
        {
          t: 'code',
          lang: 'text',
          v: 'my-project/\n├── .git/\n├── AGENTS.md / CLAUDE.md     # 5-line managed routing block\n├── context/                  # Optional human wiki (imported, never modified)\n└── .cos/\n    ├── config.toml           # Settings (no API keys)\n    ├── sitemap.json          # Patterns, workspaces, role_map, top_symbols\n    ├── index.db              # Local SQLite (WAL + FTS5 + branch graph + chats)\n    ├── cache/                # Temporary clipboard images & pending_intents.json\n    ├── wiki/                 # Auto-synced 0-token LLM Wiki + AI summaries\n    │   ├── README.md\n    │   ├── file-map.md\n    │   ├── dependencies.md\n    │   ├── modules/*.md\n    │   └── summaries/        # Optional AI-enriched summaries (_overview.md, *.md)\n    └── memory/               # Git-shared ADRs & commit "why" notes\n        ├── decisions/*.md\n        └── commits/{SHA}.md',
        },
      ],
    },
    {
      slug: 'llm-wiki',
      title: 'LLM Wiki & context/',
      summary: 'Zero-token .cos/wiki/ generation, untouched human context/ imports, and live sync.',
      blocks: [
        {
          t: 'p',
          v: 'ContextOS pairs a live code graph with the **LLM Wiki** pattern: compact, interlinked Markdown pages that act like a sitemap for AI agents — so neither `cos` nor MCP hosts crawl your whole repo on every prompt.',
        },
        { t: 'h2', v: 'What cos auto-generates in .cos/wiki/' },
        {
          t: 'list',
          v: [
            '**`.cos/wiki/README.md`:** Quick route table, architecture patterns, workspaces, module index, and a direct link to `context/README.md` when present.',
            '**`.cos/wiki/modules/<name>.md`:** Every file in that module, its responsibility role, caller count, key exported symbols, cross-module imports, and linked decisions/docs.',
            '**`.cos/wiki/file-map.md`:** Files grouped by responsibility (`entrypoint`, `api/routes`, `service/usecase`, `domain/model`, `data/infra`, `worker/jobs`, `ui/frontend`, `tests`, `config`, etc.).',
            '**`.cos/wiki/dependencies.md`:** Module-to-module import count table.',
          ],
        },
        {
          t: 'callout',
          kind: 'hint',
          title: 'HINT',
          v: 'Every generated page is SHA-256 checked before writing. Unchanged pages are skipped silently, keeping sync fast and **100% free of AI token cost**.',
        },
        { t: 'h2', v: 'Existing human context/ folders are first-class' },
        {
          t: 'p',
          v: 'Already maintain a human-written knowledge base like `context/README.md`, `context/modules/*.md`, or `context/decisions/*.md`? On every sync, ContextOS indexes every `.md` file inside `context/` into `memory_notes` and `memory_fts` (`note_kind = "wiki_doc"`). Your files are **never overwritten, regenerated, or deleted**.',
        },
        { t: 'h2', v: 'When the wiki updates automatically' },
        {
          t: 'list',
          v: [
            '`cos init` (initial build)',
            '`cos sync` (on demand)',
            '`cos sync --watch` (live 250ms-debounced updates on every save/delete)',
            '`cos commit` / `/save-point` (keeps module docs synced after commits)',
            '`cos mcp` (refreshes automatically when files or branch change)',
          ],
        },
        { t: 'h2', v: 'AI-enriched summaries (.cos/wiki/summaries/)' },
        {
          t: 'p',
          v: 'When an AI provider key or MCP host is connected, ContextOS incrementally writes concise plain-English module summaries to **`.cos/wiki/summaries/`** (plus a Domain Quick Reference table in `_overview.md`) and indexes them into `memory_fts` so future `cos_context` and local lookups stay sharper.',
        },
        {
          t: 'list',
          v: [
            '**Zero waste on unchanged modules:** Each module’s structural SHA-256 hash is saved in `.state.json`; unchanged modules spend **0 tokens**.',
            '**Stays fresh automatically:** Runs on `cos commit` / `/save-point` (up to 2 stale touched modules), after interactive AI replies (up to 1 stale touched module), or when MCP hosts call `cos_save_wiki_summary`.',
            '**On-demand:** Run `cos wiki status`, `cos wiki build [module|all]`, or **`/wiki-build`** inside the shell.',
            '**Honest offline fallback:** Without AI configured, `cos` clearly tells you AI is unavailable and displays the exact `YYYY-MM-DD HH:MM:SS` timestamp of the last AI update.',
          ],
        },
      ],
    },
    {
      slug: 'local-mode',
      title: 'Local-only mode',
      summary: 'Zero-token Project Manager knowledge base, Unicode diagrams, saved Q&A reuse, and honest AI handoff.',
      blocks: [
        {
          t: 'p',
          v: 'When no API key is set, `cos` runs in **Local · MCP ready** mode powered by `.cos/index.db`, `.cos/wiki/knowledge.json` (generated automatically on `cos init`, `cos sync`, and `cos commit`), and any previously saved AI explanations in `.cos/memory/qa/`.',
        },
        { t: 'h2', v: 'Questions cos handles locally' },
        {
          t: 'table',
          head: ['Example input', 'What cos returns'],
          rows: [
            ['`hii`, `thanks`, `how are you`, `who are you`, `help`', 'Friendly, repo-aware conversational reply (zero file dumps)'],
            ['`explain project` / `what is this about` / `architecture`', 'Overview, stack, entrypoints, and a real cross-module Unicode flow diagram'],
            ['`explain <module>` / `what is <module> about`', 'Module roles, key files, symbols, ADRs, and `[used_by] ──► ╭─ module ─╮ ──► [depends_on]` diagram'],
            ['`how to run` / `scripts` / `entrypoints`', 'Detected entry files and root manifest commands'],
            ['`where is <X>` / `who calls <X>` / `why <X>` / `recent commits`', 'Radix Trie search, `gonum` BFS blast radius, Git blame & memory notes'],
            ['Previously learned AI Q&A questions', 'Reused directly from `.cos/memory/qa/` at **0 tokens** — even if the original AI provider is discontinued'],
          ],
        },
        {
          t: 'callout',
          kind: 'note',
          title: 'NOTE',
          v: 'Common typos like `projecct` or `architecure` are tolerated automatically. For tasks requiring real code generation, debugging, refactoring, or trade-off reasoning, `cos` politely hands off to **`/ai-provider`** (incl. free-tier Gemini, OpenRouter, and Groq) or **`/mcp`** — with packed context tucked behind `Ctrl+O`.',
        },
      ],
    },
  ],
};
