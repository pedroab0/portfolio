import type { Lang, LocalizedText } from '@/data/workspace';

export interface CareerImpactAndStackProps {
  impact: LocalizedText;
  stack: string[];
  lang: Lang;
}
