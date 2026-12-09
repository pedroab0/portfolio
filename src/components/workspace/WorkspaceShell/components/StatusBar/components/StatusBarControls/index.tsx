'use client';

import { Terminal, Volume2, VolumeX } from 'lucide-react';
import { UI_COPY } from '@/data/workspace';
import type { StatusBarControlsProps } from './types';

export function StatusBarControls({
  lang,
  terminalOpen,
  soundEnabled,
  onToggleTerminal,
  onToggleSound,
  onToggleLang,
  onDownloadCv,
}: StatusBarControlsProps) {
  const t = UI_COPY[lang];
  const isEn = lang === 'en';

  return (
    <>
      <button
        type="button"
        onClick={onToggleTerminal}
        aria-pressed={terminalOpen}
        title={isEn ? 'Toggle terminal (Ctrl+`)' : 'Alternar terminal (Ctrl+`)'}
        className={`ui-interactive inline-flex items-center gap-1 rounded px-1.5 py-0.5 ${
          terminalOpen
            ? 'bg-tint-green text-syn-green'
            : 'text-ink-secondary hover:bg-panel-hover hover:text-ink'
        }`}
      >
        <Terminal className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
        <span>Term</span>
      </button>

      <button
        type="button"
        onClick={onToggleSound}
        aria-pressed={soundEnabled}
        aria-label={
          soundEnabled
            ? isEn
              ? 'Mute mechanical sound effects'
              : 'Desativar sons mecânicos'
            : isEn
              ? 'Enable mechanical sound effects'
              : 'Ativar sons mecânicos'
        }
        title={
          soundEnabled
            ? isEn
              ? 'Sound: On'
              : 'Som: Ligado'
            : isEn
              ? 'Sound: Off'
              : 'Som: Desligado'
        }
        className={`ui-interactive inline-flex items-center rounded p-0.5 ${
          soundEnabled ? 'text-syn-cyan' : 'text-ink-dim hover:text-ink-secondary'
        }`}
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={onToggleLang}
        className="ui-interactive text-ink-secondary hover:text-syn-cyan"
      >
        {lang === 'en' ? 'EN / PT' : 'PT / EN'}
      </button>

      <button
        type="button"
        onClick={onDownloadCv}
        className="ui-interactive text-ink-secondary hover:text-ink"
      >
        {t.downloadCv}
      </button>
    </>
  );
}
