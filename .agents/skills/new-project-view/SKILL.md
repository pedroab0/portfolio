---
name: new-project-view
description: >-
  Build or upgrade a bespoke interactive Breu Glass OS project view in this portfolio for a GitHub
  repository (e.g., creating a custom lab, replacing GenericProjectView, scaffolding a new
  *ProjectView folder, or registering a new showcase tab in src/components/views/projects/registry.ts).
  Use whenever the user asks to add a custom project view, create an interactive lab/playground for a
  repo, upgrade a discovered topic:portfolio project from GenericProjectView, or run the PR view
  generation workflow (in English or Portuguese).
---

# New Project View (Breu Glass OS)

Generate a bespoke, interactive project view for a public `pedroab0` GitHub repository that looks
handcrafted alongside the four flagship labs (`BreuProjectView`, `SwrCatalystProjectView`,
`AgentSkillsProjectView`, `CnpjVoProjectView`), strictly honoring `AGENTS.md` and the 4-layer
verification protocol.

## Mandatory Pre-Read

Before writing any code, read these bundled references:
1. [`references/breu-design-spec.md`](references/breu-design-spec.md) — exact semantic tokens,
   reusable primitives in `src/components/ui/`, and banned visual anti-patterns.
2. [`references/interactive-patterns.md`](references/interactive-patterns.md) — domain-specific
   interactive lab archetypes and anti-cloning rules.
3. [`references/rubric.md`](references/rubric.md) — 0–100 objective grading rubric (pass floor:
   **>= 80** with **zero Critical failures**).

## Step-by-Step Workflow

### Step 1: Inspect the Target Repository
Gather real evidence from the repository before designing anything (via `gh api`, GitHub REST API,
or local checkout when available):
- Repository metadata (`name`, `description`, `language`, `topics`, `homepage`, `license`, `default_branch`).
- `README.md` (problem statement, architecture, CLI/API examples, edge cases).
- `package.json` or primary manifest (`name`, `version`, `bin`, `exports`, `dependencies`).
- 2–4 core source files to understand real domain mechanics (types, algorithms, CLI flags, tokens).
- Optional `.portfolio.json` manifest if present.

Never invent metrics, download counts, benchmarks, or features not grounded in the repo.

### Step 2: Design a Domain-Specific Interactive Lab
Select **1–2 genuine interactive elements** mapped to the repository's real domain using
`references/interactive-patterns.md`:
- Prefer dogfooding pure zero-dependency browser-safe logic when feasible (keep runtime deps at 0).
- Never duplicate `<GenericProjectView />` (static metadata + bullets only is an automatic failure).
- Never clone an existing flagship lab's UI verbatim (`BreuSwatchGrid`, `SwrMutationSimulator`,
  `AgentCliBuilder`, `CnpjPlayground`).
- Every interactive control must mutate visible state/DOM deterministically without network calls.

### Step 3: Scaffold the Atomic View Folder
Create `src/components/views/projects/<PascalName>ProjectView/` following the folder-per-component
template in `AGENTS.md`:

```text
src/components/views/projects/<PascalName>ProjectView/
├── index.tsx              # Thin presentation view consuming CustomProjectViewProps (<= 100 lines)
├── types.ts               # View props (extends CustomProjectViewProps) & local domain types
├── helpers.ts             # Optional co-located pure logic/simulation module (keep self-contained; do not create new src/lib/ folders)
├── use*.ts                # Optional co-located stateful hook (SoC)
└── components/
    ├── index.ts           # Barrel exporting atomic children
    └── <ChildName>/
        ├── index.tsx      # Single-purpose interactive or layout child (<= 100 lines)
        └── types.ts
```

Hard architectural constraints:
- **0 loose `.tsx` files** outside `index.tsx` anywhere under `src/components/`.
- **Atomic file budget:** target **<= 100 lines** per `.tsx`/`.ts` file (hard ceiling **150 lines**).
- **Live telemetry (`project.live`):** consume `project.live.stars`, `latestRelease`, `npmVersion`,
  `dependencyCount`, `license`, and `downloads` with resilient static fallbacks (never crash when null).
- **Full EN / PT parity:** translate every visible label, aria-label, preset, error state, and empty
  state via `lang === 'en'` / `[lang]`. Leave **zero** `TODO(pt)` or placeholder markers.
- **Strict Breu visual hygiene:** semantic tokens only (`bg-canvas`, `bg-panel`, `text-ink`,
  `text-syn-*`, `bg-tint-*`, `border-hairline`), zero raw hex/rgba styling, zero `transition-all`,
  zero `dangerouslySetInnerHTML`, zero em-dashes (`—`), zero multi-dot chains (`A · B · C`), zero
  remote README images (preserve CSP `img-src 'self' data: https://images.credly.com`).

### Step 4: Register One Line in `registry.ts`
Add a single lazy-loaded `next/dynamic` entry in `src/components/views/projects/registry.ts`:

```ts
const <PascalName>ProjectView = dynamic<CustomProjectViewProps>(() =>
  import('./<PascalName>ProjectView').then((m) => m.<PascalName>ProjectView)
);

export const PROJECT_VIEW_REGISTRY: Record<string, ComponentType<CustomProjectViewProps>> = {
  // ...existing entries
  'projects/<repo-slug>.md': <PascalName>ProjectView,
};
```

Do not touch `WorkspaceViewRenderer`, `ExplorerTree`, `CommandPalette`, or `Terminal` — they all
discover registered views automatically through `PROJECT_VIEW_REGISTRY` and `WorkspaceCatalog`.

### Step 5: Execute the 4-Layer Quality & Evaluation Protocol

Run every layer in order and fix all failures before finalizing or opening a PR:

1. **Layer 1 — Deterministic per-view & repo gates:**
   ```bash
   node .agents/skills/new-project-view/scripts/check-view.mts src/components/views/projects/<PascalName>ProjectView
   pnpm verify:ci
   ```
   When running locally with Hallmark installed, also run:
   ```bash
   node ~/.agents/skills/hallmark/scripts/sloplint.mjs src --scope app --genre modern-minimal
   ```
2. **Layer 2 — Real browser smoke & visual gate (Playwright):**
   Start the built app (`pnpm start -p 3098`) and run:
   ```bash
   node scripts/smoke-view.mts --file=projects/<repo-slug>.md --url=http://localhost:3098 --out=.tmp/smoke
   ```
   Confirm **0 console/page errors**, **0 horizontal overflow** at desktop (`1440x900`) and mobile
   (`390x844`) across EN & PT, interactive control responsiveness, and inspect the saved PNGs.
3. **Layer 3 — Skill benchmark & trigger maintenance (when editing this skill):**
   Validate changes against `evals/evals.json` (3 synthetic repo archetypes) and
   `evals/trigger-evals.json` (16 EN/PT trigger prompts).
4. **Layer 4 — PR Scorecard self-assessment:**
   Grade the finished view honestly against `references/rubric.md`. If total score < **80 / 100** or
   any Critical failure is present, iterate before opening the PR.

## PR Scorecard Template

Include this filled scorecard in the Pull Request description (or final summary):

```markdown
## Project View Scorecard — `<PascalName>ProjectView`

- **Target repo:** `pedroab0/<repo-slug>` (`projects/<repo-slug>.md`)
- **Interactive lab rationale:** <1–2 sentences explaining why this lab fits the repo's unique mechanics>

### Deterministic & Browser Gates
- [x] `check-view.mts`: PASS (<N> files, max <L> lines)
- [x] `pnpm verify:ci`: PASS (conventions + unit tests + typecheck + next build)
- [x] `scripts/smoke-view.mts`: PASS (desktop 1440x900 & mobile 390x844, EN & PT, 0 console errors, 0 overflow)

### Rubric Self-Assessment (`references/rubric.md`)
| Criterion | Score | Notes |
|---|---:|---|
| Domain Specificity (30) | /30 | |
| Interactive Depth (25) | /25 | |
| Breu Visual Fidelity (20) | /20 | |
| Architecture & Code Quality (15) | /15 | |
| Accessibility & Bilingual Parity (10) | /10 | |
| **Total (Pass floor >= 80, 0 Critical)** | **/100** | |

### Screenshots
- Desktop EN / PT & Mobile EN / PT attached in workflow artifact (`smoke-screenshots-<repo-slug>`).
```
