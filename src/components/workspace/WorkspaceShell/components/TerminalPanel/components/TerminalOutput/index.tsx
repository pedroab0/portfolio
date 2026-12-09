'use client';

import { BREU_SWATCHES } from '@/data/workspace';
import { useWorkspaceCatalog } from '@/hooks/useWorkspaceCatalog';
import type { TerminalLineKind, NeofetchRow } from '@/lib/terminal';
import { getNeofetchRows, NEOFETCH_ASCII } from '@/lib/terminal';
import type { TerminalOutputProps } from './types';

const LINE_TONE_CLASS: Record<Exclude<TerminalLineKind, 'neofetch' | 'prompt'>, string> = {
  welcome: 'text-ink-muted',
  error: 'text-syn-red',
  accent: 'text-syn-green',
  muted: 'text-ink-muted',
  output: 'text-ink-secondary',
};

const TONE_CLASS: Record<NeofetchRow['tone'], string> = {
  cyan: 'text-syn-cyan',
  green: 'text-syn-green',
  purple: 'text-syn-purple',
  orange: 'text-syn-orange',
  pink: 'text-syn-pink',
  yellow: 'text-syn-yellow',
};

function NeofetchBlock({ lang }: { lang: 'en' | 'pt' }) {
  const { projects, breuMeta } = useWorkspaceCatalog();
  const rows = getNeofetchRows(lang, {
    projectCount: projects.length,
    breuRuleCount: breuMeta.ruleCount,
  });

  return (
    <div className="my-1.5 grid grid-cols-1 gap-3 rounded-[var(--radius-control)] border border-hairline bg-panel p-3 sm:grid-cols-[auto_1fr]">
      <pre aria-hidden="true" className="hidden select-none font-mono text-[10px] leading-tight text-syn-purple sm:block">
        {NEOFETCH_ASCII.join('\n')}
      </pre>
      <div className="space-y-1 font-mono text-xs">
        {rows.map((row) => (
          <div key={row.label} className="flex flex-wrap gap-2">
            <span className={`font-medium ${TONE_CLASS[row.tone]}`}>{row.label}:</span>
            <span className="text-ink-secondary">{row.value}</span>
          </div>
        ))}
        <div className="flex items-center gap-1 pt-1.5" aria-hidden="true">
          {BREU_SWATCHES.slice(2).map((swatch) => (
            <span
              key={swatch.token}
              style={{ backgroundColor: `var(${swatch.varName})` }}
              className="h-2.5 w-4 rounded-sm"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TerminalOutput({ lines, lang }: TerminalOutputProps) {
  return (
    <div role="log" aria-live="polite" aria-relevant="additions" className="space-y-1 font-mono text-xs leading-5">
      {lines.map((line) => {
        if (line.kind === 'neofetch') {
          return <NeofetchBlock key={line.id} lang={lang} />;
        }
        if (line.kind === 'prompt') {
          return (
            <div key={line.id} className="flex flex-wrap items-baseline gap-1.5 pt-0.5">
              <span className="text-syn-green" aria-hidden="true">➜</span>
              <span className="text-syn-cyan">~/pedroab0</span>
              <span className="text-syn-pink">[main]</span>
              <span className="text-ink">{line.text}</span>
            </div>
          );
        }
        const text =
          line.kind === 'welcome'
            ? lang === 'en'
              ? 'Breu Glass OS shell ready. Type `help`, `neofetch`, `cnpj --gen`, or `open breu`.'
              : 'Shell Breu Glass OS pronto. Digite `help`, `neofetch`, `cnpj --gen` ou `open breu`.'
            : line.text;
        return (
          <div key={line.id} className={`whitespace-pre-wrap break-words ${LINE_TONE_CLASS[line.kind]}`}>
            {text}
          </div>
        );
      })}
    </div>
  );
}
