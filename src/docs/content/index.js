import { INTRO_GROUP, OVERVIEW_GROUP } from './intro.js';
import { WORKFLOW_GROUP } from './workflow.js';
import { AI_GROUP, MCP_GROUP } from './ai-mcp.js';
import { BRIDGE_GROUP } from './bridge.js';
import { REFERENCE_GROUP } from './reference.js';

export const DOC_GROUPS = [
  INTRO_GROUP,
  OVERVIEW_GROUP,
  WORKFLOW_GROUP,
  AI_GROUP,
  MCP_GROUP,
  BRIDGE_GROUP,
  REFERENCE_GROUP,
];

export const ALL_DOCS = DOC_GROUPS.flatMap((g) =>
  g.pages.map((p) => ({ ...p, groupId: g.id, groupLabel: g.label }))
);

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function findDoc(slug) {
  return ALL_DOCS.find((d) => d.slug === slug) ?? ALL_DOCS[0];
}

export function docToMarkdown(doc) {
  const lines = [`# ${doc.title}`, '', doc.summary, ''];
  for (const b of doc.blocks) {
    switch (b.t) {
      case 'h2':
        lines.push(`## ${b.v}`, '');
        break;
      case 'h3':
        lines.push(`### ${b.v}`, '');
        break;
      case 'p':
        lines.push(b.v, '');
        break;
      case 'code':
        lines.push(`\`\`\`${b.lang || ''}`, b.v, '```', '');
        break;
      case 'tabs':
        for (const tab of b.tabs) {
          lines.push(`**${tab.label}:**`, '', `\`\`\`${tab.lang || ''}`, tab.code, '```', '');
        }
        break;
      case 'list':
        for (const item of b.v) lines.push(`- ${item}`);
        lines.push('');
        break;
      case 'callout':
        lines.push(`> **${b.title}:** ${b.v}`, '');
        break;
      case 'table':
        lines.push(`| ${b.head.join(' | ')} |`);
        lines.push(`| ${b.head.map(() => '---').join(' | ')} |`);
        for (const row of b.rows) lines.push(`| ${row.join(' | ')} |`);
        lines.push('');
        break;
      case 'image':
        lines.push(`![${b.alt || ''}](${b.src})`, '');
        break;
      default:
        break;
    }
  }
  return lines.join('\n').trim() + '\n';
}
