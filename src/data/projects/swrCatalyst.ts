import type { SwrApiEntry, SwrSnippetTab } from './types';

export const SWR_SNIPPETS: Record<SwrSnippetTab, string> = {
  crud: `import { useSWRCreate, useSWRUpdate, useSWRDelete } from 'swr-catalyst';

const todosKey = { id: 'todos', group: 'workspace', data: '/api/todos' };

// Optimistic Create with automatic rollback on failure
const { trigger: addTodo, isMutating, error } = useSWRCreate(
  todosKey,
  (newTodo) => api.post('/todos', newTodo),
  {
    optimisticUpdate: (current = [], newTodo) => [
      ...current,
      { ...newTodo, id: \`temp-\${Date.now()}\` },
    ],
    rollbackOnError: true,
  }
);

// Update and Delete share the same structured SWRKey
const { trigger: updateTodo } = useSWRUpdate(todosKey, (id, data) =>
  api.patch(\`/todos/\${id}\`, data)
);
const { trigger: deleteTodo } = useSWRDelete(todosKey, (id) =>
  api.delete(\`/todos/\${id}\`)
);`,
  cache: `import { mutateById, mutateByGroup, resetCache, swrGetCache } from 'swr-catalyst';

// Revalidate targeted cache entries by structured id
await mutateById(['user', 'profile']);

// Batch-update every cache entry belonging to a group
await mutateByGroup('workspace', updatedWorkspace, { revalidate: false });

// Clear entire SWR cache on sign-out while preserving public keys
await resetCache(['public-posts', 'app-config']);

// Deep-equality key stability happens internally via useStableKey()`,
  errors: `import { useSWRCreate, MutationError, to } from 'swr-catalyst';

// Go-style tuple avoids nested try/catch blocks
const [created, err] = await to(addTodo({ title: 'Ship v0.3.2' }));

if (err instanceof MutationError) {
  if (err.isNetworkError()) {
    toast.error('Connection lost. Retry?');
  } else if (err.isValidationError()) {
    toast.error(err.getUserMessage());
  }

  // Structured context for observability (Sentry, Datadog)
  // { operation: 'create', key, data, timestamp }
  Sentry.captureException(err.toJSON());
}`,
};

export const SWR_API_SURFACE: SwrApiEntry[] = [
  {
    symbol: 'useSWRCreate / Update / Delete',
    category: 'hook',
    summary: {
      en: 'Declarative CRUD mutation hooks returning { trigger, isMutating, error } with built-in optimistic updates and automatic cache rollback.',
      pt: 'Hooks declarativos de CRUD retornando { trigger, isMutating, error } com optimistic updates nativos e rollback automático de cache.',
    },
  },
  {
    symbol: 'useStableKey',
    category: 'hook',
    summary: {
      en: 'Deep-equality memoization for object SWRKeys so inline nested params never cause infinite re-renders.',
      pt: 'Memoização por igualdade profunda para SWRKeys em objeto, evitando re-renders desnecessários com parâmetros aninhados.',
    },
  },
  {
    symbol: 'mutateById / mutateByGroup / resetCache',
    category: 'cache',
    summary: {
      en: 'Targeted and grouped cache invalidation plus safe logout resets with preserved public keys.',
      pt: 'Invalidação direcionada por id ou grupo e limpeza de cache no logout preservando chaves públicas.',
    },
  },
  {
    symbol: 'MutationError + to(promise)',
    category: 'error',
    summary: {
      en: 'Rich error class with isNetworkError(), isValidationError(), getUserMessage(), toJSON(), plus Go-style [data, error] tuple helper.',
      pt: 'Classe de erro rica com isNetworkError(), isValidationError(), getUserMessage(), toJSON() e helper to() no estilo Go [data, error].',
    },
  },
];
