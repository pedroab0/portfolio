import { CAREER_ENTRIES } from '../../data/career/index.ts';
import { RECOMMENDATIONS } from '../../data/recommendations.ts';
import { getCredlyBadges } from '../credly/index.ts';
import { getDownloadsForProjects } from '../downloads/index.ts';
import { discoverPortfolioProjects } from '../github/index.ts';
import { fetchNpmPackageMeta } from '../npm/index.ts';
import { syncBreuMeta, syncSkillsCatalog } from '../repoSync/index.ts';
import { buildWorkspaceFiles } from './buildFiles.ts';
import type { DynamicProject, WorkspaceCatalog } from './types.ts';

/**
 * Assembles the complete server-side workspace catalog from live GitHub, npm,
 * download registries, Credly, and repo-sync sources with graceful fallbacks.
 */
export async function getWorkspaceCatalog(): Promise<WorkspaceCatalog> {
  const [projects, credly, skillsCatalog, breuMeta] = await Promise.all([
    discoverPortfolioProjects(),
    getCredlyBadges(),
    syncSkillsCatalog(),
    syncBreuMeta(),
  ]);

  const [npmMetas, downloadsBySlug] = await Promise.all([
    Promise.all(
      projects.map((project) =>
        project.npmPackage ? fetchNpmPackageMeta(project.npmPackage) : Promise.resolve(null)
      )
    ),
    getDownloadsForProjects(projects),
  ]);

  const enrichedProjects: DynamicProject[] = projects.map((project, index) => {
    const npmMeta = npmMetas[index];
    const downloads = downloadsBySlug[project.slug];
    const missingNpm = Boolean(project.npmPackage) && npmMeta === null;
    const partialDownloads = downloads?.source === 'fallback' || downloads?.source === 'partial';
    const source =
      project.live.source === 'live' && (missingNpm || partialDownloads)
        ? 'partial'
        : project.live.source;

    if (!npmMeta && !downloads && source === project.live.source) return project;

    return {
      ...project,
      live: {
        ...project.live,
        source,
        npmVersion: npmMeta?.version ?? project.live.npmVersion,
        dependencyCount: npmMeta?.dependencyCount ?? project.live.dependencyCount,
        license: npmMeta?.license ?? project.live.license,
        ...(downloads ? { downloads } : {}),
      },
    };
  });

  const files = buildWorkspaceFiles(enrichedProjects, CAREER_ENTRIES, RECOMMENDATIONS.length);

  return {
    files,
    projects: enrichedProjects,
    credlyBadges: credly.badges,
    credlySource: credly.source,
    skillsCatalog,
    breuMeta,
  };
}
