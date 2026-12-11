'use client';

import { useId } from 'react';
import { CommandPill } from '@/components/ui/CommandPill';
import { CNPJ_MODULE_COPY } from '@/data/projects/cnpjInstall';
import { DEFAULT_INSTALL_DIR, MODULE_ORDER } from '@/lib/cnpjInstall';
import { FileTree } from '../FileTree';
import type { NpxBuilderProps } from './types';

export function NpxBuilder(props: NpxBuilderProps) {
  const { lang, selected, autoDeps, dir, dryRun, command, zodCommand, tree } = props;
  const isEn = lang === 'en';
  const dirId = useId();

  return (
    <div className="space-y-4">
      <fieldset className="space-y-1.5">
        <legend className="mb-1.5 font-mono text-[11px] text-ink-dim">{isEn ? 'Modules' : 'Módulos'}</legend>
        {MODULE_ORDER.map((id) => {
          const isAuto = autoDeps.includes(id) && !selected.includes(id);
          return (
            <label key={id} className="flex items-start gap-2.5 text-xs">
              <input
                type="checkbox"
                checked={selected.includes(id) || isAuto}
                disabled={isAuto}
                onChange={() => props.onToggleModule(id)}
                className="mt-0.5 accent-syn-orange"
              />
              <span className="font-mono text-ink">{id}</span>
              <span className="text-ink-muted">
                {CNPJ_MODULE_COPY[id][lang]}
                {isAuto && (isEn ? ' (added as dependency)' : ' (adicionado como dependência)')}
              </span>
            </label>
          );
        })}
      </fieldset>

      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-1.5">
          <label htmlFor={dirId} className="block font-mono text-[11px] text-ink-dim">--dir</label>
          <input
            id={dirId}
            value={dir}
            placeholder={DEFAULT_INSTALL_DIR}
            onChange={(e) => props.onDirChange(e.target.value)}
            spellCheck={false}
            className="w-56 rounded-[var(--radius-control)] border border-hairline bg-input px-3 py-1.5 font-mono text-xs text-ink placeholder:text-ink-dim"
          />
        </div>
        <label className="flex items-center gap-2 pb-1.5 text-xs text-ink-muted">
          <input
            type="checkbox"
            checked={dryRun}
            onChange={(e) => props.onDryRunChange(e.target.checked)}
            className="accent-syn-orange"
          />
          <span className="font-mono">--dry-run</span>
        </label>
      </div>

      {command ? (
        <>
          <CommandPill command={command} lang={lang} iconColorClass="text-syn-orange" fullWidth />
          {zodCommand && (
            <p className="text-xs text-ink-muted">
              {isEn ? 'The zod module also needs the zod package:' : 'O módulo zod também precisa do pacote zod:'}{' '}
              <code className="font-mono text-ink-secondary">{zodCommand}</code>
            </p>
          )}
          <FileTree lines={tree} label={isEn ? 'Files that will be written' : 'Arquivos que serão escritos'} />
        </>
      ) : (
        <p className="text-xs text-ink-muted">{isEn ? 'Select at least one module.' : 'Selecione ao menos um módulo.'}</p>
      )}
    </div>
  );
}
