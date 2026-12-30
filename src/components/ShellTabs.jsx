import { useState } from 'react';

/**
 * Clean tabbed command switcher (PowerShell, CMD, Linux, macOS, etc.)
 * with one-click copy, matching the site's dark + emerald terminal theme.
 */
export default function ShellTabs({ tabs }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const cur = tabs[active] ?? tabs[0];
  if (!cur) return null;

  const onCopy = () => {
    navigator.clipboard?.writeText(cur.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="shell-tabs">
      <div className="shell-tabs-bar" role="tablist">
        <div className="shell-tabs-list">
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`term-tab ${i === active ? 'active' : ''}`}
              onClick={() => {
                setActive(i);
                setCopied(false);
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="copy-mini" onClick={onCopy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <div className="shell-tabs-body">
        <pre>{cur.code}</pre>
        {cur.note && <div className="shell-tabs-note">{cur.note}</div>}
      </div>
    </div>
  );
}
