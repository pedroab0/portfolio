import type { Lang, LocalizedText } from '@/data/workspace';
import type { CNPJValueObject } from '@/lib/cnpj';

export interface CnpjInputPanelProps {
  lang: Lang;
  rawInput: string;
  vo: CNPJValueObject;
  reason: LocalizedText;
  onInputChange: (value: string) => void;
  onSelectPreset: (value: string) => void;
  onClear: () => void;
}
