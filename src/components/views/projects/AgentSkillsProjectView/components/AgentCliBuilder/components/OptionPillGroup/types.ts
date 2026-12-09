export interface OptionPillItem<T extends string> {
  id: T;
  label: string;
}

export interface OptionPillGroupProps<T extends string> {
  label: string;
  options: ReadonlyArray<OptionPillItem<T>>;
  selectedId: T;
  accent: 'pink' | 'cyan';
  compact?: boolean;
  onSelect: (id: T) => void;
}
