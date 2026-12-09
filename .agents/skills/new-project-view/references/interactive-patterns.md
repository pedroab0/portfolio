# Interactive Lab Patterns by Project Archetype

Every bespoke project view must justify its existence over `<GenericProjectView />` by giving
visitors **1–2 genuine interactive moments** directly rooted in what the repository actually does.

## Anti-Cloning Rules

1. **Never replicate `<GenericProjectView />`:** A header + telemetry strip + bullet list + stack
   chips is already handled automatically for free. Custom views must provide interactive exploration.
2. **Never copy an existing flagship lab verbatim:**
   - `BreuProjectView` already owns the palette swatch + WCAG token inspector.
   - `SwrCatalystProjectView` already owns the optimistic mutation + rollback cache simulator.
   - `AgentSkillsProjectView` already owns the skill catalog explorer + NPX preset builder.
   - `CnpjVoProjectView` already owns the masked domain Value Object parser + generator playground.
   Build interactions tailored to the *new* repository's actual primitives and edge cases.
3. **Zero new runtime npm dependencies & self-contained view folder:** Keep all pure TypeScript
   simulation/logic co-located inside `src/components/views/projects/<PascalName>ProjectView/`
   (e.g., `helpers.ts`, `use*.ts`, or subcomponent folders) rather than creating new `src/lib/`
   folders, so automated PRs stay self-contained; dogfood only packages already in `package.json`.
4. **Deterministic offline behavior:** Interactive labs must work with zero network requests and
   zero flaky randomness on initial render (prevent React 19 hydration mismatches).

## Archetype Mapping

### 1. TypeScript Library / Parser / Validator / Domain Model
Examples: schema validators, parsers, formatters, date/money/document utilities, state machines.
- **Primary lab:** Live Input-to-Output Inspector with **3–5 curated edge-case presets** (valid
  happy path, tricky boundary case, invalid input showing exact structured error diagnostics).
- **Secondary element:** Toggleable options (strict mode, format variant, coercion flag) that update
  both the live parsed output tree and a copyable `CodeSnippetPanel` usage snippet in real time.
- **State hygiene:** Keep pure parsing/validation logic in a co-located helper `.ts` file or hook
  (`use*.ts`) so JSX components remain <= 100 lines.

### 2. CLI / DevTool / Linter / Scaffolding Utility
Examples: commit linters, code generators, monorepo runners, git helpers, build tools.
- **Primary lab:** Interactive Flag & Command Composer + Simulated Terminal Output. Visitors toggle
  real flags/subcommands from the repo's CLI, immediately updating a copyable `CommandPill` and a
  realistic dry-run terminal output preview (`bg-canvas` + `font-mono` + semantic syntax colors).
- **Secondary element:** Scenario switcher (e.g., passing workspace vs. failing rule vs. `--fix`
  mode) demonstrating exact exit codes, diagnostics, and diff/report formatting.

### 3. UI Utility / CSS System / Theme / Design Tool
Examples: layout token generators, contrast/color tools, responsive grid calculators, animation
easing explorers, accessible component primitives.
- **Primary lab:** Direct-Manipulation Parameter Canvas. Sliders, segmented toggles, or preset chips
  adjust real CSS custom properties scoped to a preview container, showing live computed values
  (ratios, pixel geometry, generated CSS variables via `CodeSnippetPanel`).
- **Secondary element:** Accessibility/constraint readout (contrast ratio, reduced-motion preview,
  keyboard focus order preview) grounded strictly in Breu tokens for the outer chrome.

### 4. API / SDK / Data / Caching / Network Utility
Examples: HTTP clients, retry/backoff wrappers, webhook verifiers, rate limiters, streaming parsers.
- **Primary lab:** Interactive Execution Timeline / State Simulator with fault-injection toggles
  (success, timeout, 429 rate-limit, invalid signature, retry attempt). Clicking "Run" / "Trigger"
  steps through deterministic state transitions with structured event logs and timing badges.
- **Secondary element:** Real request/response or middleware snippet synchronized with the active
  simulator configuration via `CodeSnippetPanel`.

## Quality Bar for Interactions

- Initial state must already showcase a meaningful, non-empty result on first paint (no blank
  "click to begin" boxes).
- Every button, tab, preset, and toggle must visibly change the rendered output or DOM state.
- Provide instant `:focus-visible` outlines, explicit `:disabled` states, and `aria-pressed` /
  `aria-live="polite"` where state transitions occur.
- Mobile (`390x844`): stack split panes cleanly (`grid-cols-1 lg:grid-cols-2`), wrap chip groups,
  and ensure code/terminal panes scroll internally (`overflow-x-auto`) with zero page overflow.
