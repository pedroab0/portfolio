'use client';

import { DEMO_LATENCY_MS, INITIAL_DEMO_TODOS } from './constants.ts';
import type {
  CreateDemoTodoInput,
  DemoNetworkMode,
  DemoTodo,
  UpdateDemoTodoInput,
} from './types.ts';

let todosStore: DemoTodo[] = INITIAL_DEMO_TODOS.map((item) => ({ ...item }));
let networkMode: DemoNetworkMode = 'happy';
let nextTodoSequence = INITIAL_DEMO_TODOS.length + 1;
let storeEpoch = 0;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    globalThis.setTimeout(resolve, ms);
  });
}

async function simulateNetworkRequest(): Promise<void> {
  await wait(DEMO_LATENCY_MS);
  if (networkMode === 'network-error') {
    throw new Error('Network request failed: simulated timeout');
  }
}

/** Returns the current simulated network response mode (`'happy'` or `'network-error'`). */
export function getDemoNetworkMode(): DemoNetworkMode {
  return networkMode;
}

/** Sets whether sandbox mutations succeed or reject with a simulated timeout. */
export function setDemoNetworkMode(mode: DemoNetworkMode): void {
  networkMode = mode;
}

/** Restores the in-memory store, ID counter, and epoch back to {@link INITIAL_DEMO_TODOS}. */
export function resetDemoStore(): DemoTodo[] {
  storeEpoch += 1;
  todosStore = INITIAL_DEMO_TODOS.map((item) => ({ ...item }));
  nextTodoSequence = INITIAL_DEMO_TODOS.length + 1;
  return todosStore.map((item) => ({ ...item }));
}

/** SWR fetcher returning a cloned snapshot of the in-memory sandbox todo list. */
export async function fetchDemoTodos(): Promise<DemoTodo[]> {
  return todosStore.map((item) => ({ ...item }));
}

/** Simulates a `POST` request creating a new todo item in the sandbox store. */
export async function createDemoTodo(input: CreateDemoTodoInput): Promise<DemoTodo> {
  const epoch = storeEpoch;
  await simulateNetworkRequest();
  const created: DemoTodo = {
    id: `t-${nextTodoSequence++}`,
    title: input.title,
    done: false,
  };
  if (epoch === storeEpoch) {
    todosStore = [...todosStore, created];
  }
  return { ...created };
}

/** Simulates a `PATCH` request updating an existing todo item by ID. */
export async function updateDemoTodo(
  id: string | number,
  updates: UpdateDemoTodoInput
): Promise<DemoTodo> {
  const epoch = storeEpoch;
  await simulateNetworkRequest();
  const targetId = String(id);
  const index = todosStore.findIndex((item) => item.id === targetId);
  if (index === -1) {
    throw new Error(`Todo ${targetId} not found`);
  }
  const updated: DemoTodo = { ...todosStore[index], ...updates };
  if (epoch === storeEpoch) {
    todosStore = todosStore.map((item, i) => (i === index ? updated : item));
  }
  return { ...updated };
}

/** Simulates an idempotent `DELETE` request removing a todo item by ID. */
export async function deleteDemoTodo(id: string | number): Promise<void> {
  const epoch = storeEpoch;
  await simulateNetworkRequest();
  const targetId = String(id);
  if (epoch === storeEpoch) {
    todosStore = todosStore.filter((item) => item.id !== targetId);
  }
}
