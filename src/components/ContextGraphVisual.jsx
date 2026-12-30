import { useState } from 'react';

const NODES = [
  { id: 'invoice', label: 'invoice/service.go', role: 'ANCHOR', x: 230, y: 155, kept: true, tok: 420, note: 'Target implementation (full body packed)' },
  { id: 'routes', label: 'api/routes.go', role: 'CALLER', x: 95, y: 74, kept: true, tok: 140, note: 'Depth-1 caller (signature only)' },
  { id: 'types', label: 'domain/types.go', role: 'INTERFACE', x: 365, y: 74, kept: true, tok: 180, note: 'Ordered before service via TarjanSCC' },
  { id: 'adr', label: 'ADR-004 Redis', role: 'MEMORY', x: 365, y: 242, kept: true, tok: 180, note: 'Graph-linked team decision ("The Why")' },
  { id: 'test', label: 'invoice_test.go', role: 'TEST', x: 95, y: 242, kept: true, tok: 110, note: 'Impacted test suite found by BFS' },
  { id: 'noise1', label: 'mailer/smtp.go', role: 'SKIPPED', x: 70, y: 158, kept: false, tok: 2400, note: 'Unrelated module — excluded (0 tokens sent)' },
  { id: 'noise2', label: 'legacy/export.go', role: 'SKIPPED', x: 392, y: 158, kept: false, tok: 3100, note: 'Unrelated module — excluded (0 tokens sent)' },
];

const EDGES = [
  ['routes', 'invoice', true],
  ['invoice', 'types', true],
  ['invoice', 'adr', true],
  ['test', 'invoice', true],
  ['noise1', 'routes', false],
  ['noise2', 'types', false],
];

export default function ContextGraphVisual() {
  const [selected, setSelected] = useState('invoice');
  const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const active = nodeMap[selected] ?? NODES[0];

  return (
    <div className="graph-hero-card">
      <div className="graph-hero-top">
        <span className="graph-hero-label">LIVE CONTEXT GRAPH · 920 / 8,000 TOK</span>
        <span className="graph-hero-pill">84% saved</span>
      </div>

      <svg className="graph-hero-svg" viewBox="0 0 460 312" role="img" aria-label="ContextOS dependency packing graph">
        <defs>
          <pattern id="cosDots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.06)" />
          </pattern>
        </defs>
        <rect width="460" height="312" fill="url(#cosDots)" rx="12" />

        {EDGES.map(([a, b, kept]) => {
          const n1 = nodeMap[a];
          const n2 = nodeMap[b];
          return (
            <line
              key={`${a}-${b}`}
              x1={n1.x}
              y1={n1.y}
              x2={n2.x}
              y2={n2.y}
              stroke={kept ? 'rgba(0,229,122,0.55)' : 'rgba(255,255,255,0.1)'}
              strokeWidth={kept ? 1.8 : 1.1}
              strokeDasharray={kept ? undefined : '4 4'}
            />
          );
        })}

        {NODES.map((n) => {
          const isActive = n.id === active.id;
          const w = n.kept ? 128 : 112;
          const h = 42;
          return (
            <g
              key={n.id}
              transform={`translate(${n.x - w / 2}, ${n.y - h / 2})`}
              className="graph-node"
              onClick={() => setSelected(n.id)}
              onMouseEnter={() => setSelected(n.id)}
            >
              <rect
                width={w}
                height={h}
                rx="9"
                fill={
                  isActive
                    ? n.kept
                      ? '#0c2719'
                      : '#1c1917'
                    : n.kept
                      ? '#0e1411'
                      : 'rgba(18,20,22,0.72)'
                }
                stroke={
                  isActive
                    ? n.kept
                      ? '#00e57a'
                      : '#9ca3af'
                    : n.kept
                      ? 'rgba(0,229,122,0.34)'
                      : 'rgba(255,255,255,0.1)'
                }
                strokeWidth={isActive ? 1.8 : 1}
              />
              <text
                x={w / 2}
                y="16"
                textAnchor="middle"
                fill={n.kept ? '#00e57a' : '#6b7280'}
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="0.06em"
              >
                {n.role}
              </text>
              <text
                x={w / 2}
                y="31"
                textAnchor="middle"
                fill={n.kept ? '#f4f4f5' : '#71717a'}
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="graph-hero-foot">
        <span className={`graph-status-dot ${active.kept ? 'kept' : 'skip'}`} />
        <div>
          <strong>{active.label}</strong> · <span>{active.kept ? `${active.tok} tok packed` : `${active.tok} tok skipped`}</span>
          <div className="graph-hero-note">{active.note}</div>
        </div>
      </div>
    </div>
  );
}
