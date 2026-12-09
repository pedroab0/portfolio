import type { Lang } from '@/types/workspace';
import type { DemoTodo } from '@/lib/swrDemo';

export interface TodoItemRowProps {
  lang: Lang;
  todo: DemoTodo;
  disabled: boolean;
  onToggle: (todo: DemoTodo) => void;
  onDelete: (todo: DemoTodo) => void;
}
