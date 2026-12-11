# Architecture Decision Records (ADRs)

Captures irreversible or non-obvious trade-offs so future sessions do not unintentionally undo deliberate choices.

## ADR-001: Git-Driven Content + Live Public APIs (No Headless CMS)
- **Context:** The portfolio reflects evolving projects, metrics, and career milestones, and could be backed by a CMS (Sanity, Contentful, Notion).
- **Decision:** Keep career/profile content in typed TypeScript modules under `src/data/` and pull evolving project telemetry from live public APIs (GitHub, npm, Open VSX, VS Code Marketplace, Credly) via Next.js ISR (`86400s`) + `POST /api/revalidate`.
- **Consequences:** Zero external CMS vendor lock-in, zero dashboard drift, full Git review history, and 100% static fallback resilience when upstream APIs rate-limit or fail. Career updates use `pnpm sync:linkedin` + Git PRs.

## ADR-002: GitHub `topic:portfolio` Discovery + Optional `.portfolio.json`
- **Context:** Auto-discovering projects could use pinned repos (hard-capped at 6 by GitHub and requires GraphQL) or all public repos (noisy).
- **Decision:** Discover public, non-fork, non-archived repos owned by `pedroab0` carrying topic `portfolio` (overridable via `PORTFOLIO_GITHUB_TOPIC`), enriched with an optional sanitized `.portfolio.json` manifest.
- **Consequences:** Explicit opt-in with no repo cap, works over unauthenticated or token-backed GitHub REST API, and never leaks private/archived/forked repos.

## ADR-003: Design-Time Agent Skill for Bespoke Project Views (No Runtime LLM UI)
- **Context:** Each flagship project has a distinct interactive playground; newly discovered repos should still render immediately while allowing bespoke views later.
- **Decision:** Render newly tagged repos immediately through `<GenericProjectView />` and upgrade selected projects to custom interactive views at **design time** via `.agents/skills/new-project-view/` + Gemini CLI GitHub Actions PRs, registered lazily in `PROJECT_VIEW_REGISTRY`.
- **Consequences:** Zero runtime LLM latency, cost, or hallucinated JSX in production; every custom view passes deterministic CI checks (`check-view.mts`, `verify-conventions.mts`, `smoke-view.mts`) and human PR review before merging.

## ADR-004: Curated `stack.ts` + Dynamic `stackGraph` Cross-References
- **Context:** GitHub repos carry arbitrary topics (such as `portfolio`, `cli`, `theme`) and LinkedIn `Skills.csv` contains noisy endorsements.
- **Decision:** Keep `STACK_CATEGORIES` in `src/data/stack.ts` strictly curated across 4 categories. Build cross-references dynamically via `buildStackIndex(projects, careers)` using canonical aliases (`CAREER_SKILL_ALIASES`), dropping uncurated topics. Keep `Skills.csv` report-only in `pnpm sync:linkedin`.
- **Consequences:** The `stack.json` tab stays clean and recruiter-readable while automatically linking newly discovered repos to matching curated technologies.

## ADR-005: Real Dogfooding Constraints (`swr-catalyst`, `cnpj-vo`, `breu`)
- **Context:** Interactive project labs should execute Pedro's real published libraries rather than mocked replicas whenever a browser runtime applies.
- **Decision:**
  - Run `swr-catalyst` + `swr` inside an isolated `<SWRConfig>` cache provider (`src/lib/swrDemo/`) and retain `src/types/swr-catalyst.d.ts` until upstream exposes `"types"` in `exports["."]`.
  - Install `cnpj-vo` directly from npm (`pnpm add cnpj-vo`) and consume its public API in `CnpjPlayground` and `src/lib/terminal/cnpjHelper.ts`, without installing its optional `zod` peer dependency (keeping `cnpj-vo/zod` as a snippet only). Showcase the `npx cnpj-vo add` copy-source workflow via `CnpjInstallPanel` backed by `src/lib/cnpjInstall/` and unit-tested against the package's shipped CLI manifest.
  - Derive all UI tokens directly from `pedroab0/breu` in `src/app/styles/tokens.css`.
- **Consequences:** Authentic interactive demos with minimal runtime footprint and strict TypeScript checking.

## ADR-006: Node 26 Native TS Execution with Relative `.ts` Imports in `src/lib/`
- **Context:** Unit tests (`node --test tests/*.test.mts`) and CI/CLI scripts (`scripts/*.mts`) run directly on Node 26 without Jest, Vitest, or `tsx`.
- **Decision:** Enable `allowImportingTsExtensions: true` and use relative `.ts` imports inside `src/lib/*` and `scripts/*` executed by Node 26 (because Node's native type stripper does not resolve `tsconfig.json` `@/` path aliases).
- **Consequences:** Zero test-runner dependencies and sub-second test runs (~350ms for the full suite), at the cost of avoiding `@/` aliases in Node-executed `src/lib/` modules.

## ADR-007: Static Figma-Exported CVs and Strict Privacy Guardrails
- **Context:** Automated PDF CV generation from Figma templates is desirable long-term but adds build/auth complexity now; meanwhile, personal phone numbers and current employer details must never leak into public code.
- **Decision:** Serve crafted static EN/PT PDFs from `public/cv/` via `CV_CONFIG`, enforce `excludeOpenEndedPositions: true` + company blocklists (propagated to recommendations) + phone/WhatsApp scrubbing in `src/lib/linkedinSync/`, and ban unverified claims (such as Butterfly Design System) in `scripts/verify-conventions.mts`.
- **Consequences:** High visual fidelity on downloadable resumes and defense-in-depth privacy guarantees enforced by tests and CI.
