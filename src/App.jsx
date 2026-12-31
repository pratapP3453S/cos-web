import { useEffect, useState } from 'react';
import {
  API_KEY_TABS,
  CORE_FEATURES,
  GUIDE_CARDS,
  INSTALL_CMD,
  INSTALL_TABS,
  LANGUAGES,
  LATEST_VERSION,
  MODES,
  REPO_SLUG,
  REPO_URL,
  buildReleaseDownloads,
  getDefaultInstallCmd,
} from './data/site.js';
import CubeHero from './components/CubeHero.jsx';
import ContextGraphVisual from './components/ContextGraphVisual.jsx';
import ScreenshotFrame from './components/ScreenshotFrame.jsx';
import ShellTabs from './components/ShellTabs.jsx';
import TerminalPreview from './components/TerminalPreview.jsx';
import DocsLayout from './docs/DocsLayout.jsx';

const VALID_ROUTES = ['home', 'features', 'architecture', 'install', 'docs'];

const NAV_ITEMS = [
  ['home', 'Home'],
  ['features', 'Features'],
  ['architecture', 'Architecture'],
  ['install', 'Install'],
  ['docs', 'Docs'],
];

function readRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (raw === 'docs' || raw.startsWith('docs/')) {
    const slug = raw.startsWith('docs/') ? raw.slice(5) : 'introduction';
    return { route: 'docs', docSlug: slug || 'introduction' };
  }
  return { route: VALID_ROUTES.includes(raw) ? raw : 'home', docSlug: 'introduction' };
}

function CopyBox({ code }) {
  const [copied, setCopied] = useState(false);
  const onCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <div className="code-box">
      <pre>{code}</pre>
      <button type="button" className="copy-mini" onClick={onCopy}>
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

function HomePage({ go }) {
  const [copied, setCopied] = useState(false);
  const [slide, setSlide] = useState(0);

  const visibleCards = [
    GUIDE_CARDS[slide % GUIDE_CARDS.length],
    GUIDE_CARDS[(slide + 1) % GUIDE_CARDS.length],
  ];

  const copyInstall = () => {
    navigator.clipboard?.writeText(getDefaultInstallCmd()).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              <span>{LATEST_VERSION} · Open-source Go CLI</span>
            </div>
            <h1 className="hero-title">
              Context for
              <br />
              developers
            </h1>
            <p className="hero-sub">
              ContextOS (<code>.cos</code>) is a local-first context engine, dependency graph, and
              team memory CLI for AI coding. Smaller prompts, fewer wrong guesses, and every change
              checked before it touches disk.
            </p>
            <div className="hero-cta">
              <button type="button" className="btn btn-primary" onClick={() => go('install')}>
                Get started →
              </button>
              <button type="button" className="btn btn-ghost" onClick={copyInstall}>
                {copied ? '✓ Copied install command' : 'Copy install command'}
              </button>
            </div>
            <div className="hero-note">
              Works with Gemini, Claude &amp; OpenAI keys — or zero keys via MCP &amp; Local mode.
            </div>
          </div>
          <CubeHero />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">One fast Go binary. Zero bloat.</h2>
              <p className="section-sub">
                Switch between views of how <code>cos</code> packs context, branches chats, and
                connects to your editor over MCP.
              </p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={() => go('docs')}>
              Read the docs →
            </button>
          </div>
          <TerminalPreview />
        </div>
      </section>

      <section className="section cream-section">
        <div className="container cream-layout">
          <div>
            <h2 className="section-title">
              Built to stay
              <br />
              simple &amp; clear
            </h2>
            <p className="section-sub">
              Start locally in seconds, understand what lives where, and keep every decision right
              inside your repository.
            </p>
            <div className="cream-controls">
              <button
                type="button"
                className="circle-btn"
                aria-label="Previous guide"
                onClick={() => setSlide((s) => (s - 1 + GUIDE_CARDS.length) % GUIDE_CARDS.length)}
              >
                ←
              </button>
              <button
                type="button"
                className="circle-btn"
                aria-label="Next guide"
                onClick={() => setSlide((s) => (s + 1) % GUIDE_CARDS.length)}
              >
                →
              </button>
            </div>
          </div>
          <div className="cream-row">
            {visibleCards.map((card) => (
              <div key={card.title} className="cream-card">
                <div>
                  <span className="cream-tag">{card.tag}</span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
                <button type="button" className="cream-cta" onClick={() => go(card.route)}>
                  {card.cta} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Real CLI previews</h2>
              <p className="section-sub">
                Actual screenshots appear here automatically once dropped into{' '}
                <code>public/screenshots/</code>.
              </p>
            </div>
          </div>
          <div className="grid-2">
            <ScreenshotFrame
              src="/screenshots/cos-shell.png"
              alt="Interactive cos shell"
              caption="3-zone Charm v2 shell with context token pill, Ctrl+O drawer, and pinned composer."
            />
            <ScreenshotFrame
              src="/screenshots/cos-graph.png"
              alt="Horizontal sub-chats & cos graph"
              caption="Branch sideways from any reply without breaking main context and inspect with cos graph."
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Three ways to use ContextOS</h2>
              <p className="section-sub">
                Every mode runs the exact same local Go engine, SQLite FTS5 index, and dependency
                graph.
              </p>
            </div>
          </div>
          <div className="grid-3">
            {MODES.map((m) => (
              <div key={m.title} className="dark-card">
                <span className="card-badge">{m.badge}</span>
                <h3>{m.title}</h3>
                <ul>
                  {m.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">12 languages out of the box</h2>
              <p className="section-sub">
                Parsed with Tree-sitter inside one Go binary — plus automatic framework and monorepo
                detection.
              </p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={() => go('features')}>
              All features →
            </button>
          </div>
          <div className="grid-4">
            {LANGUAGES.map((l) => (
              <div key={l.name} className="lang-pill">
                <strong>{l.name}</strong>
                <span>{l.fw}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function FeaturesPage({ go }) {
  return (
    <div className="container">
      <div className="page-head">
        <span className="card-badge">FEATURES</span>
        <h1 className="section-title">Everything AI coding usually misses</h1>
        <p className="section-sub">
          Just like <code>.git</code> manages code revisions, <code>.cos</code> manages code
          context, dependency graphs, team decisions, and patch safety.
        </p>
      </div>
      <div className="grid-2" style={{ paddingBottom: 40 }}>
        {CORE_FEATURES.map((f) => (
          <div key={f.num} className="dark-card">
            <span className="card-badge">{f.num}</span>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <div className="card-meta">{f.meta}</div>
          </div>
        ))}
      </div>
      <div className="grid-2" style={{ paddingBottom: 56 }}>
        <ScreenshotFrame
          src="/screenshots/cos-lanes.png"
          alt="Parallel /lanes comparison"
          caption="WebStorm-style 3-pane diff view comparing Left and Right model lanes with live verify."
        />
        <ScreenshotFrame
          src="/screenshots/cos-commit-modal.png"
          alt="/save-point commit modal"
          caption="Checkbox staging modal with secret filtering and auto-captured session intents."
        />
      </div>
      <section className="section">
        <div className="section-head">
          <div>
            <h2 className="section-title">Ready to try it on a real repo?</h2>
            <p className="section-sub">
              Install ContextOS in one command and run <code>cos init</code> inside any project.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => go('install')}>
            Go to Install →
          </button>
        </div>
      </section>
    </div>
  );
}

function ArchitecturePage() {
  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <div className="page-head">
        <span className="card-badge">ARCHITECTURE</span>
        <h1 className="section-title">90% local. 10% AI.</h1>
        <p className="section-sub">
          Parsing, hashing, searching, graph traversals, and LLM Wiki updates run locally on your
          CPU at zero token cost.
        </p>
      </div>

      <div className="arch-diagram">
        <svg viewBox="0 0 920 180" role="img" aria-label="ContextOS flow">
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#00e57a" />
            </marker>
          </defs>
          {[
            { x: 16, title: '1. cos CLI', sub: 'Cobra + Charm v2' },
            { x: 196, title: '2. Local Engine', sub: 'Tree-sitter + xxHash' },
            { x: 376, title: '3. Graph & Wiki', sub: 'gonum + .cos/wiki/' },
            { x: 556, title: '4. Token Packer', sub: 'Knapsack + FTS5' },
            { x: 736, title: '5. AI & Verify', sub: 'API/MCP + diff gate' },
          ].map((box, i) => (
            <g key={box.title}>
              <rect
                x={box.x}
                y={44}
                width={160}
                height={88}
                rx="14"
                fill="#0b0f0d"
                stroke="rgba(0,229,122,0.28)"
              />
              <text
                x={box.x + 80}
                y={82}
                textAnchor="middle"
                fill="#f3f5f4"
                fontSize="14"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                {box.title}
              </text>
              <text
                x={box.x + 80}
                y={106}
                textAnchor="middle"
                fill="#98a29d"
                fontSize="12"
                fontFamily="JetBrains Mono, monospace"
              >
                {box.sub}
              </text>
              {i < 4 && (
                <line
                  x1={box.x + 162}
                  y1={88}
                  x2={box.x + 178}
                  y2={88}
                  stroke="#00e57a"
                  strokeWidth="2"
                  markerEnd="url(#arrow)"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div>
          <h3 style={{ marginTop: 0 }}>Inside the .cos/ folder</h3>
          <pre className="folder-pre">{`my-project/
├── .git/
├── AGENTS.md / CLAUDE.md   # 5-line routing rules
├── context/                # Optional human wiki (never modified)
└── .cos/
    ├── config.toml         # Budget, theme, max_reverify (no keys)
    ├── sitemap.json        # Architecture, workspaces & role map
    ├── index.db            # Local SQLite + FTS5 + chat history
    ├── cache/              # Hashes, pending intents & temp images
    ├── wiki/               # Auto-synced 0-token LLM Wiki
    │   ├── README.md
    │   ├── NOW.md          # Active session handoff state
    │   ├── file-map.md
    │   ├── dependencies.md
    │   └── modules/*.md
    └── memory/             # Git-shared ADRs & commit "why" notes
        ├── decisions/
        └── commits/{SHA}.md`}</pre>
        </div>
        <div className="dark-card">
          <span className="card-badge">WHY GRAPH &gt; BLIND RAG</span>
          <h3>Structure beats random chunks</h3>
          <ul>
            <li>Complete symbols &amp; signatures instead of cut-off 500-token chunks.</li>
            <li>BFS blast radius pulls direct callers, interfaces, and test suites.</li>
            <li>Cycle-safe topological sort orders types before implementations.</li>
            <li>Branch-aware SQLite tables stop stale cross-branch context.</li>
            <li>Existing <code>context/</code> docs are imported into FTS5 automatically.</li>
          </ul>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <ContextGraphVisual />
        <ScreenshotFrame
          src="/screenshots/cos-mcp.png"
          alt="cos mcp inside host editors"
          caption="Warm in-memory Go MCP server exposing 12 local tools + 4 slash prompts to Antigravity, Claude Code, and Cursor."
        />
      </div>
    </div>
  );
}

function InstallPage() {
  const [tag, setTag] = useState(LATEST_VERSION);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/repos/${REPO_SLUG}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.tag_name) setTag(data.tag_name);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const downloads = buildReleaseDownloads(tag);

  return (
    <div className="container" style={{ paddingBottom: 64 }}>
      <div className="page-head">
        <span className="card-badge">INSTALL · {tag}</span>
        <h1 className="section-title">Up and running in a minute</h1>
        <p className="section-sub">
          Pick whichever way you prefer — one-line global installer, direct <code>.zip</code> /{' '}
          <code>.tar.gz</code> download (no Go or <code>gcc</code> needed), or build from source.
        </p>
      </div>

      <div className="dark-card" style={{ marginBottom: 18 }}>
        <span className="card-badge">OPTION 1 · ONE-LINE GLOBAL INSTALL (RECOMMENDED)</span>
        <h3>Pick your terminal (no Go or gcc needed)</h3>
        <ShellTabs tabs={INSTALL_TABS} />
      </div>

      <div className="dark-card" style={{ marginBottom: 18 }}>
        <span className="card-badge">OPTION 2 · DIRECT BINARY DOWNLOADS ({tag})</span>
        <h3>Download .zip / .tar.gz manually (no scripts)</h3>
        <div className="grid-3" style={{ marginTop: 14 }}>
          {downloads.map((d) => (
            <div
              key={d.file}
              style={{
                background: '#080b09',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: 12,
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div>
                <strong style={{ fontSize: 15 }}>{d.os}</strong>
                <div style={{ fontSize: 12, color: 'var(--subtle)', fontFamily: 'var(--mono)' }}>
                  {d.arch}
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--mono)', wordBreak: 'break-all' }}>
                {d.file}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--subtle)', lineHeight: 1.5, flex: 1 }}>
                {d.hint}
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href={d.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                  style={{ padding: '7px 14px', fontSize: 12.5 }}
                >
                  Download ↓
                </a>
                <a
                  href={d.shaUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#00e57a', fontSize: 12.5, fontFamily: 'var(--mono)' }}
                >
                  SHA256 ↗
                </a>
              </div>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 14 }}>
          Looking for older versions or release notes? Browse{' '}
          <a href={`${REPO_URL}/releases`} target="_blank" rel="noreferrer" style={{ color: '#00e57a' }}>
            All GitHub Releases ↗
          </a>
          .
        </p>
      </div>

      <div className="dark-card" style={{ marginBottom: 18 }}>
        <span className="card-badge">OPTION 3 · BUILD FROM SOURCE (GO DEVELOPERS)</span>
        <h3>Go 1.26+ &amp; gcc required (also for Intel Mac / Linux arm64)</h3>
        <CopyBox code={INSTALL_CMD} />
        <p style={{ marginTop: 8 }}>
          Source builds compile 12 Tree-sitter grammars via CGO (<code>CGO_ENABLED=1</code>).
        </p>
      </div>

      <div className="dark-card" style={{ marginBottom: 18 }}>
        <span className="card-badge">STEP 2 · VERIFY &amp; INITIALIZE</span>
        <h3>Check it works and initialize any code repo</h3>
        <CopyBox code={`cos --help\ncd your-project\ncos init\ncos`} />
      </div>

      <div className="grid-2">
        <div className="dark-card">
          <span className="card-badge">OPTION A · MCP (NO KEY)</span>
          <h3>Connect Antigravity, Claude Code &amp; Cursor</h3>
          <CopyBox code={`cos mcp install --global`} />
          <p>Install once — auto-activates only in <code>.cos/</code> repos, zero API key.</p>
        </div>
        <div className="dark-card">
          <span className="card-badge">OPTION B · API KEY</span>
          <h3>Use inside the cos interactive shell</h3>
          <ShellTabs tabs={API_KEY_TABS} />
          <p style={{ marginTop: 10 }}>
            Or add multiple named keys safely to your OS keyring via <code>/ai-provider</code>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [nav, setNav] = useState(readRoute);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setNav(readRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const go = (next) => {
    setMenuOpen(false);
    if (next === 'docs') {
      window.location.hash = '#/docs/introduction';
      setNav({ route: 'docs', docSlug: 'introduction' });
    } else {
      window.location.hash = next === 'home' ? '' : `#/${next}`;
      setNav({ route: next, docSlug: 'introduction' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goDoc = (slug) => {
    setMenuOpen(false);
    window.location.hash = `#/docs/${slug}`;
    setNav({ route: 'docs', docSlug: slug });
  };

  if (nav.route === 'docs') {
    return <DocsLayout slug={nav.docSlug} goHome={() => go('home')} goDoc={goDoc} />;
  }

  const route = nav.route;

  return (
    <div className="app">
      <header className="nav">
        <div className="container nav-inner">
          <button type="button" className="brand" onClick={() => go('home')}>
            <img src="/logo.png" alt="ContextOS logo" className="brand-logo" />
            <span>ContextOS</span>
          </button>
          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`nav-link ${route === id ? 'active' : ''}`}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}
          </nav>
          <div className="nav-actions">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="nav-link">
              GitHub ↗
            </a>
            <button type="button" className="btn btn-primary" onClick={() => go('install')}>
              Get started
            </button>
          </div>
          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_ITEMS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`nav-link ${route === id ? 'active' : ''}`}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="nav-link">
            GitHub ↗
          </a>
          <button
            type="button"
            className="btn btn-primary"
            style={{ marginTop: 8, width: '100%' }}
            onClick={() => go('install')}
          >
            Get started →
          </button>
        </div>
      )}

      <main>
        {route === 'home' && <HomePage go={go} />}
        {route === 'features' && <FeaturesPage go={go} />}
        {route === 'architecture' && <ArchitecturePage />}
        {route === 'install' && <InstallPage />}
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>ContextOS (.cos) · Built in Go · Open Source</span>
          <div className="footer-links">
            <button type="button" onClick={() => go('features')}>Features</button>
            <button type="button" onClick={() => go('architecture')}>Architecture</button>
            <button type="button" onClick={() => go('install')}>Install</button>
            <button type="button" onClick={() => go('docs')}>Docs</button>
            <a href={REPO_URL} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
