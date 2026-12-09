'use client';

import { useCallback, useRef, useState } from 'react';
import { PROFILE } from '@/data/workspace';
import { copyToClipboard } from '@/lib/clipboard';
import type { ContactCommandId, ContactShellEntry, ContactShellPreviewProps } from './types';

export const CONTACT_SHELL_COMMANDS: ReadonlyArray<{ id: ContactCommandId; label: string }> = [
  { id: 'status', label: './status.sh' },
  { id: 'email', label: './copy-email.sh' },
  { id: 'cv', label: './download-cv.sh' },
  { id: 'github', label: './open-github.sh' },
  { id: 'linkedin', label: './open-linkedin.sh' },
];

export function useContactShell({ lang, onDownloadCv, onPlayCue }: ContactShellPreviewProps) {
  const [entries, setEntries] = useState<ContactShellEntry[]>([]);
  const seqRef = useRef(1);

  const runAction = useCallback(
    async (id: ContactCommandId) => {
      const isEn = lang === 'en';
      let command = './contact.sh --status';
      let output: string[] = [];
      let ok = true;

      if (id === 'status') {
        command = './status.sh';
        output = [
          `# ${PROFILE.availability[lang]}`,
          `LOCATION="${PROFILE.location[lang]}"`,
          `EMAIL="${PROFILE.email}"`,
        ];
      } else if (id === 'email') {
        command = './copy-email.sh';
        ok = await copyToClipboard(PROFILE.email);
        output = [
          ok
            ? isEn
              ? `Copied ${PROFILE.email} to clipboard (exit 0)`
              : `Copiado ${PROFILE.email} para a área de transferência (exit 0)`
            : isEn
              ? `Clipboard blocked. MAIL="${PROFILE.email}" (exit 1)`
              : `Área de transferência bloqueada. MAIL="${PROFILE.email}" (exit 1)`,
        ];
      } else if (id === 'cv') {
        command = './download-cv.sh';
        onDownloadCv();
        output = [
          isEn
            ? `Downloading localized CV (${lang.toUpperCase()})... (exit 0)`
            : `Baixando CV (${lang.toUpperCase()})... (exit 0)`,
        ];
      } else {
        const isGithub = id === 'github';
        const url = isGithub ? PROFILE.githubUrl : PROFILE.linkedinUrl;
        command = isGithub ? './open-github.sh' : './open-linkedin.sh';
        const popup = window.open(url, '_blank', 'noopener,noreferrer');
        ok = Boolean(popup);
        output = [
          ok
            ? isEn
              ? `Opened ${url} (exit 0)`
              : `Aberto ${url} (exit 0)`
            : isEn
              ? `Popup blocked by browser. Open ${url} directly (exit 1)`
              : `Popup bloqueado pelo navegador. Abra ${url} diretamente (exit 1)`,
        ];
      }

      onPlayCue?.(ok ? 'success' : 'terminal');
      setEntries((prev) => [...prev.slice(-6), { id: seqRef.current++, command, output, ok }]);
    },
    [lang, onDownloadCv, onPlayCue]
  );

  return { entries, runAction, clear: () => setEntries([]) };
}
