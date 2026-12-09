'use client';

import { CopyButton } from '@/components/ui/CopyButton';
import { PROFILE } from '@/data/workspace';
import type { CareerEntry, Lang } from '@/types/workspace';
import type { CareerRawLogViewProps } from './types';

function buildPlainGitLog(entry: CareerEntry, lang: Lang): string {
  const impactLabel = lang === 'en' ? 'Impact' : 'Impacto';
  const lines = [
    `commit ${entry.commitSha}`,
    `Author: ${PROFILE.name} <${PROFILE.email}>`,
    `Date:   ${entry.period[lang]} (${entry.location[lang]})`,
    '',
    `    feat(${entry.company.toLowerCase()}): ${entry.role[lang]}`,
    '',
    `    ${entry.summary[lang]}`,
    '',
    ...entry.deliverables.map((d) => `    + [${d.area[lang]}] ${d.title[lang]}: ${d.detail[lang]}`),
    '',
    `    ${impactLabel}: ${entry.impact[lang]}`,
    `    Stack:  ${entry.stack.join(', ')}`,
  ];
  return lines.join('\n');
}

export function CareerRawLogView({ entry, lang }: CareerRawLogViewProps) {
  const rawText = buildPlainGitLog(entry, lang);
  const impactLabel = lang === 'en' ? 'Impact' : 'Impacto';

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex items-center justify-between gap-2 border-b border-hairline bg-chrome px-4 py-2">
        <span className="font-mono text-xs text-ink-muted">
          git log -1 --stat {entry.id}
        </span>
        <CopyButton value={rawText} lang={lang} />
      </div>

      <pre className="breu-scroll overflow-x-auto bg-canvas p-4 font-mono text-xs leading-6">
        <code>
          <span className="text-syn-yellow">commit {entry.commitSha}</span>
          {'\n'}
          <span className="text-ink-muted">Author: </span>
          <span className="text-ink">{PROFILE.name} &lt;{PROFILE.email}&gt;</span>
          {'\n'}
          <span className="text-ink-muted">Date:   </span>
          <span className="tnum text-syn-cyan">
            {entry.period[lang]} ({entry.location[lang]})
          </span>
          {'\n\n'}
          <span className="text-syn-purple">
            {'    '}feat({entry.company.toLowerCase()}): {entry.role[lang]}
          </span>
          {'\n\n'}
          <span className="text-ink-secondary">{'    '}{entry.summary[lang]}</span>
          {'\n\n'}
          {entry.deliverables.map((item) => (
            <span key={item.title.en} className="block">
              <span className="text-syn-green">{'    + '}</span>
              <span className="text-syn-cyan">[{item.area[lang]}] </span>
              <span className="text-ink">{item.title[lang]}: </span>
              <span className="text-ink-secondary">{item.detail[lang]}</span>
            </span>
          ))}
          {'\n'}
          <span className="text-syn-orange">{'    '}{impactLabel}: </span>
          <span className="text-ink-secondary">{entry.impact[lang]}</span>
          {'\n'}
          <span className="text-syn-pink">{'    '}Stack:  </span>
          <span className="text-ink-muted">{entry.stack.join(', ')}</span>
        </code>
      </pre>
    </section>
  );
}
