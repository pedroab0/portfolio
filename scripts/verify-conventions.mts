import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MAX_TSX_LINES = 150;
const RAW_HEX_STYLE_RE =
  /\[#[0-9a-fA-F]{3,8}\]|\b(?:className|style|color|background|backgroundColor|borderColor|fill|stroke)\s*[:=][^;\n]*#[0-9a-fA-F]{3,8}\b/;
const HOOK_COMPONENT_IMPORT_RE = /from\s+['"](?:@\/components\/|(?:\.\.\/)+components\/)/;
const UI_UPPER_IMPORT_RE =
  /from\s+['"](?:@\/components\/(?:views|modals|workspace)\/|(?:\.\.\/)+(?:views|modals|workspace)\/)/;

function walk(dir: string, predicate: (filePath: string) => boolean): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full, predicate));
    else if (entry.isFile() && predicate(full)) results.push(full);
  }
  return results.sort();
}

function rel(filePath: string): string {
  return path.relative(ROOT, filePath);
}

function isCommentLine(trimmed: string): boolean {
  return trimmed.startsWith('//') || trimmed.startsWith('*') || trimmed.startsWith('/*');
}

const errors: string[] = [];
const componentsDir = path.join(ROOT, 'src/components');
const libDir = path.join(ROOT, 'src/lib');
const hooksDir = path.join(ROOT, 'src/hooks');
const uiDir = path.join(ROOT, 'src/components/ui');
const srcDir = path.join(ROOT, 'src');

// 1. Zero loose .tsx outside index.tsx + line count + JSX hygiene in src/components/
const componentTsxFiles = walk(componentsDir, (f) => f.endsWith('.tsx'));
let maxComponentLines = 0;

for (const file of componentTsxFiles) {
  if (path.basename(file) !== 'index.tsx') {
    errors.push(`${rel(file)}: loose .tsx file outside folder-per-component index.tsx`);
  }
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  if (lines.length > maxComponentLines) maxComponentLines = lines.length;
  if (lines.length > MAX_TSX_LINES) {
    errors.push(`${rel(file)}: ${lines.length} lines exceeds hard ceiling of ${MAX_TSX_LINES}`);
  }
  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (isCommentLine(trimmed)) return;
    const loc = `${rel(file)}:${idx + 1}`;
    if (/\bdangerouslySetInnerHTML\b/.test(line)) {
      errors.push(`${loc}: banned dangerouslySetInnerHTML`);
    }
    if (/\btransition-all\b|transition\s*:\s*all\b/.test(line)) {
      errors.push(`${loc}: banned transition-all`);
    }
    if (/rgba\(/.test(line) || RAW_HEX_STYLE_RE.test(line)) {
      errors.push(`${loc}: raw hex or rgba() styling literal (use Breu semantic tokens)`);
    }
    if (line.includes('—')) {
      errors.push(`${loc}: banned em-dash (—) in JSX copy`);
    }
  });
}

// 2. Zero loose files directly under src/lib/
if (existsSync(libDir)) {
  for (const entry of readdirSync(libDir, { withFileTypes: true })) {
    if (entry.isFile() && !entry.name.startsWith('.')) {
      errors.push(`src/lib/${entry.name}: loose file directly under src/lib/ (use folder-per-lib)`);
    }
  }
}

// 3. Layer rule: src/hooks/ never imports src/components/
for (const file of walk(hooksDir, (f) => /\.(?:ts|tsx)$/.test(f))) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (HOOK_COMPONENT_IMPORT_RE.test(line)) {
      errors.push(`${rel(file)}:${idx + 1}: src/hooks/ must not import from src/components/`);
    }
  });
}

// 4. Layer rule: src/components/ui/ never imports views/, modals/, or workspace/
for (const file of walk(uiDir, (f) => /\.(?:ts|tsx)$/.test(f))) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (UI_UPPER_IMPORT_RE.test(line)) {
      errors.push(`${rel(file)}:${idx + 1}: src/components/ui/ must not import views/modals/workspace`);
    }
  });
}

// 5. Truth guardrail: zero banned claims anywhere in src/
for (const file of walk(srcDir, (f) => /\.(?:ts|tsx|css|json|md)$/.test(f))) {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/Butterfly Design System/i.test(line)) {
      errors.push(`${rel(file)}:${idx + 1}: banned claim "Butterfly Design System"`);
    }
  });
}

if (errors.length > 0) {
  console.error(`verify-conventions FAILED (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const err of errors) console.error(`  FAIL  ${err}`);
  process.exit(1);
}

console.log(
  `verify-conventions PASS: ${componentTsxFiles.length} component .tsx files checked (max ${maxComponentLines} lines), 0 convention violations.`
);
