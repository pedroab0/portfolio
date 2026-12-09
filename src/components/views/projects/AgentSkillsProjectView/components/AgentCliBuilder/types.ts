import type { AgentSkillSpec } from '@/data/projects/types';
import type { Lang, SkillId } from '@/data/workspace';

export type CliPresetOption = 'all' | 'sdd' | SkillId | (string & {});

export interface AgentCliBuilderProps {
  lang: Lang;
  skills?: AgentSkillSpec[];
  selectedPreset: CliPresetOption;
  onSelectPreset: (preset: CliPresetOption) => void;
}
