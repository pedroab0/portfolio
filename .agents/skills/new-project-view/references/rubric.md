# Project View Grading Rubric (0–100)

Use this rubric for Layer 3 skill benchmarks (`evals/evals.json`) and Layer 4 PR Scorecards.

## Pass Threshold

- **Pass floor:** **>= 80 / 100**
- **Critical failures allowed:** **0** (any single Critical failure fails the view regardless of score)

## Critical Failures (Automatic Fail)

1. Any loose `.tsx` file outside `index.tsx` under `src/components/`.
2. Any `.ts` or `.tsx` file in the view exceeding the **150-line** hard ceiling.
3. Missing `'use client'` directive or missing named export `<PascalName>ProjectView` in root `index.tsx`.
4. Any raw hex (`bg-[#...]`, `style={{ color: '#...' }}`) or `rgba()` styling literal in JSX.
5. Any `dangerouslySetInnerHTML`, `transition-all`, em-dash (`—`), dot-chain (` · `), shouting
   `uppercase tracking-widest` micro-label, explicit `any` type, `data-project-view="generic"`, or
   remote `<img src="http...">` URL in JSX.
6. Missing EN/PT parity or any residual `TODO(` marker.
7. Not registered under a `'projects/...'` key via `next/dynamic` in
   `src/components/views/projects/registry.ts`, or ignoring `project.live`.
8. Scope/layer leak: importing a sibling `*ProjectView` or `workspace/`/`modals/`, creating new
   `src/lib/` folders, editing `src/components/views/projects/index.ts`, or adding runtime npm deps.
9. Any failing check in `check-view.mts`, `pnpm verify:ci`, `sloplint.mjs` (`FAIL`), or
   `scripts/smoke-view.mts` (for live catalog repos: console errors, hydration warnings, or overflow).

## Scoring Breakdown (100 Points)

### 1. Domain Specificity & Grounding (30 pts)
- **25–30:** Deeply tailored to the repo's actual problem, types, CLI flags, or mechanics; 100% of
  flags, metrics, versions, and behaviors are grounded in repo context / `project.live` with zero
  hallucinated claims or generic filler.
- **15–24:** Accurate summary and domain labels, but interactive demo only partially reflects real
  repo capabilities or relies on generic placeholder examples.
- **0–14:** Generic template, fabricated metrics/features, or indistinguishable from
  `<GenericProjectView />` / another flagship lab.

### 2. Interactive Depth (25 pts)
- **21–25:** 1–2 crisp, responsive interactive elements with meaningful non-empty first paint,
  curated edge-case presets, deterministic real-time state/output mutation, and synchronized
  copyable snippet/command where relevant.
- **12–20:** Basic interactive toggle or tabs that change content, but shallow or static underneath.
- **0–11:** Broken controls, non-functional mock buttons, or purely static cards.

### 3. Breu Visual Fidelity (20 pts)
- **17–20:** Indistinguishable from flagship Breu Glass OS views: semantic tokens only, dynamic
  `PROJECT_ACCENT_STYLES[project.accent]`, `glass-panel` + `border-hairline` hierarchy, aligned
  `h-10` header controls, `0 FAIL / 0 WARN` in `sloplint.mjs`, clean spacing across desktop
  (`1440x900`) and mobile (`390x844`).
- **10–16:** Uses Breu tokens mostly well, with minor rhythm, density, `sloplint WARN`, or mobile
  alignment issues.
- **0–9:** Clashing aesthetics, unaligned controls, rainbow accents, or slop patterns.

### 4. Architecture & Code Quality (15 pts)
- **13–15:** Strict folder-per-component atomization, every `.tsx`/`.ts` file <= 100 lines
  (`0` warnings in `check-view.mts`), clean SoC (state in `use*.ts`, pure logic/presets in `*.ts`,
  thin declarative JSX), narrow typed props extending `CustomProjectViewProps`, resilient
  `project.live` fallbacks (including `downloads.total > 0` guard), minimal PR diff (`<ViewDir>` +
  `registry.ts` only).
- **8–12:** Passes hard ceiling (<= 150 lines) and typecheck, but stretches several files past 100
  lines or mixes simulation logic into JSX.
- **0–7:** Monolithic component, weak types, or leaky layer imports.

### 5. Accessibility & Bilingual Parity (10 pts)
- **9–10:** Natural, idiomatic EN & PT copy across every label, preset, and diagnostic state,
  semantic HTML (`type="button"`), keyboard-accessible controls with `:focus-visible`,
  `aria-pressed` / `aria-live="polite"` where state mutates, explicit `:disabled` styling,
  hydration-safe formatting (`formatCompactNumber`), and `onSelectSkill` wired if stack chips exist.
- **5–8:** Mostly translated and keyboard-usable, with minor awkward phrasing or missing ARIA cues.
- **0–4:** Untranslated strings, inaccessible clickable `<div>`s, or hydration mismatch risk.
