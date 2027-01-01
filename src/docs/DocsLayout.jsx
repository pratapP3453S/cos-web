import { useEffect, useMemo, useState } from 'react';
import { ALL_DOCS, DOC_GROUPS, docToMarkdown, findDoc, slugify } from './content/index.js';
import { REPO_URL } from '../data/site.js';
import ScreenshotFrame from '../components/ScreenshotFrame.jsx';
import './docs.css';

const DOWNLOAD_FILE_RE = /\.(md|zip|tar\.gz|sha256|json)$/i;

function isDownloadPath(href) {
  return href.startsWith('/') && DOWNLOAD_FILE_RE.test(href);
}

function fileNameFromPath(href) {
  const clean = href.split(/[?#]/)[0];
  return clean.slice(clean.lastIndexOf('/') + 1) || undefined;
}

// Renders inline **bold**, `code`, and [label](url) links (https://, http://, or /local) safely without dangerouslySetInnerHTML.
function RichText({ text }) {
  const parts = [];
  const re = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|\/)[^)\s]+\)|`[^`]+`)/g;
  let last = 0;
  let m;
  let idx = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) {
      parts.push(
        <strong key={idx++}>
          <RichText text={tok.slice(2, -2)} />
        </strong>
      );
    } else if (tok.startsWith('`')) {
      parts.push(
        <code key={idx++} className="docs-inline-code">
          {tok.slice(1, -1)}
        </code>
      );
    } else {
      const lm = tok.match(/^\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)$/);
      if (lm) {
        const href = lm[2];
        const isExternal = /^https?:\/\//i.test(href);
        const forceDownload = isDownloadPath(href);
        parts.push(
          <a
            key={idx++}
            href={href}
            className="docs-link"
            {...(forceDownload
              ? { download: fileNameFromPath(href) }
              : isExternal
                ? { target: '_blank', rel: 'noreferrer' }
                : {})}
          >
            <RichText text={lm[1]} />
          </a>
        );
      } else {
        parts.push(tok);
      }
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function docSearchText(d) {
  const chunks = [d.title, d.summary, d.groupLabel];
  for (const b of d.blocks || []) {
    if (typeof b.v === 'string') chunks.push(b.v);
    else if (Array.isArray(b.v)) chunks.push(...b.v.map(String));
    if (b.title) chunks.push(b.title);
    if (Array.isArray(b.head)) chunks.push(...b.head.map(String));
    if (Array.isArray(b.rows)) {
      for (const row of b.rows) {
        if (Array.isArray(row)) chunks.push(...row.map(String));
      }
    }
    if (Array.isArray(b.tabs)) {
      for (const tab of b.tabs) {
        if (tab.label) chunks.push(tab.label);
        if (tab.code) chunks.push(tab.code);
        if (tab.note) chunks.push(tab.note);
      }
    }
    if (b.alt) chunks.push(b.alt);
    if (b.caption) chunks.push(b.caption);
  }
  return chunks.join(' ').toLowerCase();
}

function CodeBlock({ lang, code }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="docs-code">
      <div className="docs-code-head">
        <span>{lang || 'text'}</span>
        <button type="button" className="docs-code-copy" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>{code}</pre>
    </div>
  );
}

function TabbedCodeBlock({ tabs }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const cur = tabs[active] ?? tabs[0];
  if (!cur) return null;
  const copy = () => {
    navigator.clipboard?.writeText(cur.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };
  return (
    <div className="docs-code">
      <div className="docs-code-head">
        <div className="docs-code-tabs" role="tablist">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`docs-code-tab ${i === active ? 'active' : ''}`}
              onClick={() => {
                setActive(i);
                setCopied(false);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="docs-code-copy" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>{cur.code}</pre>
      {cur.note && <div className="docs-code-note">{cur.note}</div>}
    </div>
  );
}

export default function DocsLayout({ slug, goHome, goDoc }) {
  const doc = findDoc(slug);
  const [light, setLight] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedMd, setCopiedMd] = useState(false);
  const [openGroups, setOpenGroups] = useState(() => ({
    [DOC_GROUPS[0].id]: true,
    ...(doc.groupId !== DOC_GROUPS[0].id ? { [doc.groupId]: true } : {}),
  }));

  const searchIndex = useMemo(
    () => ALL_DOCS.map((d) => ({ doc: d, text: docSearchText(d) })),
    []
  );

  const headings = useMemo(
    () => doc.blocks.filter((b) => b.t === 'h2').map((b) => ({ text: b.v, id: slugify(b.v) })),
    [doc]
  );

  const curIdx = ALL_DOCS.findIndex((d) => d.slug === doc.slug);
  const prevDoc = curIdx > 0 ? ALL_DOCS[curIdx - 1] : null;
  const nextDoc = curIdx >= 0 && curIdx < ALL_DOCS.length - 1 ? ALL_DOCS[curIdx + 1] : null;

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_DOCS.slice(0, 10);
    const terms = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((entry) => terms.every((t) => entry.text.includes(t)))
      .map((entry) => entry.doc);
  }, [query, searchIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  useEffect(() => {
    setMobileTocOpen(false);
    setOpenGroups((prev) => (prev[doc.groupId] ? prev : { ...prev, [doc.groupId]: true }));
  }, [doc.slug, doc.groupId]);

  const copyMarkdown = () => {
    navigator.clipboard?.writeText(docToMarkdown(doc)).catch(() => {});
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 1600);
  };

  const openPage = (s) => {
    setSidebarOpen(false);
    setSearchOpen(false);
    setQuery('');
    goDoc(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGroup = (id) => setOpenGroups((g) => ({ ...g, [id]: !g[id] }));

  return (
    <div className={`docs-shell ${light ? 'light' : ''}`}>
      <header className="docs-topbar">
        <div className="docs-top-left">
          <button
            type="button"
            className="docs-menu-btn"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={sidebarOpen}
          >
            {sidebarOpen ? '✕' : '☰'}
          </button>
          <button type="button" className="docs-brand" onClick={goHome}>
            <img src="/logo.png" alt="ContextOS logo" className="docs-brand-logo" />
            <span>ContextOS Docs</span>
          </button>
        </div>

        <button type="button" className="docs-search-btn" onClick={() => setSearchOpen(true)} aria-label="Search docs">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
            <span className="docs-search-label">Search docs…</span>
          </span>
          <span className="docs-kbd">Ctrl K</span>
        </button>

        <div className="docs-top-right">
          <button type="button" className="docs-top-link" onClick={goHome}>
            Home
          </button>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="docs-top-link">
            GitHub ↗
          </a>
          <button type="button" className="docs-theme-btn" onClick={() => setLight((v) => !v)}>
            {light ? 'Dark' : 'Light'}
          </button>
        </div>
      </header>

      <div className="docs-grid">
        <aside className={`docs-sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="docs-sidebar-mobile-links">
            <button type="button" onClick={() => { setSidebarOpen(false); goHome(); }}>
              ← Home
            </button>
            <a href={REPO_URL} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          {DOC_GROUPS.map((g) => {
            const isOpen = !!openGroups[g.id];
            const hasActive = g.id === doc.groupId;
            return (
              <div key={g.id} className="docs-group">
                <button
                  type="button"
                  className={`docs-group-btn ${hasActive ? 'active' : ''}`}
                  aria-expanded={isOpen}
                  onClick={() => toggleGroup(g.id)}
                >
                  <span>{g.label}</span>
                  <span>{isOpen ? '▾' : '▸'}</span>
                </button>
                {isOpen && (
                  <div className="docs-group-items">
                    {g.pages.map((p) => (
                      <button
                        key={p.slug}
                        type="button"
                        className={`docs-nav-item ${p.slug === doc.slug ? 'active' : ''}`}
                        onClick={() => openPage(p.slug)}
                      >
                        {p.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </aside>

        <article className="docs-main">
          <div className="docs-head">
            <div>
              <div className="docs-kicker">{doc.groupLabel}</div>
              <h1 className="docs-h1">{doc.title}</h1>
            </div>
            <button type="button" className="docs-copy-md" onClick={copyMarkdown}>
              {copiedMd ? '✓ Copied markdown' : 'Copy markdown'}
            </button>
          </div>

          {headings.length > 0 && (
            <div className="docs-mobile-toc">
              <button
                type="button"
                className="docs-mobile-toc-btn"
                aria-expanded={mobileTocOpen}
                onClick={() => setMobileTocOpen((v) => !v)}
              >
                <span>On this page</span>
                <span>{mobileTocOpen ? '▴' : '▾'}</span>
              </button>
              {mobileTocOpen && (
                <div className="docs-mobile-toc-list">
                  {headings.map((h) => (
                    <a
                      key={h.id}
                      href={`#docs/${doc.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileTocOpen(false);
                        document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      {h.text}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {doc.blocks.map((b, i) => {
            switch (b.t) {
              case 'h2':
                return (
                  <h2 key={i} id={slugify(b.v)} className="docs-h2">
                    {b.v}
                  </h2>
                );
              case 'h3':
                return (
                  <h3 key={i} className="docs-h3">
                    {b.v}
                  </h3>
                );
              case 'p':
                return (
                  <p key={i} className="docs-p">
                    <RichText text={b.v} />
                  </p>
                );
              case 'list':
                return (
                  <ul key={i} className="docs-list">
                    {b.v.map((item, j) => (
                      <li key={j}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                );
              case 'code':
                return <CodeBlock key={i} lang={b.lang} code={b.v} />;
              case 'tabs':
                return <TabbedCodeBlock key={i} tabs={b.tabs} />;
              case 'callout':
                return (
                  <div key={i} className={`docs-callout ${b.kind || 'hint'}`}>
                    <div className="docs-callout-title">{b.title}</div>
                    <div>
                      <RichText text={b.v} />
                    </div>
                  </div>
                );
              case 'table':
                return (
                  <div key={i} className="docs-table-wrap">
                    <table className="docs-table">
                      <thead>
                        <tr>
                          {b.head.map((h) => (
                            <th key={h}>{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => (
                              <td key={ci}>
                                <RichText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              case 'image':
                return <ScreenshotFrame key={i} src={b.src} alt={b.alt} caption={b.caption} />;
              default:
                return null;
            }
          })}

          <div className="docs-pager">
            {prevDoc ? (
              <button type="button" className="docs-pager-btn" onClick={() => openPage(prevDoc.slug)}>
                <span className="docs-pager-label">← Previous</span>
                <span className="docs-pager-title">{prevDoc.title}</span>
              </button>
            ) : (
              <div />
            )}
            {nextDoc ? (
              <button type="button" className="docs-pager-btn next" onClick={() => openPage(nextDoc.slug)}>
                <span className="docs-pager-label">Next →</span>
                <span className="docs-pager-title">{nextDoc.title}</span>
              </button>
            ) : (
              <div />
            )}
          </div>
        </article>

        <aside className="docs-toc">
          <p className="docs-toc-title">On this page</p>
          {headings.length === 0 ? (
            <span className="docs-toc-link">{doc.title}</span>
          ) : (
            headings.map((h) => (
              <a
                key={h.id}
                href={`#docs/${doc.slug}`}
                className="docs-toc-link"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {h.text}
              </a>
            ))
          )}
        </aside>
      </div>

      {searchOpen && (
        <div className="docs-modal-backdrop" onClick={() => setSearchOpen(false)}>
          <div className="docs-modal" onClick={(e) => e.stopPropagation()}>
            <input
              autoFocus
              className="docs-modal-input"
              placeholder="Search ContextOS docs…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hits[0]) {
                  e.preventDefault();
                  openPage(hits[0].slug);
                }
              }}
            />
            <div className="docs-modal-results">
              {hits.length === 0 ? (
                <div style={{ padding: 14, color: 'var(--doc-subtle)', fontSize: 13 }}>No matches found.</div>
              ) : (
                hits.map((h) => (
                  <button key={h.slug} type="button" className="docs-search-hit" onClick={() => openPage(h.slug)}>
                    <strong>{h.title}</strong>
                    <small>
                      {h.groupLabel} — {h.summary}
                    </small>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
