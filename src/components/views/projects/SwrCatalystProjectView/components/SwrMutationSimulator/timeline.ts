import type { Lang } from '@/data/workspace';
import type { TimelineEvent } from './types';

export function createInitialTimeline(lang: Lang, count = 3): TimelineEvent[] {
  return [
    {
      id: 'init',
      hook: 'useSWR(DEMO_TODOS_KEY)',
      outcome: 'revalidated',
      detail:
        lang === 'en'
          ? `{ id: 'todos', group: 'workspace' } -> ${count} cached items`
          : `{ id: 'todos', group: 'workspace' } -> ${count} itens em cache`,
    },
  ];
}

export function createResetEvent(lang: Lang): TimelineEvent {
  return {
    id: `reset-${Date.now()}`,
    hook: 'resetCache() + mutate()',
    outcome: 'revalidated',
    detail:
      lang === 'en'
        ? 'Live SWR cache reset to initial snapshot'
        : 'Cache SWR ao vivo restaurado ao estado inicial',
  };
}

export function createPendingEvent(hook: string, label: string, lang: Lang): TimelineEvent {
  return {
    id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    hook,
    outcome: 'pending',
    detail:
      lang === 'en'
        ? `optimisticUpdate applied (${label})`
        : `optimisticUpdate aplicado (${label})`,
  };
}

export function settleTimelineEvent(
  events: TimelineEvent[],
  eventId: string,
  failed: boolean,
  successDetail: string,
  fallbackCount: number,
  lang: Lang
): TimelineEvent[] {
  return events.map((item) => {
    if (item.id !== eventId) return item;
    if (failed) {
      return {
        ...item,
        outcome: 'rolled-back',
        detail:
          lang === 'en'
            ? `MutationError -> rollbackOnError restored ${fallbackCount} items`
            : `MutationError -> rollbackOnError restaurou ${fallbackCount} itens`,
      };
    }
    return { ...item, outcome: 'revalidated', detail: successDetail };
  });
}
