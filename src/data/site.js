export const REPO_URL = 'https://github.com/pratapP3453S/contextos';
export const REPO_SLUG = 'pratapP3453S/contextos';
export const LATEST_VERSION = 'v0.1.14'; // Fallback tag if GitHub API is rate-limited; Install page auto-checks latest.
export const EXTENSION_ZIP_URL = 'https://github.com/pratapP3453S/cos-extensions/releases/latest/download/cos-bridge.zip';
export const OPENAPI_URL = '/openapi.json';

// Auto-uses whatever domain serves cos-web (Vercel preview, prod, or a future custom domain).
// Only change this fallback string if you ever pre-render/SSR outside a browser.
export const SITE_URL =
  typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : 'https://github.com/pratapP3453S/contextos';

export const INSTALL_PS1_CMD = `irm ${SITE_URL}/install.ps1 | iex`;
export const INSTALL_CMD_WIN = `powershell -NoProfile -ExecutionPolicy Bypass -Command "irm ${SITE_URL}/install.ps1 | iex"`;
export const INSTALL_SH_CMD = `curl -fsSL ${SITE_URL}/install.sh | bash`;
export const INSTALL_CMD = 'go install github.com/pratapP3453S/contextos/cmd/cos@latest';

export const INSTALL_TABS = [
  {
    label: 'PowerShell',
    lang: 'powershell',
    code: INSTALL_PS1_CMD,
    note: 'Installs to %LOCALAPPDATA%\\cos\\bin\\cos.exe, checks SHA256, and adds it to your User PATH. Open a new terminal afterwards.',
  },
  {
    label: 'CMD',
    lang: 'bat',
    code: INSTALL_CMD_WIN,
    note: 'Runs the same Windows installer from Command Prompt, adds cos.exe to PATH, and checks SHA256.',
  },
  {
    label: 'Linux',
    lang: 'bash',
    code: INSTALL_SH_CMD,
    note: 'x64 (amd64). Installs to ~/.local/bin/cos, checks SHA256, and marks it executable.',
  },
  {
    label: 'macOS',
    lang: 'bash',
    code: INSTALL_SH_CMD,
    note: 'Apple Silicon (arm64). Installs to ~/.local/bin/cos. Intel Macs should use go install below.',
  },
];

export const API_KEY_TABS = [
  {
    label: 'PowerShell',
    lang: 'powershell',
    code: '# Free-tier keys (no credit card required):\n$env:GEMINI_API_KEY="your-key"\n$env:OPENROUTER_API_KEY="your-key"\n$env:GROQ_API_KEY="your-key"\n\n# Paid providers:\n$env:ANTHROPIC_API_KEY="your-key"\n$env:OPENAI_API_KEY="your-key"',
  },
  {
    label: 'CMD',
    lang: 'bat',
    code: 'set GEMINI_API_KEY=your-key\nset OPENROUTER_API_KEY=your-key\nset GROQ_API_KEY=your-key\nset ANTHROPIC_API_KEY=your-key\nset OPENAI_API_KEY=your-key',
  },
  {
    label: 'Linux',
    lang: 'bash',
    code: 'export GEMINI_API_KEY="your-key"\nexport OPENROUTER_API_KEY="your-key"\nexport GROQ_API_KEY="your-key"\nexport ANTHROPIC_API_KEY="your-key"\nexport OPENAI_API_KEY="your-key"',
  },
  {
    label: 'macOS',
    lang: 'bash',
    code: 'export GEMINI_API_KEY="your-key"\nexport OPENROUTER_API_KEY="your-key"\nexport GROQ_API_KEY="your-key"\nexport ANTHROPIC_API_KEY="your-key"\nexport OPENAI_API_KEY="your-key"',
  },
];

export function buildReleaseDownloads(tag = LATEST_VERSION) {
  const base = `${REPO_URL}/releases/download/${tag}`;
  return [
    {
      os: 'Windows',
      arch: 'x64 (amd64)',
      file: `cos_${tag}_windows_amd64.zip`,
      url: `${base}/cos_${tag}_windows_amd64.zip`,
      shaUrl: `${base}/cos_${tag}_windows_amd64.sha256`,
      hint: 'Unzip cos.exe into a folder on your PATH (e.g. C:\\Tools\\cos) and open a new terminal.',
    },
    {
      os: 'macOS',
      arch: 'Apple Silicon (arm64)',
      file: `cos_${tag}_darwin_arm64.tar.gz`,
      url: `${base}/cos_${tag}_darwin_arm64.tar.gz`,
      shaUrl: `${base}/cos_${tag}_darwin_arm64.sha256`,
      hint: 'tar -xzf <file> && mv cos /usr/local/bin/ && chmod +x /usr/local/bin/cos',
    },
    {
      os: 'Linux',
      arch: 'x64 (amd64)',
      file: `cos_${tag}_linux_amd64.tar.gz`,
      url: `${base}/cos_${tag}_linux_amd64.tar.gz`,
      shaUrl: `${base}/cos_${tag}_linux_amd64.sha256`,
      hint: 'tar -xzf <file> && mv cos ~/.local/bin/ && chmod +x ~/.local/bin/cos',
    },
  ];
}

export function getDefaultInstallCmd() {
  if (typeof navigator !== 'undefined' && /win/i.test(navigator.userAgent || '')) {
    return INSTALL_PS1_CMD;
  }
  return INSTALL_SH_CMD;
}

export const LANGUAGES = [
  { name: 'Go', fw: 'Gin · Fiber · Echo · Chi' },
  { name: 'TypeScript', fw: 'Next.js · NestJS · Angular · React' },
  { name: 'JavaScript', fw: 'Node.js · Express · Vue · Vite' },
  { name: 'Python', fw: 'Django · FastAPI · Flask · PyTorch' },
  { name: 'Java', fw: 'Spring Boot · Quarkus · Micronaut' },
  { name: 'C#', fw: 'ASP.NET Core · Unity' },
  { name: 'Rust', fw: 'Axum · Actix Web · Tokio' },
  { name: 'C', fw: 'Embedded · Systems' },
  { name: 'C++', fw: 'Qt · Unreal · Systems' },
  { name: 'PHP', fw: 'Laravel · Symfony' },
  { name: 'Ruby', fw: 'Ruby on Rails' },
  { name: 'Kotlin', fw: 'Android · Ktor · Spring Boot' },
];

export const GUIDE_CARDS = [
  {
    tag: 'QUICK START',
    title: 'Initialize ContextOS',
    desc: 'Drop .cos/ inside any real code repo like .git. Scans your code locally with zero AI tokens.',
    cta: 'Install guide',
    route: 'install',
  },
  {
    tag: 'ARCHITECTURE',
    title: '90/10 Local-First Engine',
    desc: 'Tree-sitter, Radix Trie, SQLite FTS5, and gonum dependency graphs run locally in milliseconds.',
    cta: 'Explore architecture',
    route: 'architecture',
  },
  {
    tag: 'MCP & AI KEYS',
    title: 'Use Any AI Safely',
    desc: 'Bring your own API key in the cos CLI, or connect Antigravity, Claude Code, and Cursor via MCP.',
    cta: 'See all features',
    route: 'features',
  },
  {
    tag: 'LLM WIKI',
    title: 'Auto-Synced .cos/wiki/',
    desc: 'Detects monorepos, DDD, and MVC layouts, keeps NOW.md handoffs fresh, imports context/ docs, and updates on sync and commit.',
    cta: 'Preview docs',
    route: 'docs',
  },
];

export const CORE_FEATURES = [
  {
    num: '01',
    title: 'Structural Context Packing',
    body: 'Replaces blind 500-token chunks with Tree-sitter syntax trees, BFS blast radius, topological sorting, and greedy knapsack budgeting.',
    meta: 'Tree-sitter · gonum · tiktoken-go',
  },
  {
    num: '02',
    title: 'Institutional Memory ("The Why")',
    body: 'git blame only shows who changed a line. cos stores commit intent notes and ADRs right in .cos/memory/ so teams keep the reason.',
    meta: 'cos commit · cos push · cos why',
  },
  {
    num: '03',
    title: 'Horizontal Sub-Chats & Graph',
    body: 'Branch sideways from any section of a reply into an isolated sub-chat, nest freely, and inspect everything with a git-style cos graph.',
    meta: '/branch · /back · /threads · cos graph',
  },
  {
    num: '04',
    title: 'Multi-Key Vault & Orchestrator',
    body: 'Store named keys securely in your OS keyring, assign models to plan, implement, review, and quick roles, and compare lanes side by side.',
    meta: 'OS Keyring · /ai-provider · /lanes',
  },
  {
    num: '05',
    title: 'Guardrails Before Disk Writes',
    body: 'Every proposed patch runs syntax, local import, optional type-check, and Markdown link checks in memory before a single file changes.',
    meta: 'cos verify · max_reverify · ConfirmModal',
  },
  {
    num: '06',
    title: 'Zero-Token LLM Wiki Sync',
    body: 'Detects DDD, Clean, MVC, and monorepos up to depth 2, imports context/ docs untouched, and stores conflict-safe content-addressed summary shards.',
    meta: '.cos/wiki/summaries/<slug>-<hash>.json · FTS5',
  },
  {
    num: '07',
    title: 'Universal AI Context Bridge',
    body: 'Use the Chrome/Edge extension (v0.2.1) across 9 built-in + custom AI sites with Direct (Native), HTTP Bridge, Remote GitHub mode, and safe PR apply.',
    meta: 'cos bridge · MV3 Extension · vscode.dev · OpenAPI',
  },
  {
    num: '08',
    title: 'Contract-First & Negative Memory',
    body: 'Pins interfaces, schemas, and public types in signature mode first, boosts recent-diff matches in-tier, and surfaces [AVOID] reverted-commit lessons.',
    meta: 'contracts · recency boost · git reverts',
  },
];

export const MODES = [
  {
    badge: 'API KEY MODE',
    title: 'Full cos CLI Control',
    points: [
      'cos owns the chat UI, history, and diff review',
      'Stateless requests keep prompts tiny on long chats',
      'Grace bar + Ctrl+E edit, Ctrl+V images, Ctrl+O drawer',
      'Multi-key Orchestrator & 3-pane parallel /lanes',
    ],
  },
  {
    badge: 'MCP MODE',
    title: 'Zero Key · Zero Ban Risk',
    points: [
      'Install once globally — auto-activates only where .cos/ exists',
      '12 local tools + 4 / prompts: map, blast radius, why, wiki, handoff, web chats, verify',
      'Warm in-memory Go engine over stdio JSON-RPC (no raw code bloat)',
      'Auto-adds 5-line AGENTS.md / CLAUDE.md routing block',
    ],
  },
  {
    badge: 'LOCAL-ONLY MODE',
    title: 'Useful With No AI At All',
    points: [
      'Answers where, find, who calls, what breaks, and why',
      'Builds structured Local Context Briefs with token bars',
      'Smart git commit, push, secret filter & patch verify',
      '100% offline — zero network calls required',
    ],
  },
];

export const TERMINAL_TABS = [
  {
    id: 'ask',
    label: 'Context Packing',
    lines: [
      { kind: 'cmd', text: '❯ add rate limiting to the invoice endpoint' },
      { kind: 'dim', text: '◐ Reading AST · internal/invoice/service.go · 4/12 files' },
      { kind: 'ok', text: '▸ Worked 3.8s · 4 items · 920 tok (84% saved vs raw files)' },
      { kind: 'out', text: 'Reused Redis limiter middleware (ADR-004) and guarded burst == 0.' },
      { kind: 'pass', text: 'Patch check: PASS · syntax ok · imports ok · [a] Apply  [r] Reject' },
    ],
  },
  {
    id: 'graph',
    label: 'cos graph',
    lines: [
      { kind: 'cmd', text: '$ cos graph' },
      { kind: 'out', text: '* 01JQ7A (main) Add rate limiting to invoices · 6m · 3.1k tok' },
      { kind: 'dim', text: '|\\' },
      { kind: 'ok', text: '| * 01JQ7B [TarjanSCC] What is TarjanSCC? · 3m · quick · 480 tok' },
      { kind: 'dim', text: '|/|' },
      { kind: 'out', text: '| * 01JQ7C [Redis] Token bucket vs sliding window · 1m · 210 tok' },
      { kind: 'dim', text: '|/' },
      { kind: 'out', text: '* 01JQ6Z (main) Fix JWT expiry bug · 4m · 1.8k tok' },
    ],
  },
  {
    id: 'mcp',
    label: 'cos mcp install',
    lines: [
      { kind: 'cmd', text: '$ cos mcp install --global' },
      { kind: 'ok', text: '✓ Antigravity  ~/.gemini/antigravity/mcp_config.json' },
      { kind: 'ok', text: '✓ Claude Code  ~/.claude.json' },
      { kind: 'ok', text: '✓ Cursor       ~/.cursor/mcp.json' },
      { kind: 'dim', text: 'Auto-activates in any .cos/ repo · stays passive elsewhere' },
      { kind: 'dim', text: '11 tools: context, blast_radius, why, search, verify_patch, status,' },
      { kind: 'dim', text: '          wiki, save_decision, save_wiki_summary, save_wiki_page, handoff' },
    ],
  },
];
