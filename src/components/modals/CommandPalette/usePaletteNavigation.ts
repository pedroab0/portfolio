'use client';

import { useCallback, useMemo, useState } from 'react';
import type { PaletteItem } from './types';

function matchesQuery(item: PaletteItem, term: string): boolean {
  if (!term) return true;
  return (
    item.title.toLowerCase().includes(term) ||
    item.subtitle.toLowerCase().includes(term) ||
    item.keywords.toLowerCase().includes(term)
  );
}

export function usePaletteNavigation(items: PaletteItem[]) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const reset = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
  }, []);

  const updateQuery = useCallback((value: string) => {
    setQuery(value);
    setActiveIndex(0);
  }, []);

  const filtered = useMemo(() => {
    const raw = query.trim().toLowerCase();
    if (!raw) return items.filter((item) => item.group !== 'skills');
    if (raw.startsWith('>')) {
      const term = raw.slice(1).trim();
      return items.filter((item) => item.group === 'actions' && matchesQuery(item, term));
    }
    if (raw.startsWith('@')) {
      const term = raw.slice(1).trim();
      return items.filter((item) => item.group === 'skills' && matchesQuery(item, term));
    }
    return items.filter((item) => matchesQuery(item, raw));
  }, [items, query]);

  const grouped = useMemo(() => {
    const fileMatches = filtered.filter((i) => i.group === 'files');
    const actionMatches = filtered.filter((i) => i.group === 'actions');
    const skillMatches = filtered.filter((i) => i.group === 'skills');
    const ordered = [...fileMatches, ...actionMatches, ...skillMatches];
    return {
      ordered,
      fileMatches,
      actionMatches,
      skillMatches,
      actionOffset: fileMatches.length,
      skillOffset: fileMatches.length + actionMatches.length,
    };
  }, [filtered]);

  const safeIndex = Math.min(activeIndex, Math.max(0, grouped.ordered.length - 1));
  const activeOptionId = grouped.ordered[safeIndex]
    ? `palette-opt-${grouped.ordered[safeIndex].id}`
    : undefined;

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (grouped.ordered.length ? (prev + 1) % grouped.ordered.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        grouped.ordered.length ? (prev - 1 + grouped.ordered.length) % grouped.ordered.length : 0
      );
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      if (event.nativeEvent.isComposing || event.keyCode === 229) return;
      grouped.ordered[safeIndex]?.run();
    }
  }

  return {
    query,
    filtered: grouped.ordered,
    safeIndex,
    activeOptionId,
    fileMatches: grouped.fileMatches,
    actionMatches: grouped.actionMatches,
    skillMatches: grouped.skillMatches,
    actionOffset: grouped.actionOffset,
    skillOffset: grouped.skillOffset,
    reset,
    updateQuery,
    setActiveIndex,
    handleKeyDown,
  };
}
