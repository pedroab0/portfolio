import type { ProjectAccent } from '@/types/projects';

export interface ProjectAccentStyle {
  text: string;
  badge: string;
  borderHover: string;
  titleHover: string;
  chipHover: string;
}

/** Unified Breu Glass OS semantic token styles for all 7 project accent keys. */
export const PROJECT_ACCENT_STYLES: Readonly<Record<ProjectAccent, ProjectAccentStyle>> = {
  purple: {
    text: 'text-syn-purple',
    badge: 'bg-tint-purple text-syn-purple',
    borderHover: 'hover:border-syn-purple/50',
    titleHover: 'group-hover:text-syn-purple',
    chipHover: 'hover:border-syn-purple/50 hover:text-syn-purple',
  },
  green: {
    text: 'text-syn-green',
    badge: 'bg-tint-green text-syn-green',
    borderHover: 'hover:border-syn-green/50',
    titleHover: 'group-hover:text-syn-green',
    chipHover: 'hover:border-syn-green/50 hover:text-syn-green',
  },
  pink: {
    text: 'text-syn-pink',
    badge: 'bg-tint-pink text-syn-pink',
    borderHover: 'hover:border-syn-pink/50',
    titleHover: 'group-hover:text-syn-pink',
    chipHover: 'hover:border-syn-pink/50 hover:text-syn-pink',
  },
  orange: {
    text: 'text-syn-orange',
    badge: 'bg-tint-orange text-syn-orange',
    borderHover: 'hover:border-syn-orange/50',
    titleHover: 'group-hover:text-syn-orange',
    chipHover: 'hover:border-syn-orange/50 hover:text-syn-orange',
  },
  cyan: {
    text: 'text-syn-cyan',
    badge: 'bg-tint-cyan text-syn-cyan',
    borderHover: 'hover:border-syn-cyan/50',
    titleHover: 'group-hover:text-syn-cyan',
    chipHover: 'hover:border-syn-cyan/50 hover:text-syn-cyan',
  },
  blue: {
    text: 'text-syn-blue',
    badge: 'bg-tint-blue text-syn-blue',
    borderHover: 'hover:border-syn-blue/50',
    titleHover: 'group-hover:text-syn-blue',
    chipHover: 'hover:border-syn-blue/50 hover:text-syn-blue',
  },
  yellow: {
    text: 'text-syn-yellow',
    badge: 'bg-tint-yellow text-syn-yellow',
    borderHover: 'hover:border-syn-yellow/50',
    titleHover: 'group-hover:text-syn-yellow',
    chipHover: 'hover:border-syn-yellow/50 hover:text-syn-yellow',
  },
};
