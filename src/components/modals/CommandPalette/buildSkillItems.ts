import { STACK_CATEGORIES, type Lang } from '@/data/workspace';
import type { PaletteItem } from './types';

export function buildSkillPaletteItems(
  lang: Lang,
  onSelectSkill: (skill: string) => void,
  closeDialog: () => void
): PaletteItem[] {
  const isEn = lang === 'en';
  return STACK_CATEGORIES.flatMap((category) =>
    category.items.map((skill) => ({
      id: `skill:${skill}`,
      group: 'skills' as const,
      title: skill,
      subtitle: isEn
        ? `${category.label.en} (stack.json)`
        : `${category.label.pt} (stack.json)`,
      keywords: `stack skill tech @${skill.toLowerCase()} ${category.label.en.toLowerCase()} ${category.label.pt.toLowerCase()}`,
      icon: 'skill' as const,
      run: () => {
        onSelectSkill(skill);
        closeDialog();
      },
    }))
  );
}
