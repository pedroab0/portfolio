---
name: new-project-view
description: >-
  Create a new bespoke interactive Breu Glass OS project view in this portfolio for a GitHub
  repository, or upgrade a repository currently rendered by GenericProjectView into a dedicated
  custom *ProjectView registered in src/components/views/projects/registry.ts. Trigger whenever
  the user asks to build a custom showcase tab, interactive lab, or playground for a GitHub
  project (including newly discovered topic:portfolio repos), scaffold a new *ProjectView folder,
  or execute the automated project-view PR generation workflow in English or Portuguese. Do NOT
  trigger for bugfixes or small visual tweaks to existing flagship views or GenericProjectView,
  for editing .portfolio.json metadata alone, for adding generic primitives in src/components/ui/,
  or for non-project tabs (overview, career, education, stack, recommendations, contact).
---

# New Project View (Breu Glass OS)

Build a bespoke, interactive project view for a public `pedroab0` GitHub repository that matches
the craft of the four flagship labs (`BreuProjectView`, `SwrCatalystProjectView`,
`AgentSkillsProjectView`, `CnpjVoProjectView`), strictly honoring `AGENTS.md` and the 4-layer
verification protocol.

## Mandatory Pre-Read

Before designing or writing any code, read the three bundled references:
1. [`references/breu-design-spec.md`](references/breu-design-spec.md) — Breu semantic tokens,
   `PROJECT_ACCENT_STYLES`, reusable `src/components/ui/` primitives, `sloplint` traps, and banned
   visual anti-patterns.
2. [`references/interactive-patterns.md`](references/interactive-patterns.md) — 4 domain-specific
   interactive lab archetypes, anti-cloning boundaries, grounding, and accessibility/hydration rules.
3. [`references/rubric.md`](references/rubric.md) — 0–100 objective grading rubric (pass floor:
   **>= 80** with **zero Critical failures**).

## Step-by-Step Workflow

### Step 1: Inspect Real Repository Evidence
Gather grounded facts before designing anything. Check sources in this priority order:
1. **`.tmp/repo-context/` first (CI / fixture mode):** If `.tmp/repo-context/` exists (`repo.json`,
   `README.md`, `package.json`, `portfolio.json`, `tree.txt`), read those local files directly —
   avoid redundant `gh api` calls when the workflow or eval harness already fetched context.
2. **Local checkout or GitHub API (interactive mode):** Otherwise inspect via local checkout or
   `gh api repos/pedroab0/<repo>` (metadata, `README.md`, `package.json`, `.portfolio.json`, and
   2–4 core source files to understand real domain mechanics, CLI flags, types, or edge cases).

**Grounding rule:** Every CLI flag, parser type, exit code, version, license, dependency count, or
metric shown in the view must come from actual repository evidence or `project.live`. Never invent
star counts, download totals, benchmarks, or undocumented options, and never render remote badge
images (`https://img.shields.io/...`, etc.) from READMEs — remote `<img>` URLs violate the app's
strict CSP (`img-src 'self' data: https://images.credly.com`).

### Step 2: Design a Domain-Specific Interactive Lab
Select **1–2 genuine interactive moments** tailored to what this repository actually does using
`references/interactive-patterns.md`:
- Prefer dogfooding pure zero-dependency browser-safe TypeScript logic co-located inside the view
  folder (add **zero** runtime npm dependencies).
- Never replicate `<GenericProjectView />` (static metadata + bullets only fails the rubric) and
  never clone a flagship lab verbatim (`BreuSwatchGrid`, `SwrMutationSimulator`,
  `AgentCliBuilder`, `CnpjPlayground`).
- Every interactive control must mutate visible state/DOM deterministically with zero network calls
  and deterministic initial state (no `Math.random()` or `Date.now()` on first render).

### Step 3: Scaffold the Self-Contained Atomic View Folder
Create `src/components/views/projects/<PascalName>ProjectView/` using the recursive
folder-per-component structure from `AGENTS.md`:

```text
src/components/views/projects/<PascalName>ProjectView/
├── index.tsx              # 'use client', named export <PascalName>ProjectView (<= 100 lines)
├── types.ts               # Extends CustomProjectViewProps from '../registry' + local domain types
├── helpers.ts             # Optional co-located pure logic/presets/formatters (<= 100 lines each)
├── use*.ts                # Optional co-located stateful hook (<= 100 lines)
└── components/
    ├── index.ts           # Barrel exporting atomic children
    └── <ChildName>/
        ├── index.tsx      # Single-purpose interactive or layout child (<= 100 lines)
        └── types.ts
```

Key architectural rules (and why they matter):
- **0 loose `.tsx` files** outside `index.tsx` anywhere under `src/components/` — CI fails on any
  loose `.tsx` file.
- **File budget <= 100 lines** for every `.tsx` and `.ts` file (hard ceiling **150 lines**) —
  `check-view.mts` warns above 100 lines and fails above 150 lines; split presets, pure logic, and
  sub-panes early so every module stays focused and reviewable.
- **`'use client'` + matching named export:** Root `index.tsx` must start with `'use client';` and
  export `function <PascalName>ProjectView` matching the folder name so `registry.ts` dynamic
  import resolution never breaks at runtime.
- **Self-contained PR scope:** Keep all helpers, hooks, and presets inside
  `src/components/views/projects/<PascalName>ProjectView/`. Do not create new `src/lib/` folders,
  do not import sibling `*ProjectView` folders or `workspace/`/`modals/`, and do not add npm deps.
- **Dynamic accent & live telemetry (`project.live`):** Resolve accent tokens via
  `PROJECT_ACCENT_STYLES[project.accent]` (`@/data/accents`) with a fallback accent so `.portfolio.json`
  accent overrides stay in sync. Consume `project.live` (`stars`, `latestRelease`, `npmVersion`,
  `dependencyCount`, `license`, `downloads`) with null-safe fallbacks, and render `<DownloadCounter />`
  only when `downloads && downloads.total > 0`. When displaying stack chips, wire `onSelectSkill`
  from `CustomProjectViewProps` so chips cross-link to `stack.json`.
- **Full EN / PT parity:** Localize every heading, button, preset, diagnostic message, error state,
  empty state, and `aria-label` via `lang === 'en'` / `[lang]`. Leave zero `TODO(` markers.
- **Breu visual & `sloplint` hygiene:** Use Breu semantic tokens exclusively (zero raw hex/`rgba()`,
  zero `transition-all`, zero `dangerouslySetInnerHTML`, zero em-dashes `—`, zero `A · B · C`
  dot chains, zero `uppercase tracking-widest` shouting labels, zero `any` types). Keep prose words
  in body sans and reserve `font-mono` for code, paths, CLI flags, and numeric values (`tnum`) so
  `sloplint` stays clean (`0 FAIL`, `0 WARN`).

### Step 4: Register One Entry in `registry.ts`
Add a single lazy `next/dynamic` import and registry key in `src/components/views/projects/registry.ts`:

```ts
const <PascalName>ProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./<PascalName>ProjectView').then((m) => m.<PascalName>ProjectView)
);

export const PROJECT_VIEW_REGISTRY: Record<string, ComponentType<CustomProjectViewProps>> = {
  // ...existing entries
  'projects/<file-name>': <PascalName>ProjectView,
};
```

**Do not touch `src/components/views/projects/index.ts`**, `WorkspaceViewRenderer`, `ExplorerTree`,
`CommandPalette`, or `Terminal`. Views are discovered automatically through `PROJECT_VIEW_REGISTRY`
and `WorkspaceCatalog`, and `.github/workflows/generate-project-view.yml` intentionally stages only
`<PascalName>ProjectView/` and `registry.ts` so automated PRs stay minimal and conflict-free.

### Step 5: Execute the 4-Layer Quality & Evaluation Protocol

Run every applicable layer in order and fix all errors and warnings before finalizing:

1. **Layer 1 — Deterministic per-view & repo CI gates:**
   ```bash
   node .agents/skills/new-project-view/scripts/check-view.mts src/components/views/projects/<PascalName>ProjectView
   pnpm verify:ci
   ```
   Confirm `check-view.mts` prints **PASS** with **0 errors and 0 warnings** (every file <= 100 lines).
   When running locally with Hallmark installed, run `sloplint.mjs` on the full `src` tree (not on a
   single subfolder, because global `:focus-visible` rules live in `src/app/styles/base.css`):
   ```bash
   node ~/.agents/skills/hallmark/scripts/sloplint.mjs src --scope app --genre modern-minimal
   ```
   Note: `sloplint.mjs` may exit non-zero due to pre-existing repo-wide `REFLEX` hints; the required
   gate is **0 FAIL** repo-wide and **0 FAIL / 0 WARN** inside your new `<PascalName>ProjectView`.
2. **Layer 2 — Real browser smoke & screenshot gate (Playwright, for live catalog repos):**
   When the target repository is present in `WorkspaceCatalog` (published on GitHub with
   `topic:portfolio` or in `baselines.ts`), start the built app (`pnpm start -p 3098`) and run:
   ```bash
   node scripts/smoke-view.mts --file=projects/<file-name> --url=http://localhost:3098 --out=.tmp/smoke --expect-custom
   ```
   Confirm **0 console/page errors**, **0 horizontal overflow** at desktop (`1440x900`) and mobile
   (`390x844`) across EN & PT, interactive control responsiveness, and inspect the saved PNGs.
   (For offline/synthetic benchmark repos not yet published on GitHub, note that `smoke-view.mts`
   runs in CI once the repo is live.)
3. **Layer 3 — Skill benchmark & trigger maintenance (only when editing this skill):**
   Validate skill edits against `evals/evals.json` (4 archetypes with `.tmp/repo-context/` fixtures
   under `evals/fixtures/`) and `evals/trigger-evals.json` (20 EN/PT positive & near-miss prompts).
4. **Layer 4 — Honest PR Scorecard self-assessment:**
   Grade the finished view against `references/rubric.md`. If total score < **80 / 100** or any
   Critical failure exists, iterate before opening the PR.

## PR Scorecard Template

Write this filled scorecard to `.tmp/pr-scorecard.md` (in CI) or include it in the PR/final summary:

```markdown
## Project View Scorecard — `<PascalName>ProjectView`

- **Target repo:** `pedroab0/<repo-slug>` (`projects/<file-name>`)
- **Interactive lab rationale:** <1–2 sentences explaining why this lab fits the repo's unique mechanics>

### Deterministic & Browser Gates
- [x] `check-view.mts`: PASS (<N> files, max <L> lines, 0 errors, 0 warnings)
- [x] `pnpm verify:ci`: PASS (conventions + unit tests + typecheck + next build)
- [x] `scripts/smoke-view.mts`: PASS (desktop 1440x900 & mobile 390x844, EN & PT, 0 console errors, 0 overflow)

### Rubric Self-Assessment (`references/rubric.md`)
| Criterion | Score | Notes |
|---|---:|---|
| Domain Specificity & Grounding (30) | /30 | |
| Interactive Depth (25) | /25 | |
| Breu Visual Fidelity (20) | /20 | |
| Architecture & Code Quality (15) | /15 | |
| Accessibility & Bilingual Parity (10) | /10 | |
| **Total (Pass floor >= 80, 0 Critical)** | **/100** | |

### Screenshots
- Desktop EN / PT & Mobile EN / PT attached in workflow artifact (`smoke-screenshots-<repo-slug>`).
```
