# @pedroab0/commit-scope

![ci](https://img.shields.io/github/actions/workflow/status/pedroab0/commit-scope-cli/ci.yml)

Fast zero-dependency CLI that validates Conventional Commit scopes against monorepo workspace packages in pre-commit / commit-msg hooks.

## CLI Usage
```bash
npx @pedroab0/commit-scope --strict --json --config pnpm-workspace.yaml
```

## Flags
- `--strict`: enforces exact case-sensitive scope match and rejects unknown commit types
- `--json`: prints machine-readable JSON diagnostics to stdout
- `--allow-empty-scope`: allows commits without a scope (e.g. `chore: bump lockfile`)
- `--config <path>`: custom path to `pnpm-workspace.yaml` (defaults to `./pnpm-workspace.yaml`)

## Exit Codes
- `0`: valid Conventional Commit and scope matches a discovered workspace package
- `1`: scope violation or malformed commit header
- `2`: configuration error (missing or unreadable `pnpm-workspace.yaml`)
