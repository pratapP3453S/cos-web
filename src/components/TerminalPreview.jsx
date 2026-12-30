import { useState } from 'react';
import { TERMINAL_TABS } from '../data/site.js';

export default function TerminalPreview() {
  const [active, setActive] = useState(TERMINAL_TABS[0].id);
  const current = TERMINAL_TABS.find((t) => t.id === active) ?? TERMINAL_TABS[0];

  return (
    <div className="term-card">
      <div className="term-bar">
        <div className="term-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="term-tabs" role="tablist" aria-label="ContextOS CLI preview">
          {TERMINAL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              className={`term-tab ${active === tab.id ? 'active' : ''}`}
              onClick={() => setActive(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="term-body">
        {current.lines.map((line, i) => (
          <div key={i} className={`term-line term-${line.kind}`}>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}
