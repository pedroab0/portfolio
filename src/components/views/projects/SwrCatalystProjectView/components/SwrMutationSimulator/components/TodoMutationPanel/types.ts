import type { MutationError } from 'swr-catalyst';
import type { Lang } from '@/data/workspace';
import type { DemoTodo } from '@/lib/swrDemo';

export interface TodoMutationPanelProps {
  lang: Lang;
  todos: DemoTodo[];
  isMutating: boolean;
  lastError: MutationError | null;
  onCreate: (title: string) => void;
  onToggle: (todo: DemoTodo) => void;
  onDelete: (todo: DemoTodo) => void;
}
