import type { TerminalContext, TerminalExecutionResult } from './types.ts';

function formatSourceSummary(sources: readonly ('live' | 'partial' | 'fallback')[]): string {
  if (sources.length === 0) return 'none';
  let live = 0;
  let partial = 0;
  let fallback = 0;
  for (const src of sources) {
    if (src === 'live') live += 1;
    else if (src === 'partial') partial += 1;
    else fallback += 1;
  }
  const parts: string[] = [];
  if (live > 0) parts.push(`${live} live`);
  if (partial > 0) parts.push(`${partial} partial`);
  if (fallback > 0) parts.push(`${fallback} fallback`);
  return parts.join(', ');
}

/** Reports non-sensitive `live`/`partial`/`fallback` catalog source health for `status`. */
export function runStatusCommand(ctx: TerminalContext): TerminalExecutionResult {
  const isEn = ctx.lang === 'en';
  const projectSources = ctx.projects.map((project) => project.live.source);
  const downloadSources = ctx.projects
    .map((project) => project.live.downloads?.source)
    .filter((src): src is 'live' | 'partial' | 'fallback' => Boolean(src));
  const credly = ctx.catalogStatus?.credlySource ?? 'fallback';
  const breu = ctx.catalogStatus?.breuSource ?? 'fallback';
  const skillsCount = ctx.catalogStatus?.skillsCount ?? 0;

  return {
    cue: 'success',
    lines: [
      {
        kind: 'accent',
        text: isEn ? 'Workspace data source status:' : 'Status das fontes de dados do workspace:',
      },
      {
        kind: 'output',
        text: `  github/projects  ${formatSourceSummary(projectSources)} (${ctx.projects.length} total)`,
      },
      {
        kind: 'output',
        text: `  downloads        ${formatSourceSummary(downloadSources)}`,
      },
      { kind: 'output', text: `  credly           ${credly}` },
      { kind: 'output', text: `  breu yaml        ${breu}` },
      {
        kind: 'muted',
        text: `  skills catalog   ${skillsCount} ${isEn ? 'entries' : 'itens'}`,
      },
    ],
  };
}
