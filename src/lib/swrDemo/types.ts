/** Task item managed by the interactive `swr-catalyst` sandbox store. */
export interface DemoTodo {
  id: string;
  title: string;
  done: boolean;
  /** Transient flag set by optimistic updates before SWR revalidation completes. */
  optimistic?: boolean;
}

/** Input payload accepted by {@link createDemoTodo}. */
export interface CreateDemoTodoInput {
  title: string;
}

/** Partial update payload accepted by {@link updateDemoTodo}. */
export interface UpdateDemoTodoInput {
  done: boolean;
}

/** Simulated network condition controlling whether mutations succeed or roll back. */
export type DemoNetworkMode = 'happy' | 'network-error';
