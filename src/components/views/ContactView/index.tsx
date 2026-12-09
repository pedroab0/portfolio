'use client';

import { ViewHeader } from '@/components/ui/ViewHeader';
import { ContactChannelsCard, ContactShellPreview } from './components';
import type { ContactViewProps } from './types';

export function ContactView({ lang, onDownloadCv, onPlayCue }: ContactViewProps) {
  return (
    <div className="mx-auto w-full max-w-[900px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
      <ViewHeader
        path="contact.sh"
        pathColorClass="text-syn-green"
        title={lang === 'en' ? 'Get in touch' : 'Contato direto'}
        description={
          lang === 'en'
            ? 'Open to front-end engineering roles, web architecture, and developer-tooling collaborations (remote worldwide or Brazil).'
            : 'Disponível para oportunidades em engenharia front-end, arquitetura web e ferramentas dev (remoto para o Brasil ou exterior).'
        }
      />

      <ContactChannelsCard lang={lang} onDownloadCv={onDownloadCv} />
      <ContactShellPreview lang={lang} onDownloadCv={onDownloadCv} onPlayCue={onPlayCue} />
    </div>
  );
}
