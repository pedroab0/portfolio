'use client';

import type { LucideIcon } from 'lucide-react';
import {
  FileCode2,
  FileJson,
  FileText,
  GraduationCap,
  MessageSquareQuote,
  Palette,
  ScrollText,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { FileId } from '@/data/workspace';
import type { FileIconProps } from './types';

const FILE_ICON_MAP: Partial<Record<FileId, { Icon: LucideIcon; colorClass: string }>> = {
  'overview.md': { Icon: FileText, colorClass: 'text-syn-cyan' },
  'projects/breu.theme': { Icon: Palette, colorClass: 'text-syn-purple' },
  'projects/swr-catalyst.ts': { Icon: FileCode2, colorClass: 'text-syn-green' },
  'projects/agent-skills.md': { Icon: Sparkles, colorClass: 'text-syn-pink' },
  'projects/cnpj-vo.ts': { Icon: FileCode2, colorClass: 'text-syn-orange' },
  'career/kivid.log': { Icon: ScrollText, colorClass: 'text-syn-cyan' },
  'career/kinvo.log': { Icon: ScrollText, colorClass: 'text-syn-purple' },
  'career/corebiz.log': { Icon: ScrollText, colorClass: 'text-syn-orange' },
  'education.md': { Icon: GraduationCap, colorClass: 'text-syn-blue' },
  'recommendations.md': { Icon: MessageSquareQuote, colorClass: 'text-syn-pink' },
  'stack.json': { Icon: FileJson, colorClass: 'text-syn-yellow' },
  'contact.sh': { Icon: Terminal, colorClass: 'text-syn-green' },
};

function resolveFallbackIcon(fileId: FileId): { Icon: LucideIcon; colorClass: string } {
  if (fileId.startsWith('career/')) {
    return { Icon: ScrollText, colorClass: 'text-syn-cyan' };
  }
  if (fileId.endsWith('.md')) {
    return { Icon: FileText, colorClass: 'text-syn-cyan' };
  }
  return { Icon: FileCode2, colorClass: 'text-syn-purple' };
}

export function FileIcon({ fileId, className = 'h-3.5 w-3.5 shrink-0' }: FileIconProps) {
  const { Icon, colorClass } = FILE_ICON_MAP[fileId] ?? resolveFallbackIcon(fileId);
  return <Icon className={`${className} ${colorClass}`} strokeWidth={1.65} aria-hidden="true" />;
}
