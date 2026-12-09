import { ArrowRight } from 'lucide-react';
import { SKILL_DOMAIN_BADGE_STYLE } from '../../types';
import type { SkillDetailPanelProps } from './types';

export function SkillDetailPanel({ lang, skill }: SkillDetailPanelProps) {
  return (
    <div className="flex flex-col justify-between gap-4 bg-canvas p-5 lg:col-span-7">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-base font-semibold text-ink">{skill.title}</h3>
          <span
            className={`rounded border border-hairline px-2 py-0.5 font-mono text-[11px] ${SKILL_DOMAIN_BADGE_STYLE[skill.domain]}`}
          >
            {skill.stepBadge}
          </span>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-medium text-ink-dim">
            {lang === 'en' ? 'What it solves' : 'O que resolve'}
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary">{skill.problemSolved[lang]}</p>
        </div>

        <div className="grid grid-cols-1 items-center gap-2.5 rounded-[var(--radius-control)] border border-hairline bg-panel p-3.5 sm:grid-cols-[1fr_auto_1fr]">
          <div className="space-y-1">
            <span className="block text-[11px] font-medium text-ink-dim">
              {lang === 'en' ? 'Input' : 'Entrada'}
            </span>
            <p className="font-mono text-xs text-ink">{skill.inputLabel[lang]}</p>
          </div>
          <ArrowRight
            className="hidden h-4 w-4 text-syn-pink sm:block"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <div className="space-y-1">
            <span className="block text-[11px] font-medium text-ink-dim">
              {lang === 'en' ? 'Output' : 'Saída'}
            </span>
            <p className="font-mono text-xs text-syn-green">{skill.outputLabel[lang]}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2 border-t border-hairline pt-3.5">
        <span className="block font-mono text-[11px] text-ink-dim">
          {lang === 'en' ? 'Generated artifacts & guarantees' : 'Artefatos e garantias'}
        </span>
        <ul className="flex flex-wrap gap-1.5">
          {skill.artifacts.map((artifact) => (
            <li
              key={artifact}
              className="rounded border border-hairline bg-panel px-2.5 py-1 font-mono text-xs text-ink-secondary"
            >
              {artifact}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
