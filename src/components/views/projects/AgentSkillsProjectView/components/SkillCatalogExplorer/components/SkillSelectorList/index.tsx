'use client';

import { SKILL_DOMAIN_BADGE_STYLE } from '../../types';
import type { SkillSelectorListProps } from './types';

export function SkillSelectorList({
  lang,
  skills,
  activeSkillId,
  onSelectSkill,
}: SkillSelectorListProps) {
  return (
    <div
      role="tablist"
      aria-label={lang === 'en' ? 'Included agent skills' : 'Agent skills incluídas'}
      className="divide-y divide-hairline-subtle bg-panel lg:col-span-5"
    >
      {skills.map((skill) => {
        const isSelected = skill.id === activeSkillId;
        return (
          <button
            key={skill.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectSkill(skill.id)}
            className={`ui-interactive flex w-full flex-col gap-1 px-4 py-3 text-left ${
              isSelected ? 'bg-panel-active' : 'hover:bg-panel-hover'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-xs font-semibold ${
                  isSelected ? 'text-syn-pink' : 'text-ink'
                }`}
              >
                {skill.title}
              </span>
              <span
                className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${SKILL_DOMAIN_BADGE_STYLE[skill.domain]}`}
              >
                {skill.stepBadge}
              </span>
            </div>
            <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted">
              {skill.tagline[lang]}
            </p>
          </button>
        );
      })}
    </div>
  );
}
