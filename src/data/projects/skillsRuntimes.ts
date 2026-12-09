import type { LocalizedText } from '@/types/workspace';
import type { AgentRuntimeConfig } from './types';

export const SUPPORTED_AGENT_CONFIGS: AgentRuntimeConfig[] = [
  {
    id: 'claude',
    label: 'Claude Code',
    globalPath: '~/.claude/skills/<skill>',
    localPath: '.claude/skills/<skill>',
  },
  {
    id: 'antigravity',
    label: 'Antigravity',
    globalPath: '~/.gemini/config/skills/<skill>',
    localPath: '.gemini/skills/<skill>',
  },
  {
    id: 'cursor',
    label: 'Cursor',
    globalPath: '.cursor/rules/<skill>.mdc',
    localPath: '.cursor/rules/<skill>.mdc',
  },
  {
    id: 'kiro',
    label: 'Kiro',
    globalPath: '~/.kiro/skills/<skill>',
    localPath: '.kiro/skills/<skill>',
  },
  {
    id: 'opencode',
    label: 'OpenCode',
    globalPath: '~/.config/opencode/skills/<skill>',
    localPath: '.opencode/skills/<skill>',
  },
  {
    id: 'codex',
    label: 'Codex',
    globalPath: '~/.codex/skills/<skill>',
    localPath: '.agents/skills/<skill>',
  },
];

export const SKILLS_PILLARS: Array<{
  metric: LocalizedText;
  title: LocalizedText;
  body: LocalizedText;
}> = [
  {
    metric: { en: '< 500L', pt: '< 500L' },
    title: { en: 'Token-efficient', pt: 'Econômico em tokens' },
    body: {
      en: 'Compact SKILL.md bodies with progressive disclosure so agent context stays lean.',
      pt: 'Arquivos SKILL.md enxutos com carregamento progressivo para manter o contexto leve.',
    },
  },
  {
    metric: { en: '0 deps', pt: '0 deps' },
    title: { en: 'Zero dependencies', pt: 'Zero dependências' },
    body: {
      en: 'Scripts use pure Node.js built-ins (fs, path, https, crypto) with no node_modules overhead.',
      pt: 'Scripts escritos só com built-ins do Node.js (fs, path, https, crypto), sem node_modules.',
    },
  },
  {
    metric: { en: '6 agents', pt: '6 agentes' },
    title: { en: 'Cross-agent portable', pt: 'Portável entre agentes' },
    body: {
      en: '100% aligned with the open SKILL.md specification across all major coding assistants.',
      pt: '100% compatível com o padrão aberto SKILL.md nos principais assistentes de código.',
    },
  },
];

export const FIGMA_PLUGIN_URL =
  'https://www.figma.com/community/plugin/1691244420692136789/node-json-extractor';
