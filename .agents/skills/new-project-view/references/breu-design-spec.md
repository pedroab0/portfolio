# Breu Glass OS Design Specification

All custom project views must look indistinguishable in craft from the four flagship views
(`BreuProjectView`, `SwrCatalystProjectView`, `AgentSkillsProjectView`, `CnpjVoProjectView`).

## 1. Semantic Tokens (`src/app/styles/tokens.css` & `theme.css`)

Style exclusively through Tailwind v4 `@theme inline` classes or CSS variables defined in
`src/app/styles/tokens.css`.

### Surfaces & Glass Layers
- `bg-canvas` (`--color-canvas`: `#000000` pure OLED black — code blocks, command pills, deep wells)
- `bg-editor` (`--color-editor`: smoked main frame)
- `bg-panel` / `hover:bg-panel-hover` / `bg-panel-active` (interactive cards, chips, secondary controls)
- `bg-input` (`--color-input`: text inputs and selects)
- `.glass-panel` (frosted translucent card with `1px` specular border and top highlight; supports pointer spotlight)

### Borders & Radii
- `border-hairline` (`--color-border`) — default 1px glass separator
- `border-hairline-subtle` (`--color-border-subtle`) — inner dividers
- `border-hairline-strong` (`--color-border-strong`) — active/hover emphasis
- `rounded-[var(--radius-panel)]` (`10px`) — cards, labs, code panels
- `rounded-[var(--radius-control)]` (`7px`) — buttons, inputs, command pills, badges

### Text Contrast Hierarchy
- `text-ink` (`#F8F8F2`) — primary titles, code, active controls
- `text-ink-secondary` (`#D7DAE0`) — body labels, secondary button text
- `text-ink-muted` (`#9DA5B4`) — descriptions, metadata badges
- `text-ink-dim` (`#7C8598`) — subtle helper hints, secondary counters
- `text-line-number` (`#596377`) — decorative line numbers (`aria-hidden="true"`)
- `text-ink-inverse` (`#000000`) — text on bright accent pills

### Dynamic Project Accent (`PROJECT_ACCENT_STYLES`)
Import `PROJECT_ACCENT_STYLES` from `@/data/accents` instead of hardcoding accent utility classes:
```ts
import { PROJECT_ACCENT_STYLES } from '@/data/accents';
const accentStyle = PROJECT_ACCENT_STYLES[project.accent] ?? PROJECT_ACCENT_STYLES.cyan;
// Provides: accentStyle.text, accentStyle.badge, accentStyle.borderHover, accentStyle.titleHover, accentStyle.chipHover
```
Reserve `text-syn-red`/`bg-tint-red`, `text-syn-green`/`bg-tint-green`, and
`text-syn-yellow`/`bg-tint-yellow` strictly for semantic feedback (error, pass, warning).

### Typography & Motion
- Body sans (`IBM Plex Sans`) for headings, descriptions, prose labels, toggle labels, and status words.
- `font-mono` (`JetBrains Mono`) strictly for code, file paths, CLI commands/flags, and tabular
  figures (`tnum`). Keep words next to figures in body sans (e.g., `Exit` in sans + `0` in
  `font-mono`), interpolate numeric units inside template literals (``{`${ms}ms`}`` rather than
  `{ms}ms`), and prefer this spec over older flagship views for `font-mono` heading usage so
  Hallmark `sloplint` stays at 0 `REFLEX 64` hits.
- Motion: use `.ui-interactive` or GPU-composited property transitions (`transition-colors`,
  `transition-opacity`, `transition-transform` with `scaleX(...)` for meters/bars — never
  `transition-all` or layout transitions like `transition-[width]`) with `--dur-micro` (`110ms`) /
  `--dur-short` (`180ms`) and `--ease-standard`. Respect `prefers-reduced-motion`.

## 2. Reusable Primitives & Helpers

Compose existing primitives and helpers before writing custom wrappers:

| Symbol | Import Path | Usage Notes |
|---|---|---|
| `CustomProjectViewProps` | `../registry` | `{ lang: Lang; project: DynamicProject; onSelectSkill?: (skill: string) => void }` |
| `PROJECT_ACCENT_STYLES` | `@/data/accents` | Dynamic semantic classes for all 7 `ProjectAccent` values |
| `formatCompactNumber` | `@/lib/downloads` | Hydration-safe compact count formatter (`1.5k`, `42`) for stars/downloads |
| `ViewHeader` | `@/components/ui/ViewHeader` | `path`, `pathColorClass`, `title`, `description`, `rightSlot?`, `bottomSlot?` |
| `CommandPill` | `@/components/ui/CommandPill` | `command`, `lang`, `iconColorClass?`, `fullWidth?` (`h-10` aligned) |
| `CopyButton` | `@/components/ui/CopyButton` | `value`, `lang`, `className?` |
| `CodeSnippetPanel` | `@/components/ui/CodeSnippetPanel` | `title?`, `code`, `lang`, `headerSlot?` |
| `DownloadCounter` | `@/components/ui/DownloadCounter` | Render only when `project.live.downloads && project.live.downloads.total > 0` |
| `ExternalLinkButton` | `@/components/ui/ExternalLinkButton` | `href`, `label` (`h-10` aligned, `noopener noreferrer`) |
| `FileIcon` | `@/components/ui/FileIcon` | `fileId`, `className?` |

Standard root layout container for every project view (never copy `data-project-view="generic"`):
```tsx
<div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
```

When rendering stack chips, wire `onSelectSkill` when defined so clicking a technology opens
`stack.json` filtered to that skill.

## 3. Banned Anti-Patterns (Automatic Reject)

- **Raw hex or `rgba()` in JSX styling:** Never write `bg-[#111]`, `text-[#8BE9FD]`, or
  `style={{ background: 'rgba(...)' }}`. Use Breu semantic tokens exclusively.
- **`transition-all` / `transition: all`:** Animate explicit properties only.
- **Em-dashes (`—`) in JSX copy:** Separate clauses with colons, parentheses, or separate badges.
- **Multi-dot metadata chains (`A · B · C`):** Use flex gaps, hairlines, or distinct `border-hairline` chips.
- **Shouting micro-labels:** Never combine `uppercase` + `tracking-widest` on micro-labels; use sentence case.
- **Hairline + wide soft shadow collision:** Commit to Breu's crisp `border-hairline` / `.glass-panel`
  edge; do not stack wide blurred drop shadows under `border-hairline` (triggers `sloplint` `WARN F24`).
- **Wrapping long button labels:** Keep interactive toggle/button labels concise or add
  `whitespace-nowrap` so controls never awkwardly wrap (triggers `sloplint` `WARN 49`).
- **`dangerouslySetInnerHTML` and explicit `any`:** Strictly forbidden.
- **Remote README images (`<img src="https://...">`):** Never render third-party badges or images (breaks strict CSP).
- **Hardcoded live telemetry:** Always derive from `project.live.*` with null-safe fallbacks.
- **Unaligned header controls:** Keep `CommandPill` and `ExternalLinkButton` aligned at `h-10` in `bottomSlot`.
