import type { PaletteItem } from '@/components/modals/CommandPalette/types';

export interface PaletteGroupProps {
  label: string;
  items: PaletteItem[];
  startIndex: number;
  activeIndex: number;
  isMonoTitle?: boolean;
  onHoverIndex: (index: number) => void;
}
