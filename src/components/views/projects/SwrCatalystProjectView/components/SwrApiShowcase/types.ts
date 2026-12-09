import type { Lang, SwrSnippetTab } from '@/data/workspace';

export interface SwrApiShowcaseProps {
  lang: Lang;
}

export const SWR_SHOWCASE_TABS: Array<{ id: SwrSnippetTab; label: string }> = [
  { id: 'crud', label: 'crud-optimistic.ts' },
  { id: 'cache', label: 'cache-utils.ts' },
  { id: 'errors', label: 'mutation-error.ts' },
];

export const SWR_CATEGORY_STYLE = {
  hook: 'bg-tint-green text-syn-green',
  cache: 'bg-tint-cyan text-syn-cyan',
  error: 'bg-tint-orange text-syn-orange',
} as const;
