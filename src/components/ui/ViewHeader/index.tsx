import type { ViewHeaderProps } from './types';

export function ViewHeader({
  path,
  pathColorClass,
  title,
  description,
  rightSlot,
  bottomSlot,
}: ViewHeaderProps) {
  return (
    <header className="space-y-3.5 border-b border-hairline pb-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className={`font-mono text-xs ${pathColorClass}`}>{path}</p>
        {rightSlot}
      </div>

      <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="max-w-[68ch] text-base leading-relaxed text-ink-muted">{description}</p>

      {bottomSlot && <div className="flex flex-wrap items-center gap-2.5 pt-0.5">{bottomSlot}</div>}
    </header>
  );
}
