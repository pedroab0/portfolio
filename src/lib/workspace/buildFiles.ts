import type {
  CareerEntry,
  CoreFileId,
  DynamicProject,
  FileId,
  LocalizedText,
  WorkspaceFileMeta,
} from './types.ts';

function coreFile(
  id: CoreFileId,
  language: string,
  tag: LocalizedText,
  summary: LocalizedText
): WorkspaceFileMeta {
  return { id, name: id, folder: 'root', language, tag, summary };
}

const OVERVIEW_FILE = coreFile('overview.md', 'Markdown', { en: 'start', pt: 'início' }, {
  en: 'Profile, workspace telemetry, featured projects, and career highlights',
  pt: 'Perfil, telemetria do workspace, projetos em destaque e destaques de carreira',
});

const EDUCATION_FILE = coreFile('education.md', 'Markdown', { en: 'academic', pt: 'formação' }, {
  en: 'Systems Analysis and Development degree, Credly badges, and verified certificates',
  pt: 'Graduação em Análise e Desenvolvimento de Sistemas, badges Credly e certificados',
});

const STACK_FILE = coreFile('stack.json', 'JSON', { en: 'skills', pt: 'stack' }, {
  en: 'Core languages, state, styling, testing, observability, and cloud tooling',
  pt: 'Linguagens core, estado, estilização, testes, observabilidade e infra',
});

const CONTACT_FILE = coreFile('contact.sh', 'Shell', { en: 'links', pt: 'contato' }, {
  en: 'Direct email, GitHub, LinkedIn, location, and resume download',
  pt: 'E-mail direto, GitHub, LinkedIn, localização e download do currículo',
});

const stripPrefix = (fileId: string, prefix: string): string =>
  fileId.startsWith(prefix) ? fileId.slice(prefix.length) : fileId;

/** Builds the ordered workspace file catalog from dynamic projects, careers, and core files. */
export function buildWorkspaceFiles(
  projects: readonly DynamicProject[],
  careers: readonly CareerEntry[],
  recommendationCount: number
): WorkspaceFileMeta[] {
  const count = Math.max(0, Math.floor(recommendationCount));
  const recommendationsFile = coreFile(
    'recommendations.md',
    'Markdown',
    {
      en: `${count} ${count === 1 ? 'review' : 'reviews'}`,
      pt: `${count} ${count === 1 ? 'recomendação' : 'recomendações'}`,
    },
    {
      en: 'Verified LinkedIn recommendations from engineering directors, tech leads, and peers',
      pt: 'Recomendações reais do LinkedIn de diretores, tech leads e colegas de engenharia',
    }
  );

  const projectFiles: WorkspaceFileMeta[] = [...projects]
    .sort((a, b) => a.order - b.order)
    .map((p) => ({
      id: p.fileId,
      name: stripPrefix(p.fileId, 'projects/'),
      folder: 'projects',
      language: p.language,
      tag: p.tag,
      summary: p.summary,
    }));

  const careerFiles: WorkspaceFileMeta[] = careers.map((c) => ({
    id: c.id,
    name: stripPrefix(c.id, 'career/'),
    folder: 'career',
    language: 'Log',
    tag: c.badge,
    summary: c.summary,
  }));

  return [
    OVERVIEW_FILE,
    ...projectFiles,
    ...careerFiles,
    EDUCATION_FILE,
    recommendationsFile,
    STACK_FILE,
    CONTACT_FILE,
  ];
}

/** Type guard verifying that a string matches a file ID in the active workspace catalog. */
export function isValidWorkspaceFileId(
  id: string,
  files: readonly WorkspaceFileMeta[]
): id is FileId {
  return files.some((file) => file.id === id);
}
