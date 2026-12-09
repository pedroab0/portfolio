import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export interface ViewAuditResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
  fileLineCounts: Record<string, number>;
}

const MAX_HARD_LINES = 150;
const MAX_TARGET_LINES = 100;
const RAW_HEX_STYLE_RE =
  /\[#[0-9a-fA-F]{3,8}\]|\b(?:className|style|color|background|backgroundColor|borderColor|fill|stroke)\s*[:=][^;\n]*#[0-9a-fA-F]{3,8}\b/;
const BILINGUAL_RE = /\blang\s*===\s*['"](?:en|pt)['"]|\bisEn\b|\bLocalizedText\b|\[lang\]/;
const REMOTE_IMG_RE = /<img\b[^>]*\bsrc\s*=\s*(?:['"]https?:\/\/|\{[^}]*https?:\/\/)/i;
const ANY_TYPE_RE = /:\s*any\b|\bas\s+any\b/;
const SHOUTING_LABEL_RE = /\buppercase\b[^"'\n]*\btracking-widest\b|\btracking-widest\b[^"'\n]*\buppercase\b/;
const UPPER_LAYER_IMPORT_RE =
  /from\s+['"](?:@\/components\/(?:workspace|modals)\/|(?:\.\.\/)+(?:workspace|modals)\/)/;
const SIBLING_VIEW_IMPORT_RE =
  /from\s+['"](?:@\/components\/views\/projects\/|\.\.\/)(?!registry['"]|[./])[A-Z][A-Za-z0-9]*ProjectView\b/;

function collectFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full));
    else if (entry.isFile() && /\.(?:tsx|ts)$/.test(entry.name)) out.push(full);
  }
  return out.sort();
}

function isCommentLine(trimmed: string): boolean {
  return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*');
}

export function auditProjectView(viewDir: string, registryPath: string): ViewAuditResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const fileLineCounts: Record<string, number> = {};
  const resolvedDir = path.resolve(viewDir);
  const viewName = path.basename(resolvedDir);

  if (!existsSync(resolvedDir) || !statSync(resolvedDir).isDirectory()) {
    return { ok: false, errors: [`View directory does not exist: ${viewDir}`], warnings, fileLineCounts };
  }
  const rootIndex = path.join(resolvedDir, 'index.tsx');
  if (!existsSync(rootIndex)) {
    errors.push(`${viewName}: missing root index.tsx`);
  }

  const files = collectFiles(resolvedDir);
  let hasBilingual = false;
  let hasProjectLive = false;

  for (const file of files) {
    const rel = path.relative(resolvedDir, file);
    const content = readFileSync(file, 'utf8');
    const lines = content.split(/\r?\n/);
    fileLineCounts[rel] = lines.length;

    if (file.endsWith('.tsx') && path.basename(file) !== 'index.tsx') {
      errors.push(`${rel}: loose .tsx file outside folder-per-component index.tsx`);
    }
    if (lines.length > MAX_HARD_LINES) {
      errors.push(`${rel}: ${lines.length} lines exceeds hard ceiling of ${MAX_HARD_LINES}`);
    } else if (lines.length > MAX_TARGET_LINES) {
      warnings.push(`${rel}: ${lines.length} lines exceeds target budget of ${MAX_TARGET_LINES}`);
    }

    if (rel === 'index.tsx') {
      if (!/^['"]use client['"];?/m.test(content)) {
        errors.push(`index.tsx: missing 'use client' directive required for interactive project views`);
      }
      if (!new RegExp(`export\\s+(?:function|const)\\s+${viewName}\\b`).test(content)) {
        errors.push(`index.tsx: missing named export matching folder name (${viewName})`);
      }
    }

    if (BILINGUAL_RE.test(content)) hasBilingual = true;

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      const loc = `${rel}:${idx + 1}`;
      if (/\bTODO\(/.test(line)) errors.push(`${loc}: residual TODO( marker`);
      if (isCommentLine(trimmed)) return;
      if (/\bproject\.live\b/.test(line)) hasProjectLive = true;
      if (ANY_TYPE_RE.test(line)) errors.push(`${loc}: banned explicit any type`);
      if (UPPER_LAYER_IMPORT_RE.test(line)) {
        errors.push(`${loc}: layer violation importing workspace/ or modals/ from a project view`);
      }
      if (SIBLING_VIEW_IMPORT_RE.test(line)) {
        errors.push(`${loc}: cross-view coupling importing a sibling *ProjectView`);
      }
      if (!file.endsWith('.tsx')) return;
      if (/\bdangerouslySetInnerHTML\b/.test(line)) errors.push(`${loc}: banned dangerouslySetInnerHTML`);
      if (/\btransition-all\b|transition\s*:\s*all\b/.test(line)) {
        errors.push(`${loc}: banned transition-all (animate explicit properties)`);
      }
      if (/rgba\(/.test(line) || RAW_HEX_STYLE_RE.test(line)) {
        errors.push(`${loc}: raw hex or rgba() styling literal (use Breu semantic tokens)`);
      }
      if (REMOTE_IMG_RE.test(line)) errors.push(`${loc}: banned remote <img> URL (violates strict CSP)`);
      if (/data-project-view\s*=\s*['"]generic['"]/.test(line)) {
        errors.push(`${loc}: banned data-project-view="generic" attribute on a custom project view`);
      }
      if (SHOUTING_LABEL_RE.test(line)) {
        errors.push(`${loc}: banned shouting micro-label (uppercase + tracking-widest)`);
      }
      if (line.includes('—')) errors.push(`${loc}: banned em-dash (—) in JSX copy`);
      if (line.includes(' · ')) errors.push(`${loc}: banned dot-joined metadata chain (·) in JSX copy`);
    });
  }

  if (!hasBilingual) errors.push(`${viewName}: missing bilingual EN/PT branching (lang === 'en' / [lang])`);
  if (!hasProjectLive) errors.push(`${viewName}: missing live telemetry consumption (project.live)`);

  if (!existsSync(registryPath)) {
    errors.push(`registry file not found: ${registryPath}`);
  } else {
    const regContent = readFileSync(registryPath, 'utf8');
    const importRe = new RegExp(`dynamic[\\s\\S]{0,160}import\\(['"]\\.\\/${viewName}['"]\\)`);
    const mapBlock = regContent.match(/PROJECT_VIEW_REGISTRY[\s\S]*?\{([\s\S]*?)\}/)?.[1] ?? '';
    const keyRe = new RegExp(`['"]projects\\/[^'"]+['"]\\s*:\\s*${viewName}\\b`);
    if (!importRe.test(regContent) || !keyRe.test(mapBlock)) {
      errors.push(
        `${viewName}: not registered under a 'projects/...' key via dynamic() inside PROJECT_VIEW_REGISTRY in ${path.basename(registryPath)}`
      );
    }
  }

  return { ok: errors.length === 0, errors, warnings, fileLineCounts };
}

function runCli(): void {
  const [viewArg, regArg] = process.argv.slice(2);
  if (!viewArg) {
    console.error('Usage: node .agents/skills/new-project-view/scripts/check-view.mts <ViewDir> [registryPath]');
    process.exit(1);
  }
  const registryPath = path.resolve(regArg ?? 'src/components/views/projects/registry.ts');
  const result = auditProjectView(viewArg, registryPath);
  const fileCount = Object.keys(result.fileLineCounts).length;
  const maxLines = Math.max(0, ...Object.values(result.fileLineCounts));
  console.log(`check-view (${path.basename(viewArg)}): ${fileCount} files scanned, max ${maxLines} lines`);
  for (const w of result.warnings) console.warn(`  WARN  ${w}`);
  for (const e of result.errors) console.error(`  FAIL  ${e}`);
  if (!result.ok) process.exit(1);
  console.log('  PASS  All per-view deterministic checks passed.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
  runCli();
}
