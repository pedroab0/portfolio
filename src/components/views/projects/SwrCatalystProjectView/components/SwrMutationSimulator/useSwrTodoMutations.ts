'use client';

import type { RefObject } from 'react';
import {
  useSWRCreate,
  useSWRDelete,
  useSWRUpdate,
  type SWRKey,
} from 'swr-catalyst';
import {
  DEMO_TODOS_KEY,
  createDemoTodo,
  deleteDemoTodo,
  updateDemoTodo,
  type CreateDemoTodoInput,
  type DemoTodo,
  type UpdateDemoTodoInput,
} from '@/lib/swrDemo';

export function useSwrTodoMutations(todosRef: RefObject<readonly DemoTodo[]>) {
  const createKey = DEMO_TODOS_KEY as unknown as SWRKey<CreateDemoTodoInput>;

  const createMutation = useSWRCreate<CreateDemoTodoInput, DemoTodo[]>(createKey, createDemoTodo, {
    optimisticUpdate: (current, input) => [
      ...(current ?? todosRef.current),
      { id: `temp-${Date.now()}`, title: input.title, done: false, optimistic: true },
    ],
    rollbackOnError: true,
  });

  const updateMutation = useSWRUpdate<UpdateDemoTodoInput, DemoTodo[]>(
    DEMO_TODOS_KEY,
    updateDemoTodo,
    {
      optimisticUpdate: (current, payload) =>
        (current ?? todosRef.current).map((item) =>
          item.id === String(payload.id) ? { ...item, ...payload.data, optimistic: true } : item
        ),
      rollbackOnError: true,
    }
  );

  const deleteMutation = useSWRDelete<DemoTodo[]>(DEMO_TODOS_KEY, deleteDemoTodo, {
    optimisticUpdate: (current, id) =>
      (current ?? todosRef.current).filter((item) => item.id !== String(id)),
    rollbackOnError: true,
  });

  const isMutating =
    createMutation.isMutating || updateMutation.isMutating || deleteMutation.isMutating;

  return { createMutation, updateMutation, deleteMutation, isMutating };
}
