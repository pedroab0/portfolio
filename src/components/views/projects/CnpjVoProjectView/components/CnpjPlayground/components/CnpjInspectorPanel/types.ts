import type { Lang } from '@/data/workspace';
import type { CNPJValueObject } from 'cnpj-vo';

export interface CnpjInspectorPanelProps {
  lang: Lang;
  vo: CNPJValueObject;
}
