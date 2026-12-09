'use client';

import type { ComponentType } from 'react';
import {
  ArrowUpRight,
  Copy,
  Cpu,
  Download,
  Languages,
  PanelLeft,
  Sparkles,
  Terminal,
  Volume2,
  type LucideProps,
} from 'lucide-react';
import { FileIcon } from '@/components/ui/FileIcon';
import type { PaletteIconKind } from '@/components/modals/CommandPalette/types';
import type { PaletteItemIconProps } from './types';

const ICON_MAP: Record<Exclude<PaletteIconKind, 'file'>, { Icon: ComponentType<LucideProps>; tone: string }> = {
  lang: { Icon: Languages, tone: 'text-syn-cyan' },
  copy: { Icon: Copy, tone: 'text-syn-green' },
  download: { Icon: Download, tone: 'text-syn-purple' },
  sidebar: { Icon: PanelLeft, tone: 'text-ink-muted' },
  terminal: { Icon: Terminal, tone: 'text-syn-green' },
  sound: { Icon: Volume2, tone: 'text-syn-cyan' },
  spark: { Icon: Sparkles, tone: 'text-syn-orange' },
  skill: { Icon: Cpu, tone: 'text-syn-yellow' },
  external: { Icon: ArrowUpRight, tone: 'text-syn-blue' },
};

export function PaletteItemIcon({ item }: PaletteItemIconProps) {
  if (item.fileId) return <FileIcon fileId={item.fileId} className="h-4 w-4 shrink-0" />;
  const entry = ICON_MAP[item.icon === 'file' ? 'external' : item.icon];
  const Icon = entry.Icon;
  return <Icon className={`h-4 w-4 shrink-0 ${entry.tone}`} strokeWidth={1.65} aria-hidden="true" />;
}
