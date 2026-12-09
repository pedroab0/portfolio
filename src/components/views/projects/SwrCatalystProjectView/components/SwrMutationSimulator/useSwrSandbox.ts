'use client';

import { useRef, useState } from 'react';
import useSWR, { useSWRConfig } from 'swr';
import { MutationError, to } from 'swr-catalyst';
import type { Lang } from '@/types/workspace';
import {
  DEMO_TODOS_KEY, INITIAL_DEMO_TODOS, fetchDemoTodos, getDemoNetworkMode,
  resetDemoStore, setDemoNetworkMode, type DemoNetworkMode, type DemoTodo,
} from '@/lib/swrDemo';
import { createInitialTimeline, createPendingEvent, createResetEvent, settleTimelineEvent } from './timeline';
import type { TimelineEvent } from './types';
import { useSwrTodoMutations } from './useSwrTodoMutations';

const INITIAL_FALLBACK: DemoTodo[] = INITIAL_DEMO_TODOS.map((item) => ({ ...item }));

export function useSwrSandbox(lang: Lang) {
  const isEn = lang === 'en';
  const { mutate } = useSWRConfig();
  const [mode, setMode] = useState<DemoNetworkMode>(() => getDemoNetworkMode());
  const [lastError, setLastError] = useState<MutationError | null>(null);
  const { data: todos = INITIAL_FALLBACK } = useSWR<DemoTodo[]>(DEMO_TODOS_KEY, fetchDemoTodos, {
    fallbackData: INITIAL_FALLBACK,
  });
  const [timeline, setTimeline] = useState<TimelineEvent[]>(() => createInitialTimeline(lang, todos.length));
  const todosRef = useRef<readonly DemoTodo[]>(todos);
  todosRef.current = todos;

  const { createMutation, updateMutation, deleteMutation, isMutating } = useSwrTodoMutations(todosRef);

  function changeMode(nextMode: DemoNetworkMode) {
    setMode(nextMode);
    setDemoNetworkMode(nextMode);
  }

  async function runTracked(hook: string, label: string, task: () => Promise<unknown>, successDetail: string) {
    const preSnapshot = todosRef.current.map((item) => ({ ...item }));
    setLastError(null);
    const pending = createPendingEvent(hook, label, lang);
    setTimeline((prev) => [pending, ...prev.slice(0, 3)]);

    const [, err] = await to(task());
    if (err instanceof MutationError) setLastError(err);
    if (err) await mutate(DEMO_TODOS_KEY, preSnapshot, { revalidate: false });
    setTimeline((prev) =>
      settleTimelineEvent(prev, pending.id, Boolean(err), successDetail, preSnapshot.length, lang)
    );
  }

  async function createTask(title: string) {
    if (!title || isMutating) return;
    const n = todos.length + 1;
    await runTracked(
      'useSWRCreate', `"${title}"`, () => createMutation.trigger({ title }),
      isEn ? `Revalidated SWR cache (${n} items)` : `Cache SWR revalidado (${n} itens)`
    );
  }

  async function toggleTask(todo: DemoTodo) {
    if (isMutating) return;
    await runTracked(
      'useSWRUpdate', `id=${todo.id}`, () => updateMutation.trigger(todo.id, { done: !todo.done }),
      isEn ? `Updated and revalidated id=${todo.id}` : `Atualizado e revalidado id=${todo.id}`
    );
  }

  async function deleteTask(todo: DemoTodo) {
    if (isMutating) return;
    const n = Math.max(0, todos.length - 1);
    await runTracked(
      'useSWRDelete', `id=${todo.id}`, () => deleteMutation.trigger(todo.id),
      isEn ? `Deleted and revalidated (${n} items)` : `Removido e revalidado (${n} itens)`
    );
  }

  async function resetSandbox() {
    if (isMutating) return;
    setLastError(null);
    const fresh = resetDemoStore();
    await mutate(DEMO_TODOS_KEY, fresh, { revalidate: false });
    setTimeline((prev) => [createResetEvent(lang), ...prev.slice(0, 3)]);
  }

  return {
    todos, mode, isMutating, lastError, timeline,
    changeMode, createTask, toggleTask, deleteTask, resetSandbox,
  };
}
