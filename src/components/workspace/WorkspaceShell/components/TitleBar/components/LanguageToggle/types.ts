import type { Lang } from '@/data/workspace';

export interface LanguageToggleProps {
  lang: Lang;
  onSelectLang: (lang: Lang) => void;
}
