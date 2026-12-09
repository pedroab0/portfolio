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

### Syntax Accents & Translucent Tints
Pick **one** primary accent matching `project.accent` (`purple`, `green`, `pink`, `orange`, `cyan`,
`blue`, `yellow`) and reserve `red`/`green`/`yellow` for semantic feedback (error, valid, warning):
- Foreground: `text-syn-cyan`, `text-syn-green`, `text-syn-orange`, `text-syn-pink`,
  `text-syn-purple`, `text-syn-red`, `text-syn-yellow`, `text-syn-blue`, `text-syn-comment`
- Tinted backgrounds: `bg-tint-cyan`, `bg-tint-green`, `bg-tint-orange`, `bg-tint-pink`,
  `bg-tint-purple`, `bg-tint-red`, `bg-tint-yellow`

### Typography & Motion
- Body sans (`IBM Plex Sans`) for headings, descriptions, UI labels, and status badges.
- `font-mono` (`JetBrains Mono`) strictly for file paths, CLI commands, code blocks, and tabular figures (`tnum`).
- Motion: use `.ui-interactive` or explicit property transitions (`transition-colors`, `transition-opacity`)
  with `--dur-micro` (`110ms`) / `--dur-short` (`180ms`) and `--ease-standard`. Respect `prefers-reduced-motion`.

## 2. Reusable Primitives (`src/components/ui/`)

Always compose existing primitives before creating custom wrappers:

| Primitive | Import Path | Key Props |
|---|---|---|
| `ViewHeader` | `@/components/ui/ViewHeader` | `path`, `pathColorClass`, `title`, `description`, `rightSlot?`, `bottomSlot?` |
| `CommandPill` | `@/components/ui/CommandPill` | `command`, `lang`, `iconColorClass?`, `fullWidth?` (`h-10` aligned) |
| `CopyButton` | `@/components/ui/CopyButton` | `value`, `lang`, `className?` |
| `CodeSnippetPanel` | `@/components/ui/CodeSnippetPanel` | `title?`, `code`, `lang`, `headerSlot?` |
| `DownloadCounter` | `@/components/ui/DownloadCounter` | `stats`, `lang`, `accent?`, `registryLabel?` |
| `ExternalLinkButton` | `@/components/ui/ExternalLinkButton` | `href`, `label` (`h-10` aligned, `noopener noreferrer`) |
| `FileIcon` | `@/components/ui/FileIcon` | `fileId`, `className?` |

Standard root layout container for every project view:
```tsx
<div className="mx-auto w-full max-w-[1060px] space-y-6 px-4 py-6 sm:px-7 sm:py-8">
```

## 3. Banned Anti-Patterns (Automatic Reject)

- **Raw hex or `rgba()` in JSX styling:** Never write `bg-[#111]`, `text-[#8BE9FD]`, or
  `style={{ background: 'rgba(...)' }}`. Always use Breu semantic tokens.
- **`transition-all` / `transition: all`:** Animate explicit properties only.
- **Em-dashes (`—`) in JSX copy:** Separate clauses with colons, parentheses, or separate badges.
- **Multi-dot metadata chains (`A · B · C`):** Use flex gaps, hairlines, or distinct `border-hairline` chips.
- **Shouting micro-labels:** Avoid `uppercase` + `tracking-widest` at `10px–12px`; use clean sentence case.
- **`dangerouslySetInnerHTML`:** Strictly forbidden in `src/components/`.
- **Remote README images:** Never render arbitrary third-party image URLs (breaks strict CSP).
- **Hardcoded live telemetry:** Always prefer `project.live.*` (with safe fallback when null).
- **Unaligned header controls:** Keep `CommandPill` and `ExternalLinkButton` at `h-10` in `bottomSlot`.
