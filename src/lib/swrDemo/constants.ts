import type { SWRKey } from 'swr-catalyst';
import type { DemoTodo } from './types';

/** Structured `swr-catalyst` cache key shared by the sandbox query and mutations. */
export const DEMO_TODOS_KEY: SWRKey<string> = {
  id: 'todos',
  group: 'workspace',
  data: '/demo/todos',
};

/** Simulated async network latency (ms) applied to sandbox mutations. */
export const DEMO_LATENCY_MS = 520;

/** Default todo snapshot loaded on initial render and after `resetDemoStore()`. */
export const INITIAL_DEMO_TODOS: readonly DemoTodo[] = [
  { id: 't-1', title: 'Configure structured SWRKey', done: true },
  { id: 't-2', title: 'Enable optimisticUpdate + rollbackOnError', done: false },
  { id: 't-3', title: 'Inspect real MutationError rollback', done: false },
];
