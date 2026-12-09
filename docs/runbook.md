# Operations Runbook

Copy-paste procedures for evolving the portfolio, syncing career data, testing revalidation webhooks, and configuring deployment secrets.

## 1. Exposing a New GitHub Repository

1. Ensure the repo under `pedroab0` is **public**, **non-fork**, and **non-archived**.
2. Add the GitHub topic `portfolio` (or the value of `PORTFOLIO_GITHUB_TOPIC`).
3. *(Optional)* Add a `.portfolio.json` at the repo's default branch root to control copy, ordering, npm telemetry, and accent color:

```json
{
  "title": "My Tool",
  "fileName": "my-tool.ts",
  "accent": "cyan",
  "featuredOrder": 50,
  "npmPackage": "@pedroab0/my-tool",
  "npmStartDate": "2026-06-01",
  "snippet": "npx @pedroab0/my-tool",
  "homepageUrl": "https://my-tool.pedroab0.dev",
  "badge": {
    "en": "CLI Toolkit",
    "pt": "Toolkit CLI"
  },
  "summary": {
    "en": "Concise English project summary (<= 400 chars).",
    "pt": "Resumo conciso do projeto em português (<= 400 chars)."
  },
  "highlights": {
    "en": ["First verified highlight", "Second verified highlight"],
    "pt": ["Primeiro destaque verificado", "Segundo destaque verificado"]
  },
  "stack": ["TypeScript", "Node.js", "Next.js"]
}
```

**Manifest validation rules (`src/lib/github/manifest.ts`):**
- `accent`: one of `purple | green | pink | orange | cyan | blue | yellow`
- `fileName`: `[a-zA-Z0-9._-]+`, max 80 chars, no `..`
- `npmPackage`: scoped or unscoped npm package name, no `..`
- `homepageUrl`: strict `https:` URL, max 300 chars
- `featuredOrder`: integer `0..10000` (flagship baselines occupy `1..4`; default is `100`)

The project appears automatically on the next ISR cycle (`24h`) or immediately after calling `POST /api/revalidate`, rendered with `<GenericProjectView />`.

## 2. Generating a Bespoke Custom Project View

### Option A — Automated GitHub Action (Gemini CLI)
1. Configure `GEMINI_API_KEY` in GitHub Actions Secrets (and optionally `PORTFOLIO_GITHUB_TOPIC` / `GITHUB_TOKEN`).
2. Trigger `.github/workflows/generate-project-view.yml` via **Actions → Run workflow** with `repo_name` (or wait for the weekly Monday scan / `repository_dispatch` `portfolio-project-added`).
3. Review the opened PR (includes CI scorecard and desktop/mobile Playwright verification).

### Option B — Local Agent Session
1. Ask the agent to create a bespoke view for `<repo-slug>` using `.agents/skills/new-project-view/SKILL.md`.
2. Run the full gate before committing:
   ```bash
   node .agents/skills/new-project-view/scripts/check-view.mts src/components/views/projects/<ViewDir>
   pnpm verify:ci
   pnpm start -p 3098 &
   node scripts/smoke-view.mts --file=projects/<fileName> --url=http://localhost:3098 --expect-custom
   ```

## 3. Syncing an Official LinkedIn Export

1. Download your LinkedIn archive and place the CSVs (or `.zip`) in `sources/linkedin/` (gitignored).
2. Copy the privacy config once (gitignored):
   ```bash
   cp scripts/linkedin-sync.config.example.json scripts/linkedin-sync.config.json
   ```
   Add any undisclosed employers to `excludeCompanies`. `excludeOpenEndedPositions: true` is enforced by default (only `allowCompanies` such as `Kivid` bypass it).
3. Run dry-run first, then `--write` when satisfied:
   ```bash
   pnpm sync:linkedin
   pnpm sync:linkedin -- /path/to/Basic_LinkedInDataExport.zip --write
   ```
4. For any newly scaffolded `src/data/career/<slug>.ts`:
   - Replace every `TODO(pt)` / `TODO(en)` marker, add verified `metrics`, `deliverables`, and `productsShipped`.
   - Export and register the entry in `src/data/career/index.ts`.
   - `Skills.csv` is intentionally report-only — add new tools manually to `src/data/stack.ts` if desired.

## 4. Testing On-Demand Revalidation (`POST /api/revalidate`)

```bash
# Bearer mode (explicit allowed tags: projects, github, npm, downloads, credly, breu, skills)
curl -X POST https://pedroab0.dev/api/revalidate \
  -H "Authorization: Bearer $REVALIDATE_WEBHOOK_SECRET" \
  -H "Content-Type: application/json" \
  -d '{"tags":["projects","github","downloads"]}'

# GitHub HMAC-SHA256 webhook verification (configure on GitHub repo/org webhooks for release, push, repository)
BODY='{"repository":{"name":"breu"}}'
SIG="sha256=$(printf '%s' "$BODY" | openssl dgst -sha256 -hmac "$REVALIDATE_WEBHOOK_SECRET" | awk '{print $2}')"
curl -X POST https://pedroab0.dev/api/revalidate \
  -H "X-GitHub-Event: release" \
  -H "X-Hub-Signature-256: $SIG" \
  -H "Content-Type: application/json" \
  -d "$BODY"
```

When `REVALIDATE_WEBHOOK_SECRET` is unset, the endpoint fails closed with HTTP `503`.

## 5. Updating Resume PDFs

1. Export updated EN and PT PDFs from Figma (keeping personal phone/WhatsApp sanitized if desired).
2. Replace `public/cv/PedroBarbosaResume.pdf` (EN) and `public/cv/PedroBarbosaCurriculo.pdf` (PT).
3. Verify paths match `CV_CONFIG` in `src/data/profile.ts` and test downloads in both locales.

## 6. Deployment Secrets Checklist

| Variable | Where | Required | Purpose |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Vercel | Recommended | Canonical URL for OpenGraph, `robots.txt`, `sitemap.xml` |
| `GITHUB_TOKEN` | Vercel & GitHub Actions | Recommended | Public read-only token raising GitHub API limit (60 → 5,000 req/h) |
| `REVALIDATE_WEBHOOK_SECRET` | Vercel & GitHub Webhook | For instant ISR | Shared HMAC/Bearer secret for `POST /api/revalidate` |
| `PORTFOLIO_GITHUB_TOPIC` | Vercel & GitHub Actions | Optional | Overrides default `portfolio` discovery topic |
| `GEMINI_API_KEY` | GitHub Actions Secrets | For view PR bot | Authenticates Gemini CLI in `.github/workflows/generate-project-view.yml` |
