import type { DynamicProject } from '../../types/projects.ts';
import type { FileId, WorkspaceFileMeta } from '../../types/workspace.ts';

/** Supported built-in command names used for Tab autocompletion. */
export const TERMINAL_COMMAND_NAMES = [
  'help', 'whoami', 'ls', 'open', 'cd', 'cat',
  'stack', 'career', 'cnpj', 'cv', 'lang', 'neofetch', 'status', 'clear', 'exit',
] as const;

/** Shorthand aliases mapping common terminal slugs to canonical workspace `FileId`s. */
export const FILE_ALIASES: Record<string, FileId> = {
  overview: 'overview.md',
  breu: 'projects/breu.theme',
  swr: 'projects/swr-catalyst.ts',
  'swr-catalyst': 'projects/swr-catalyst.ts',
  skills: 'projects/agent-skills.md',
  'agent-skills': 'projects/agent-skills.md',
  cnpj: 'projects/cnpj-vo.ts',
  'cnpj-vo': 'projects/cnpj-vo.ts',
  kivid: 'career/kivid.log',
  kinvo: 'career/kinvo.log',
  corebiz: 'career/corebiz.log',
  edu: 'education.md',
  education: 'education.md',
  rec: 'recommendations.md',
  recommendations: 'recommendations.md',
  stack: 'stack.json',
  contact: 'contact.sh',
};

const stripExtension = (name: string): string => name.replace(/\.[^.]+$/, '');

/** Resolves a full `FileId`, project slug, or short alias against the active catalog. */
export function resolveFileTarget(
  raw: string,
  files: readonly WorkspaceFileMeta[],
  projects: readonly DynamicProject[] = []
): FileId | null {
  const key = raw.trim().toLowerCase();
  if (!key) return null;

  const exact = files.find((f) => f.id.toLowerCase() === key || f.name.toLowerCase() === key);
  if (exact) return exact.id;

  const projectMatch = projects.find((p) => p.slug.toLowerCase() === key);
  if (projectMatch) return projectMatch.fileId;

  if (key in FILE_ALIASES) {
    const aliased = FILE_ALIASES[key];
    if (files.some((f) => f.id === aliased)) return aliased;
  }

  const stemMatch = files.find((f) => stripExtension(f.name).toLowerCase() === key);
  return stemMatch?.id ?? null;
}

/** Autocompletes command names or dynamic file/project arguments for the terminal prompt. */
export function autocompleteTerminalInput(
  input: string,
  files: readonly WorkspaceFileMeta[],
  projects: readonly DynamicProject[] = []
): string {
  const trimmedStart = input.trimStart();
  if (!trimmedStart) return input;

  const parts = trimmedStart.split(/\s+/);
  if (parts.length === 1) {
    const match = TERMINAL_COMMAND_NAMES.find((cmd) => cmd.startsWith(parts[0].toLowerCase()));
    return match ? `${match} ` : input;
  }

  if (parts.length !== 2) return input;

  const [cmd, arg] = [parts[0].toLowerCase(), parts[1].toLowerCase()];
  if (cmd === 'open' || cmd === 'cd' || cmd === 'cat') {
    const fileIdSet = new Set(files.map((f) => f.id));
    const activeAliases = Object.entries(FILE_ALIASES)
      .filter(([, target]) => fileIdSet.has(target))
      .map(([alias]) => alias);
    const candidates = Array.from(
      new Set([...files.map((f) => f.id), ...projects.map((p) => p.slug), ...activeAliases])
    );
    const match = candidates.find((c) => c.toLowerCase().startsWith(arg));
    return match ? `${cmd} ${match}` : input;
  }

  if (cmd === 'cnpj') {
    const match = ['--gen', '--alpha', '--validate'].find((flag) => flag.startsWith(arg));
    return match ? `cnpj ${match}` : input;
  }

  if (cmd === 'lang') {
    const match = ['en', 'pt'].find((l) => l.startsWith(arg));
    return match ? `lang ${match}` : input;
  }

  return input;
}
