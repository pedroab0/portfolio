import { BREU_TOOL_TARGETS, PROFILE } from '@/data/workspace';
import { BREU_NPX_CMD } from '@/lib/breuCli';
import { copyToClipboard } from '@/lib/clipboard';
import { generateValidCnpj } from '@/lib/terminal';
import type { BuildActionItemsParams, PaletteItem } from './types';

export function buildActionPaletteItems(p: BuildActionItemsParams): PaletteItem[] {
  const isEn = p.lang === 'en';
  const t = (en: string, pt: string) => (isEn ? en : pt);
  const copy = (value: string, labelEn = 'Copied', labelPt = 'Copiado') => () => {
    void copyToClipboard(value).then((ok) => {
      p.onNotify(
        ok
          ? `${t(labelEn, labelPt)}: ${value}`
          : t(`Clipboard blocked. Value: ${value}`, `Área de transferência bloqueada. Valor: ${value}`)
      );
    });
    p.closeDialog();
  };
  const openUrl = (url: string) => () => {
    window.open(url, '_blank', 'noopener,noreferrer');
    p.closeDialog();
  };
  const closeAnd = (fn: () => void) => () => { p.closeDialog(); fn(); };

  return [
    {
      id: 'action:terminal', group: 'actions', icon: 'terminal', shortcut: 'Ctrl+`',
      title: t('Toggle Integrated Terminal', 'Alternar Terminal Integrado'),
      subtitle: 'zsh / breu-os (neofetch, status, open, cnpj)', keywords: 'terminal shell console zsh cli bash',
      run: closeAnd(p.onToggleTerminal),
    },
    {
      id: 'action:neofetch', group: 'actions', icon: 'spark',
      title: t('Run neofetch in Terminal', 'Rodar neofetch no Terminal'),
      subtitle: 'pedroab0@breu-os system summary', keywords: 'neofetch ascii system info easter egg terminal',
      run: closeAnd(() => p.onRunInTerminal('neofetch')),
    },
    {
      id: 'action:gen-cnpj', group: 'actions', icon: 'spark',
      title: t('Generate & Copy Valid CNPJ (cnpj-vo)', 'Gerar e Copiar CNPJ Válido (cnpj-vo)'),
      subtitle: t('Uses the cnpj-vo package from npm', 'Usa o pacote cnpj-vo do npm'),
      keywords: 'cnpj generate valid gerar validar cnpj-vo copy',
      run: () => copy(generateValidCnpj(false), 'Generated CNPJ', 'CNPJ gerado')(),
    },
    {
      id: 'action:sound', group: 'actions', icon: 'sound',
      title: p.soundEnabled
        ? t('Mute Mechanical Sound Effects', 'Desativar Sons Mecânicos')
        : t('Enable Mechanical Sound Effects', 'Ativar Sons Mecânicos'),
      subtitle: t('Web Audio API tactile switch cues', 'Cliques táteis via Web Audio API'),
      keywords: 'sound audio mute click mechanical som',
      run: () => { p.onToggleSound(); p.closeDialog(); },
    },
    {
      id: 'action:lang', group: 'actions', icon: 'lang',
      title: t('Switch language to Português (PT)', 'Mudar idioma para English (EN)'),
      subtitle: t('Bilingual workspace UI and content', 'Alterna interface e conteúdo bilíngue'),
      keywords: 'language idioma portugues english pt en translate',
      run: () => { p.onToggleLang(); p.closeDialog(); },
    },
    {
      id: 'action:cv', group: 'actions', icon: 'download',
      title: t('Download CV (PDF)', 'Baixar CV (PDF)'),
      subtitle: t('Localized resume PDF (EN / PT)', 'Currículo em PDF (PT / EN)'),
      keywords: 'cv resume curriculo pdf download',
      run: closeAnd(p.onDownloadCv),
    },
    {
      id: 'action:sidebar', group: 'actions', icon: 'sidebar', shortcut: '⌘B',
      title: t('Toggle Explorer Sidebar', 'Alternar barra lateral Explorer'),
      subtitle: 'pedroab0/', keywords: 'sidebar explorer toggle panel',
      run: () => { p.onToggleSidebar(); p.closeDialog(); },
    },
    {
      id: 'action:email', group: 'actions', icon: 'copy',
      title: t(`Copy email: ${PROFILE.email}`, `Copiar e-mail: ${PROFILE.email}`),
      subtitle: PROFILE.location[p.lang], keywords: 'email mail contact contato p.brbsa',
      run: copy(PROFILE.email),
    },
    {
      id: 'action:npx-breu', group: 'actions', icon: 'copy',
      title: t(`Copy Breu installer: ${BREU_NPX_CMD}`, `Copiar instalador Breu: ${BREU_NPX_CMD}`),
      subtitle: BREU_TOOL_TARGETS.join(', '),
      keywords: 'breu npx cli install theme copy t3code claude code opencode',
      run: copy(BREU_NPX_CMD),
    },
    {
      id: 'action:github', group: 'actions', icon: 'external',
      title: 'GitHub: github.com/pedroab0',
      subtitle: t('Open GitHub profile in new tab', 'Abrir perfil no GitHub em nova aba'),
      keywords: 'github repos open source pedroab0', run: openUrl(PROFILE.githubUrl),
    },
    {
      id: 'action:linkedin', group: 'actions', icon: 'external',
      title: 'LinkedIn: linkedin.com/in/pedroab0',
      subtitle: t('Open LinkedIn profile in new tab', 'Abrir LinkedIn em nova aba'),
      keywords: 'linkedin profile network career', run: openUrl(PROFILE.linkedinUrl),
    },
  ];
}
