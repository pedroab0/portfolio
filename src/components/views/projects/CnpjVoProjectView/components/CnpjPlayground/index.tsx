'use client';

import { useState } from 'react';
import { CNPJ } from '@/lib/cnpj';
import { CnpjInputPanel, CnpjInspectorPanel } from './components';
import { describeCnpjState } from './diagnostics';
import type { CnpjPlaygroundProps } from './types';

export function CnpjPlayground({ lang }: CnpjPlaygroundProps) {
  const [rawInput, setRawInput] = useState('AB.12C.345/D678-90');
  const vo = rawInput.trim() ? CNPJ.create(rawInput) : CNPJ.empty();

  return (
    <section className="glass-panel overflow-hidden rounded-[var(--radius-panel)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-mono text-xs font-medium text-ink-secondary">
            {lang === 'en'
              ? 'Live CNPJ Value Object & progressive mask playground'
              : 'Playground real do CNPJ Value Object e máscara progressiva'}
          </h2>
          <span className="rounded border border-hairline bg-tint-orange px-2 py-0.5 font-mono text-[11px] text-syn-orange">
            cnpj-vo
          </span>
        </div>
        <span className="font-mono text-[11px] text-ink-muted">
          CNPJ.maskInput() + CNPJ.create()
        </span>
      </div>

      <div className="grid grid-cols-1 divide-y divide-hairline lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <CnpjInputPanel
          lang={lang}
          rawInput={rawInput}
          vo={vo}
          reason={describeCnpjState(vo)}
          onInputChange={(val) => setRawInput(CNPJ.maskInput(val))}
          onSelectPreset={setRawInput}
          onClear={() => setRawInput('')}
        />
        <CnpjInspectorPanel lang={lang} vo={vo} />
      </div>
    </section>
  );
}
