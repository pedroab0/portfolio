'use client';

import { BREU_CLI_TOOLS } from '@/lib/breuCli';
import { CliFlagsBar, CliOutputsPreview, CliToolChecklist } from './components';
import type { BreuCliBuilderProps } from './types';
import { useBreuCliState } from './useBreuCliState';

export function BreuCliBuilder({ lang, version }: BreuCliBuilderProps) {
  const isEn = lang === 'en';
  const cli = useBreuCliState();
  const toolCount = BREU_CLI_TOOLS.length;

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <h2 className="text-xs font-medium text-ink-secondary">
          {isEn ? 'Zero-dependency CLI installer' : 'Instalador CLI sem dependências'}
        </h2>
        <span className="text-xs text-ink-muted">
          {isEn
            ? `Auto-detects ${toolCount} tools, env checks, NO_COLOR & non-TTY`
            : `Detecta ${toolCount} ferramentas, valida env, NO_COLOR e non-TTY`}
        </span>
      </div>

      <div className="space-y-4 p-4">
        <CliToolChecklist
          lang={lang}
          version={version}
          selectedTools={cli.selectedTools}
          detectedOnly={cli.detectedOnly}
          listOnly={cli.flags.listOnly}
          onToggleTool={cli.toggleTool}
          onSelectAll={cli.selectAll}
          onSelectDetected={cli.selectDetected}
          onSelectAiTools={cli.selectAiTools}
          onSelectInteractive={cli.selectInteractive}
        />

        <CliFlagsBar
          lang={lang}
          flags={cli.flags}
          canUseLocalScope={cli.canUseLocalScope}
          canUseSymlink={cli.canUseSymlink}
          onFlagsChange={cli.updateFlags}
        />

        <CliOutputsPreview lang={lang} result={cli.result} />
      </div>
    </section>
  );
}
