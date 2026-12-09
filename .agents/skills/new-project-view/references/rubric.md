# Project View Grading Rubric (0–100)

Use this rubric for Layer 3 skill benchmarks (`evals/evals.json`) and Layer 4 PR Scorecards.

## Pass Threshold

- **Pass floor:** **>= 80 / 100**
- **Critical failures allowed:** **0** (any single Critical failure fails the view regardless of score)

## Critical Failures (Automatic Fail)

1. Any loose `.tsx` file outside `index.tsx` under `src/components/`.
2. Any file exceeding the **150-line** hard ceiling.
3. Any raw hex (`bg-[#...]`, `style={{ color: '#...' }}`) or `rgba()` styling literal in JSX.
4. Any `dangerouslySetInnerHTML`, `transition-all`, em-dash (`—`) in JSX copy, or remote README image.
5. Missing EN/PT parity or any residual `TODO(` marker.
6. Not registered via `next/dynamic` in `src/components/views/projects/registry.ts`, or ignoring `project.live`.
7. Any failing check in `check-view.mts`, `pnpm verify:ci`, or `scripts/smoke-view.mts` (including
   console errors, hydration warnings, or horizontal overflow).

## Scoring Breakdown (100 Points)

### 1. Domain Specificity (30 pts)
- **25–30:** Deeply tailored to the repo's actual problem, types, CLI flags, or mechanics; all claims
  and examples are grounded directly in repo sources; zero generic filler.
- **15–24:** Accurate summary and domain labels, but interactive demo only partially reflects real
  repo capabilities.
- **0–14:** Generic template or indistinguishable from `<GenericProjectView />` / another flagship lab.

### 2. Interactive Depth (25 pts)
- **21–25:** 1–2 crisp, responsive interactive elements with meaningful initial state, edge-case
  presets, real-time state/output mutation, and synchronized copyable snippet/command where relevant.
- **12–20:** Basic interactive toggle or tabs that change content, but shallow or static underneath.
- **0–11:** Broken controls, non-functional mock buttons, or purely static cards.

### 3. Breu Visual Fidelity (20 pts)
- **17–20:** Indistinguishable from flagship Breu Glass OS views: semantic tokens only, disciplined
  single accent, `glass-panel` + `border-hairline` hierarchy, aligned `h-10` controls, clean spacing
  across desktop (`1440x900`) and mobile (`390x844`), zero visual clutter.
- **10–16:** Uses Breu tokens mostly well, with minor rhythm, density, or mobile alignment issues.
- **0–9:** Clashing aesthetics, unaligned controls, rainbow accents, or slop patterns.

### 4. Architecture & Code Quality (15 pts)
- **13–15:** Strict folder-per-component atomization, every `.tsx`/`.ts` file <= 100 lines, clean
  SoC (state in `use*.ts` or pure helper modules, thin declarative JSX), narrow typed props, zero
  new runtime npm dependencies, resilient `project.live` fallback handling.
- **8–12:** Passes hard ceiling (<= 150 lines) and typecheck, but mixes state/formatting into JSX
  or stretches several files past 100 lines.
- **0–7:** Monolithic component, weak types (`any`), or leaky layer imports.

### 5. Accessibility & Bilingual Parity (10 pts)
- **9–10:** Natural, idiomatic EN & PT copy across every label/preset/error state, semantic HTML,
  keyboard-accessible controls with `:focus-visible`, `aria-pressed`/`aria-live` where appropriate,
  explicit `:disabled` styling, hydration-safe formatting.
- **5–8:** Mostly translated and keyboard-usable, with minor awkward phrasing or missing ARIA cues.
- **0–4:** Untranslated strings, inaccessible clickable `<div>`s, or hydration mismatch risk.
