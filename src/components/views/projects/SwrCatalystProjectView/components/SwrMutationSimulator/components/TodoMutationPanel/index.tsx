'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { MutationErrorAlert } from '../MutationErrorAlert';
import { TodoItemRow } from '../TodoItemRow';
import type { TodoMutationPanelProps } from './types';

export function TodoMutationPanel({
  lang,
  todos,
  isMutating,
  lastError,
  onCreate,
  onToggle,
  onDelete,
}: TodoMutationPanelProps) {
  const [draft, setDraft] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isMutating) return;
    setDraft('');
    onCreate(trimmed);
  }

  return (
    <div className="space-y-3 bg-canvas p-4 lg:col-span-7">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={
            lang === 'en'
              ? 'Add a task via real useSWRCreate...'
              : 'Adicione uma tarefa via useSWRCreate real...'
          }
          aria-label={lang === 'en' ? 'New cached task' : 'Nova tarefa no cache'}
          className="min-w-0 flex-1 rounded-[var(--radius-control)] border border-hairline bg-input px-3 py-1.5 text-xs text-ink placeholder:text-ink-dim"
        />
        <button
          type="submit"
          disabled={isMutating || !draft.trim()}
          className="ui-interactive inline-flex shrink-0 items-center gap-1.5 rounded-[var(--radius-control)] border border-hairline bg-tint-green px-3 py-1.5 text-xs font-medium text-syn-green hover:border-hairline-strong"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>{lang === 'en' ? 'Create' : 'Criar'}</span>
        </button>
      </form>

      <ul className="space-y-1.5">
        {todos.map((todo) => (
          <TodoItemRow
            key={todo.id}
            lang={lang}
            todo={todo}
            disabled={isMutating}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>

      {lastError && <MutationErrorAlert error={lastError} />}
    </div>
  );
}
