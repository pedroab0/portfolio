# Portfolio — Breu Glass OS (`pedroab0`)

Bilingual (**EN / PT**) developer portfolio and project hub for **Pedro de Almeida Barbosa (`pedroab0`)**, built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4 (`pnpm`).

The UI is a translucent smoked-glass IDE workspace on `#000000` OLED black dogfooding Pedro's **Breu** theme (`pedroab0/breu`). Build UI directly in code (skip Google Stitch; `.stitch/` is legacy and gitignored).

## Context Pointers

- **Understanding system data flow, layer boundaries, or where to edit** → read [`docs/architecture.md`](docs/architecture.md).
- **Operating `.portfolio.json`, LinkedIn sync, `POST /api/revalidate`, CVs, or deployment secrets** → read [`docs/runbook.md`](docs/runbook.md) and [`.env.example`](.env.example).
- **Understanding why an architectural trade-off exists** → check [`docs/decisions.md`](docs/decisions.md) before changing core patterns.
- **Adding or upgrading a bespoke project view** → read [`.agents/skills/new-project-view/SKILL.md`](.agents/skills/new-project-view/SKILL.md) (and its `references/`) before creating files under `src/components/views/projects/`.
- **Configuring LinkedIn privacy blocklists/overrides** → copy [`scripts/linkedin-sync.config.example.json`](scripts/linkedin-sync.config.example.json) to `scripts/linkedin-sync.config.json` (gitignored).

## Architecture and Folder Conventions

Enforce strict SoC, narrow props, composition over duplication, and zero dead code:

- **Atomic file budget:** Target **≤ 100 lines** for React components (`index.tsx`) and logic modules (**150-line hard ceiling**, enforced on component `.tsx` by CI). Split state/effects into hooks (`src/hooks/` or co-located `use*.ts`) and pure logic/fetchers into `src/lib/`.
- **Components (`src/components/`):** Organize into 4 semantic groups with recursive folder-per-component atomization (**0 loose `.tsx`** outside `index.tsx`):
  - `ui/` — view-agnostic primitives (`BrandIcons`, `CodeSnippetPanel`, `CommandPill`, `CopyButton`, `DownloadCounter`, `ExternalLinkButton`, `FileIcon`, `ViewHeader`). Imports only `ui/`, `lib/`, `data/`, `types/`.
  - `modals/` — global `<dialog>` overlays (`CommandPalette`). Composes `ui/`, `lib/`, `data/`, `types/`.
  - `views/` — editor tab views (`OverviewView`, `CareerView`, `EducationView`, `StackView`, `RecommendationsView`, `ContactView`, `projects/*`). Composes `ui/`, `lib/`, `data/`, `types/`; views keep sibling views decoupled.
  - `workspace/` — IDE chrome & shell (`WorkspaceShell` and atomic children). Orchestrates `views/`, `modals/`, `ui/`, `hooks/`.
- **Folder-per-component shape** (parent and nested children alike): `ComponentName/{index.tsx, types.ts, use*.ts?, components/{index.ts, ChildName/{index.tsx, types.ts}}}`.
- **Hooks (`src/hooks/`):** Keep `src/hooks/` independent of `src/components/` (place shared UI types like `MobileSection` in `src/types/workspace.ts`).
- **Libraries (`src/lib/`):** Every utility/integration lives in its own folder with `index.ts` as a pure barrel (**0 loose files** directly under `src/lib/`).
- **Data, types, and styles:**
  - Shared domain contracts live in `src/types/workspace.ts` (shell, career, `FileId` open union) and `src/types/projects.ts` (`DynamicProject`, `PortfolioManifest`, `LiveBreuMeta`, `WorkspaceCatalog`, `ProjectAccent`).
  - Multi-entity data domains live in folders (`src/data/projects/`, `src/data/career/`) re-exported via `src/data/workspace.ts`. Centralize project accent token classes in `src/data/accents.ts` (`PROJECT_ACCENT_STYLES`).
  - Keep CSS modular in `src/app/styles/` (`tokens.css`, `theme.css`, `base.css`, `glass.css`), imported by `src/app/globals.css`.

## Runtime and Framework Gotchas

- **Node 26 native TypeScript runner (`node --test`, `node scripts/*.mts`):** Node 26 strips types natively and does **not** resolve `tsconfig.json` `@/` aliases. Keep relative `.ts` imports (`allowImportingTsExtensions: true`) inside `src/lib/*` and `scripts/*` modules executed directly by Node.
- **Next.js 16.5 `revalidateTag`:** Single-argument `revalidateTag(tag)` is deprecated. Always pass the second argument: `revalidateTag(tag, { expire: 0 })` for immediate webhook expiration or `'max'` for SWR.
- **URL state hydration (`src/hooks/useWorkspaceNavigation.ts`):** Preserve the `hydratedRef` guard so `?lang=` and `?file=` query params are read before any write-back runs (including React Strict Mode double effects).
- **Real dogfooding constraints:**
  - `swr-catalyst`: `SwrMutationSimulator` runs real `swr-catalyst` + `swr` inside an isolated `SWRConfig` (`src/lib/swrDemo/`). Keep `src/types/swr-catalyst.d.ts` until `swr-catalyst` exposes `"types"` in `package.json` `exports["."]`.
  - `cnpj-vo`: `CnpjPlayground` and the terminal `cnpj` command import the published `cnpj-vo` npm package directly (`node_modules/cnpj-vo`), keeping `zod` out of portfolio dependencies (Zod integration is shown as a snippet only). `CnpjInstallPanel` showcases both npm and `npx cnpj-vo add` modes using pure logic in `src/lib/cnpjInstall/` validated against the installed package's CLI manifest.
  - `@pedroab0/skills`: CLI/`SKILL.md` toolkit with no browser runtime; showcase via its live-synced catalog and CLI builder without adding runtime npm deps.

## Dynamic Data, Catalog, and Automation

- **Server-assembled catalog (`src/app/page.tsx`, `revalidate = 86400`):** `getWorkspaceCatalog()` (`src/lib/workspace/buildCatalog.ts`) merges static baselines (`src/data/projects/baselines.ts`), live GitHub discovery (`src/lib/github/`), validated `.portfolio.json` manifests, npm metadata (`src/lib/npm/`), live `@pedroab0/skills` & `breu` repo sync (`src/lib/repoSync/`), Credly badges (`src/lib/credly/`), and all-time downloads (`src/lib/downloads/`), with resilient static fallbacks. Client views consume it via `useWorkspaceCatalog()` (`src/hooks/useWorkspaceCatalog.ts`).
- **Project discovery and views:** The 4 flagship views (`projects/breu.theme`, `projects/swr-catalyst.ts`, `projects/agent-skills.md`, `projects/cnpj-vo.ts`) register lazily in `src/components/views/projects/registry.ts` (`PROJECT_VIEW_REGISTRY`). Any additional public, non-fork, non-archived `pedroab0` GitHub repo carrying `PORTFOLIO_GITHUB_TOPIC` (`portfolio` default) renders immediately via `<GenericProjectView />` until upgraded to a bespoke view via `.agents/skills/new-project-view/` or `.github/workflows/generate-project-view.yml` (Gemini CLI PR workflow).
- **On-demand revalidation (`POST /api/revalidate`):** Verifies GitHub `X-Hub-Signature-256` HMAC or `Authorization: Bearer` with timing-safe comparison against `REVALIDATE_WEBHOOK_SECRET` (fails closed with `503` when unset). Emits per-repo `project:<repo>` tags alongside allowed domain tags (`projects`, `github`, `npm`, `downloads`, `credly`, `breu`, `skills`).
- **Curated stack graph (`src/data/stack.ts`, `src/lib/stackGraph/`):** Keep `STACK_CATEGORIES` curated across 4 categories; `buildStackIndex(projects, careers)` dynamically cross-links flagship and discovered projects into curated items/aliases and drops uncurated repo topics (such as `portfolio`).
- **All-time downloads & Credly:** Chunk npm `/downloads/range/` into 364-day windows from publish date to today (avoiding the 18-month cap) and display all-time totals only (Breu = Open VSX + VS Code Marketplace + npm; `swr-catalyst`, `@pedroab0/skills`, `cnpj-vo`, and discovered `npmPackage` repos = npm). Strip internal Credly `PWID-*` codes, sort newest-first, and deduplicate `src/data/certificates.ts`.
- **LinkedIn export sync (`pnpm sync:linkedin`):** Runs dry-run by default against `sources/linkedin/` (or a passed folder/ZIP); `--write` scaffolds only new career files under `src/data/career/` with `TODO(pt)` markers while keeping `Skills.csv` report-only. Enforces `excludeOpenEndedPositions: true`, propagates blocked/open-ended company filters to recommendations, and scrubs phone/WhatsApp patterns.

## Truth, Scope, and Privacy Guardrails

- **Sources of truth (`sources/`):** Ground every claim, metric, role, date, and recommendation in `sources/career/`, `sources/resume/`, `sources/linkedin/` (`.csv`/`.pdf` gitignored), or local project repos; omit unverified claims.
- **Availability:** Display `Open to opportunities` (EN) / `Disponível para oportunidades` (PT).
- **Employment & product facts:**
  - Date Kivid as `Mar 2024 – 2026` (never `Present` / `Atual`) and keep Pedro's current employer undisclosed.
  - Describe Kinvo accurately as an investment portfolio consolidator across platforms (not a brokerage/investment platform).
  - Derive shipped products (`8`: `3` Corebiz + `1` Kinvo + `4` Kivid) from `CareerEntry.productsShipped`, and years of experience dynamically from `CareerEntry.startDateIso`.
  - Omit Butterfly Design System and any Design System monorepo claim everywhere (enforced by CI).
- **Contact & CV privacy:** Expose only email (`p.brbsa@gmail.com`), GitHub, and LinkedIn (keep phone/WhatsApp out of code and UI). Serve static EN/PT PDFs from `public/cv/` via `CV_CONFIG` (`src/data/profile.ts`).
- **Recommendations & education:** Keep verified recommendation relationships in `src/data/recommendations.ts` (José: same team; Hebert: different teams; Joao Pedro & Hudson: managed Pedro directly). Keep formal education, Credly badges, and courses in `education.md`, separate from `career/*.log`.

## Visual, Accessibility, and Copy Standards

- **Tokens only:** Style exclusively with Breu semantic tokens from `src/app/styles/tokens.css` (`bg-canvas`, `bg-panel`, `text-ink`, `text-syn-*`, `bg-tint-*`, `border-hairline`) and `PROJECT_ACCENT_STYLES` (`src/data/accents.ts`). Keep JSX free of raw hex/`rgba()` literals and `dangerouslySetInnerHTML`.
- **Native modals:** Use `<dialog>` via `useNativeModalDialog` (`src/lib/dialog/`) with `closedby="any"`, Safari pointer-bounds dismiss fallback, `overscroll-behavior: contain`, and IME-safe `Enter` handling (`!e.nativeEvent.isComposing`).
- **Typography & copy hygiene:** Use body sans for UI labels/badges; reserve `font-mono` for code, file paths, CLI commands, and tabular figures (`tnum`). Use sentence case for micro-labels. Separate metadata with spacing, hairlines, or chips (avoid em-dashes `—` and `A · B · C` dot chains).
- **Interaction hygiene:** Keep `:focus-visible` instant, style `:disabled` states, respect `prefers-reduced-motion: reduce`, and transition specific properties (never `transition-all`). Preserve single-row desktop layout on `IdentityActionBar` in both EN and PT (with stable width on `CopyButton` click).

## Verification Gate

Run every applicable check before claiming work complete:

```bash
# 1. Repo-native CI verifier (conventions + 44+ unit tests + typecheck + production build)
pnpm verify:ci

# 2. Per-view skill gate (when adding or editing a custom project view)
node .agents/skills/new-project-view/scripts/check-view.mts src/components/views/projects/<ViewDir>

# 3. Anti-slop lint (local machine — must report 0 FAIL)
node ~/.agents/skills/hallmark/scripts/sloplint.mjs src --scope app --genre modern-minimal
```

When changing layouts, interactive sandboxes, modals, or external data rendering, also smoke-test the production build (`pnpm start -p 3098`) in Playwright (`node scripts/smoke-view.mts --file=<fileId> --url=http://localhost:3098`, adding `--expect-custom` for bespoke views) and confirm **0 console errors** and **0 horizontal overflow** on desktop and mobile in both EN and PT.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
