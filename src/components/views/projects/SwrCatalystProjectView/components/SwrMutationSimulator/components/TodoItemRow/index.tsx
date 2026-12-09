'use client';

import { Check, Trash2 } from 'lucide-react';
import type { TodoItemRowProps } from './types';

export function TodoItemRow({ lang, todo, disabled, onToggle, onDelete }: TodoItemRowProps) {
  return (
    <li className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-hairline-subtle bg-panel px-3 py-2">
      <button
        type="button"
        role="checkbox"
        aria-checked={todo.done}
        disabled={disabled}
        onClick={() => onToggle(todo)}
        className="ui-interactive flex min-w-0 flex-1 items-center gap-2.5 text-left"
      >
        <span
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
            todo.done
              ? 'border-syn-green bg-tint-green text-syn-green'
              : 'border-hairline-strong bg-canvas'
          }`}
          aria-hidden="true"
        >
          {todo.done && <Check className="h-3 w-3" strokeWidth={2.5} />}
        </span>
        <span className={`truncate text-xs ${todo.done ? 'text-ink-muted line-through' : 'text-ink'}`}>
          {todo.title}
        </span>
      </button>

      <div className="flex shrink-0 items-center gap-2">
        {todo.optimistic && (
          <span className="rounded bg-tint-yellow px-1.5 py-0.5 text-[10px] font-medium text-syn-yellow">
            optimistic
          </span>
        )}
        <button
          type="button"
          disabled={disabled}
          onClick={() => onDelete(todo)}
          aria-label={lang === 'en' ? `Delete ${todo.title}` : `Remover ${todo.title}`}
          className="ui-interactive rounded p-1 text-ink-dim hover:bg-tint-red hover:text-syn-red"
        >
          <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
