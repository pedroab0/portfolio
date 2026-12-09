import type { Lang } from '@/data/workspace';
import type { CNPJValueObject } from '@/lib/cnpj';

export interface CnpjInspectorPanelProps {
  lang: Lang;
  vo: CNPJValueObject;
}
