# Breu Glass OS — `pedroab0` Portfolio

Bilingual (**EN / PT**) developer portfolio and interactive project hub for **Pedro de Almeida Barbosa (`pedroab0`)**.

Built as a translucent smoked-glass IDE workspace on `#000000` OLED black that directly dogfoods Pedro's open-source work: **Breu** (`pedroab0/breu`), **swr-catalyst** (`swr-catalyst`), **@pedroab0/skills**, and **cnpj-vo**.

## Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack, ISR + `revalidateTag`)
- **UI & Styling:** React 19, TypeScript 7 (`strict`), Tailwind CSS v4, `lucide-react`
- **Dogfooded Runtime Packages:** `swr` + `swr-catalyst`, `cnpj-vo` (`src/lib/cnpj/`), Breu palette tokens (`src/app/styles/tokens.css`)
- **Tooling:** `pnpm`, Node 26 native TypeScript test runner (`node --test`), zero-dep CI convention verifier

## Quick Start

```bash
pnpm install
cp .env.example .env.local # optional — static fallbacks work without any secrets
pnpm dev
```

Open `http://localhost:3000`. Supports `?lang=en|pt` and `?file=<fileId>` deep links.

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start Next.js Turbopack dev server |
| `pnpm build` | Build production bundle (ISR + `/api/revalidate`) |
| `pnpm start` | Serve production build |
| `pnpm test` | Run unit tests (`node --test tests/*.test.mts`) |
| `pnpm typecheck` | Run `tsc --noEmit` |
| `pnpm verify:ci` | Full local CI gate: conventions + unit tests + typecheck + build |
| `pnpm sync:linkedin` | Dry-run diff of official LinkedIn CSV export (`--write` scaffolds new career files) |

## Dynamic Architecture Highlights

- **Zero-CMS live catalog:** `src/app/page.tsx` (`revalidate = 86400`) assembles `WorkspaceCatalog` on the server from static baselines, public `pedroab0` GitHub repos tagged with `portfolio`, optional `.portfolio.json` manifests, npm metadata, all-time download totals, Credly badges, and live `@pedroab0/skills` + `breu` repo metadata — with graceful static fallbacks.
- **Two-layer project views:** Newly tagged repos render immediately via `<GenericProjectView />` and can be upgraded to bespoke interactive views via `.agents/skills/new-project-view/` or `.github/workflows/generate-project-view.yml` (Gemini CLI PR workflow).
- **On-demand revalidation:** `POST /api/revalidate` accepts GitHub HMAC-SHA256 (`X-Hub-Signature-256`) or `Authorization: Bearer` tokens verified against `REVALIDATE_WEBHOOK_SECRET` (fails closed with `503` when unset).
- **Interactive IDE shell:** Explorer tree, multi-tab bar, `Cmd/Ctrl+K` native `<dialog>` command palette, integrated terminal (`help`, `neofetch`, `status`, `cnpj`, `open`, `stack`, `career`), View Transitions, and opt-in Web Audio cues.

## Documentation

- [`AGENTS.md`](AGENTS.md) — Engineering conventions, guardrails, gotchas, and verification gate for AI agents
- [`docs/architecture.md`](docs/architecture.md) — Live system architecture, data flow, layer rules, and file navigation map
- [`docs/runbook.md`](docs/runbook.md) — Operational procedures (`.portfolio.json`, custom views, LinkedIn sync, webhook testing, CV updates)
- [`docs/decisions.md`](docs/decisions.md) — Architecture Decision Records (ADRs) explaining key trade-offs
- [`.env.example`](.env.example) — Runtime and CI environment variables
