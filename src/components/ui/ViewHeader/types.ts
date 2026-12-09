import type { ReactNode } from 'react';

export interface ViewHeaderProps {
  path: string;
  pathColorClass: string;
  title: string;
  description: string;
  rightSlot?: ReactNode;
  bottomSlot?: ReactNode;
}
