import type { AgentSkillSpec } from '../../data/projects/types.ts';
import type { DiscoveredSkillMeta, SkillFrontmatter } from './types.ts';

const FRONTMATTER_RE = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/;

function unquoteYamlScalar(raw: string): string {
  const trimmed = raw.trim();
  const isDouble = trimmed.startsWith('"') && trimmed.endsWith('"');
  const isSingle = trimmed.startsWith("'") && trimmed.endsWith("'");
  return isDouble || isSingle ? trimmed.slice(1, -1).trim() : trimmed;
}

/** Parses `name` and `description` from a `SKILL.md` YAML frontmatter header. */
export function parseSkillFrontmatter(md: string): SkillFrontmatter | null {
  const match = FRONTMATTER_RE.exec(md);
  if (!match) return null;

  let name = '';
  let description = '';
  let activeKey: 'name' | 'description' | null = null;

  for (const line of match[1].split(/\r?\n/)) {
    const keyMatch = /^(name|description)\s*:\s*(.*)$/.exec(line);
    if (keyMatch) {
      activeKey = keyMatch[1] as 'name' | 'description';
      const val = keyMatch[2].trim();
      const cleaned = /^([>|]-?)$/.test(val) ? '' : unquoteYamlScalar(val);
      if (activeKey === 'name') name = cleaned;
      else description = cleaned;
    } else if (activeKey && /^\s+\S/.test(line)) {
      const chunk = line.trim();
      if (activeKey === 'name') name = name ? `${name} ${chunk}` : chunk;
      else description = description ? `${description} ${chunk}` : chunk;
    } else {
      activeKey = null;
    }
  }

  return name && description ? { name, description } : null;
}

/** Appends unknown discovered skills while preserving all baseline entries intact. */
export function mergeDiscoveredSkills(
  baseline: readonly AgentSkillSpec[],
  discovered: readonly DiscoveredSkillMeta[]
): AgentSkillSpec[] {
  const merged = baseline.map((skill) => ({
    ...skill,
    tagline: { ...skill.tagline },
    problemSolved: { ...skill.problemSolved },
    inputLabel: { ...skill.inputLabel },
    outputLabel: { ...skill.outputLabel },
    artifacts: [...skill.artifacts],
  }));
  const seenIds = new Set(merged.map((skill) => skill.id));

  for (const item of discovered) {
    const id = item.id.trim();
    if (!id || seenIds.has(id)) continue;
    seenIds.add(id);
    merged.push({
      id,
      domain: id.startsWith('figma-') ? 'sdd' : 'architecture',
      stepBadge: 'GitHub Live',
      title: item.name.trim() || id,
      tagline: { en: item.description, pt: item.description },
      problemSolved: { en: item.description, pt: item.description },
      inputLabel: { en: 'Prompt or project context', pt: 'Prompt ou contexto do projeto' },
      outputLabel: { en: 'Guided agent workflow', pt: 'Fluxo guiado para agente' },
      artifacts: ['SKILL.md'],
    });
  }

  return merged;
}
