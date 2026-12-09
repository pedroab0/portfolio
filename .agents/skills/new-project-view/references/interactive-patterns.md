# Interactive Lab Patterns by Project Archetype

Every bespoke project view must justify its existence over `<GenericProjectView />` by giving
visitors **1–2 genuine interactive moments** directly rooted in what the repository actually does.

## Anti-Cloning & Grounding Rules

1. **Never replicate `<GenericProjectView />`:** A header + telemetry strip + bullet list + stack
   chips is already handled automatically for free. Custom views must provide hands-on exploration.
2. **Never copy an existing flagship lab verbatim:**
   - `BreuProjectView` owns the palette swatch + WCAG token inspector.
   - `SwrCatalystProjectView` owns the optimistic mutation + rollback cache simulator.
   - `AgentSkillsProjectView` owns the skill catalog explorer + NPX preset builder.
   - `CnpjVoProjectView` owns the masked domain Value Object parser + generator playground.
   Build interactions tailored to the *new* repository's actual primitives, flags, and edge cases.
3. **Ground every detail in repository evidence:** Only expose CLI flags, parser types, exit codes,
   config keys, or metrics documented in the repo's README, manifest, or source files. If stars or
   downloads are `0` or `null`, never fabricate fallback numbers. When a repo context lacks a
   sample input/workspace file, clearly label illustrative playground presets as demo inputs
   grounded in the README's documented schema.
4. **Zero new runtime npm dependencies & self-contained view folder:** Keep all pure TypeScript
   simulation/logic co-located inside `src/components/views/projects/<PascalName>ProjectView/`
   (e.g., `presets.ts`, `helpers.ts`, `use*.ts`, or subcomponent folders) rather than creating new
   `src/lib/` folders, so automated PRs stay self-contained; dogfood only packages already in
   `package.json`.
5. **Deterministic offline behavior:** Interactive labs must work with zero network requests and
   zero non-deterministic values on initial render (`Math.random()`, `Date.now()`, locale-dependent
   formatting) to prevent React 19 hydration mismatches.

## Archetype Mapping

### 1. TypeScript Library / Parser / Validator / Domain Model
Examples: schema validators, parsers, formatters, date/money/document utilities, state machines.
- **Primary lab:** Live Input-to-Output Inspector with **3–5 curated edge-case presets** (valid
  happy path, tricky boundary case, invalid input showing exact structured error diagnostics).
- **Secondary element:** Toggleable options (strict mode, format variant, redaction/coercion flag)
  that update both the live parsed output tree and a copyable `CodeSnippetPanel` usage snippet.
- **State hygiene:** Split pure parser/validator functions (`validator.ts`), presets (`presets.ts`),
  and React state (`use*.ts`) into `<= 100`-line co-located modules.

### 2. CLI / DevTool / Linter / Scaffolding Utility
Examples: commit linters, code generators, monorepo runners, git helpers, build tools.
- **Primary lab:** Interactive Flag & Command Composer + Simulated Terminal Output. Visitors toggle
  real flags/subcommands from the repo's CLI, immediately updating a copyable `CommandPill` and a
  realistic dry-run terminal output preview (`bg-canvas` + `font-mono` + semantic syntax colors).
- **Secondary element:** Scenario switcher (passing run vs. rule violation vs. config error /
  `--json` / `--fix` mode) demonstrating exact exit codes, diagnostics, and hook/config snippets.

### 3. UI Utility / CSS System / Theme / Design Tool
Examples: layout token generators, frosted glass presets, contrast tools, responsive calculators,
animation easing explorers, accessible component primitives.
- **Primary lab:** Direct-Manipulation Parameter Canvas. Sliders, segmented elevation/tier toggles,
  or preset chips adjust real scoped preview styles/custom properties inside a live preview stage
  and immediately regenerate copyable CSS / Tailwind v4 `@theme` output via `CodeSnippetPanel`.
- **Secondary element:** Accessibility/constraint readout (contrast ratio, `prefers-reduced-transparency`
  or `prefers-reduced-motion` fallback preview, specular edge toggle) using Breu tokens for all
  chrome and avoiding `rgba()`/raw hex literals in JSX.

### 4. API / SDK / Data / Caching / Network Utility
Examples: HTTP clients, retry/backoff wrappers, circuit breakers, webhook verifiers, rate limiters,
streaming parsers.
- **Primary lab:** Interactive Execution Timeline / State Simulator with fault-injection toggles
  (200 OK, 503 transient failure, 429 `Retry-After`, timeout, circuit open). Clicking "Run" /
  "Simulate" or selecting a fault scenario computes deterministic attempt timelines, backoff delays,
  state transitions, and structured error/event logs with zero real network calls.
- **Secondary element:** Synchronized SDK/middleware configuration snippet via `CodeSnippetPanel`
  that updates in real time as parameters (max retries, base delay, jitter, timeout) change.

## Quality Bar for Interactions & Accessibility

- **Meaningful first paint:** Initial state must already render a real, non-empty result on load
  (never a blank "click to begin" box).
- **Every control works:** Every button, tab, preset, toggle, and input must visibly mutate rendered
  state/output and include `type="button"` (unless inside a real form submit).
- **Accessibility & keyboard support:** Preserve instant `:focus-visible` outlines, style `:disabled`
  controls explicitly, use `aria-pressed` on toggles/segmented pills, `aria-live="polite"` on live
  diagnostic/output regions, and localized `aria-label` attributes where visible text is abbreviated.
- **Responsive at `390x844` mobile:** Stack split panes cleanly (`grid-cols-1 lg:grid-cols-2`),
  wrap chip groups (`flex-wrap gap-2`), keep long labels concise or `whitespace-nowrap`, and ensure
  code/terminal blocks scroll internally (`overflow-x-auto`) with **0px** horizontal page overflow.
