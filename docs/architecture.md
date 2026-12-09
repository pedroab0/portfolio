# System Architecture

Living architectural reference for **Breu Glass OS (`pedroab0` portfolio)**. For day-to-day agent rules and verification commands, see [`AGENTS.md`](../AGENTS.md). For operational procedures, see [`docs/runbook.md`](runbook.md).

## 1. Server-to-Client Data Flow

```text
GitHub REST & Raw APIs ──┐
npm Registry & Downloads ├─▶ getWorkspaceCatalog() [src/lib/workspace/buildCatalog.ts]
Credly Public Badges ────┤        │
Repo Sync (breu, skills) ┘        ▼
                      src/app/page.tsx (ISR revalidate = 86400)
                                  │  serializes WorkspaceCatalog
                                  ▼
                      WorkspaceShell [src/components/workspace/WorkspaceShell/]
                        ├─ WorkspaceCatalogContext.Provider (useWorkspaceCatalog)
                        ├─ useWorkspaceShellState (nav, URL sync, shortcuts, terminal, toast, sound)
                        ├─ ExplorerTree, TopBar, TabBar, StatusBar, MobileNav, TerminalDock
                        ├─ CommandPalette (<dialog> via useNativeModalDialog)
                        └─ WorkspaceViewRenderer
                             ├─ Core views: OverviewView, CareerView, EducationView, StackView, RecommendationsView, ContactView
                             └─ projects/* → PROJECT_VIEW_REGISTRY[fileId] ?? GenericProjectView
```

Every external fetch uses `AbortSignal.timeout(8000)`, Next.js ISR cache tags (`projects`, `github`, `npm`, `downloads`, `credly`, `breu`, `skills`, and `project:<repo>`), and non-throwing static fallbacks so builds and requests succeed even offline or under GitHub rate limits.

## 2. Layer Boundaries

Enforced mechanically by `scripts/verify-conventions.mts`:

| Layer | Directory | Allowed Dependencies | Purpose |
| --- | --- | --- | --- |
| **Types** | `src/types/` | Other `types/` only | Open `FileId` union (`workspace.ts`), catalog & manifest contracts (`projects.ts`), ambient `.d.ts` |
| **Data** | `src/data/` | `types/`, sibling `data/` | Static baselines (`projects/baselines.ts`), career entries, curated `STACK_CATEGORIES`, localized copy, `PROJECT_ACCENT_STYLES` |
| **Libraries** | `src/lib/*/` | `types/`, `data/`, sibling `lib/` | Pure logic, API fetchers, parsers, terminal engine, stack graph, webhook auth (0 loose files under `src/lib/`) |
| **Hooks** | `src/hooks/` | `types/`, `data/`, `lib/`, sibling `hooks/` | Client state orchestration, URL sync, shortcuts, audio, clock (never imports `src/components/`) |
| **UI Primitives** | `src/components/ui/` | `ui/`, `lib/`, `data/`, `types/` | Reusable view-agnostic primitives (`ViewHeader`, `CommandPill`, `CopyButton`, `CodeSnippetPanel`, etc.) |
| **Modals & Views** | `src/components/modals/`, `src/components/views/` | `ui/`, `lib/`, `data/`, `types/`, `hooks/` | Native `<dialog>` overlays and editor tab views; views never import sibling views |
| **Workspace Shell** | `src/components/workspace/` | All layers above | IDE layout chrome and view routing (`WorkspaceShell`, `WorkspaceViewRenderer`) |

All React components follow recursive folder-per-component atomization (`ComponentName/index.tsx` + `types.ts` + optional `use*.ts` + optional `components/`), with **0 loose `.tsx` files** outside `index.tsx`.

## 3. Client State & Interaction Architecture

- **Navigation & URL sync (`src/hooks/useWorkspaceNavigation.ts`):** Reads `?lang=` and `?file=` once on mount, validates `file` against live `catalog.files`, and enables `history.replaceState` write-back only after `hydratedRef.current = true` (React 19 Strict Mode safe).
- **View Transitions (`src/lib/transitions/runViewTransition.ts`):** Wraps tab, file, and language switches in `document.startViewTransition` when supported and `prefers-reduced-motion` is not active.
- **Native Modals (`src/lib/dialog/useNativeModalDialog.ts`):** Manages `<dialog>` via `showModal()`, `closedby="any"`, Safari backdrop hit-testing, and IME-safe `Enter` handling.
- **Stack Cross-Reference (`src/lib/stackGraph/`):** `buildStackIndex(projects, careers)` indexes all flagship and dynamically discovered projects strictly into curated `STACK_CATEGORIES` items and normalized aliases, dropping uncurated GitHub topics (such as `portfolio`).
- **Integrated Terminal (`src/lib/terminal/`):** Stateless command dispatcher receiving `TerminalContext` (live `files`, `projects`, `catalog` status, locale, and shell callbacks) with Tab autocomplete, history, `cnpj-vo` validation/generation, `neofetch`, and `status` diagnostics.

## 4. Where to Edit for Common Tasks

| Goal | Starting Point |
| --- | --- |
| Add a new discovered project | Tag the GitHub repo with `portfolio` (and optionally add `.portfolio.json` — see [`docs/runbook.md`](runbook.md)) |
| Build a bespoke interactive project view | Read [`.agents/skills/new-project-view/SKILL.md`](../.agents/skills/new-project-view/SKILL.md), create folder under `src/components/views/projects/`, register in `registry.ts` |
| Add or update a career role | Add/edit file under `src/data/career/` (or run `pnpm sync:linkedin --write`), export from `src/data/career/index.ts` |
| Edit curated tech stack or aliases | `src/data/stack.ts` and `CAREER_SKILL_ALIASES` in `src/lib/stackGraph/projectLinks.ts` |
| Add a terminal command | `src/lib/terminal/{autocomplete,handlers,commands}.ts` + tests in `tests/` |
| Adjust Breu colors or accent badges | `src/app/styles/tokens.css`, `src/app/styles/theme.css`, and `src/data/accents.ts` |
| Change webhook auth or cache tags | `src/lib/revalidate/{constants,verify,tags}.ts` and `src/app/api/revalidate/route.ts` |
| Add a convention check to CI | `scripts/verify-conventions.mts` |
