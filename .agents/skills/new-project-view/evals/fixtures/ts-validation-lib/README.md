# @pedroab0/env-guard

![npm](https://img.shields.io/npm/v/@pedroab0/env-guard) ![license](https://img.shields.io/badge/license-MIT-blue)

Zero-dependency strict environment variable schema validator for Node 26 and Next.js with redaction-safe diagnostics.

## Features
- Typed parsers: `string`, `port`, `url({ protocols: ['https:'] })`, `boolean`, `enum`, `secret`
- Fail-fast aggregated error list: reports every missing or malformed variable in one pass
- Secret redaction: `secret()` fields automatically mask raw values as `[REDACTED]` in diagnostic errors
- Strict mode (`strict: true`): rejects undeclared keys to catch typos in `.env` files

## Quick Example
```ts
import { createEnv, env } from '@pedroab0/env-guard';

export const config = createEnv({
  strict: true,
  schema: {
    NODE_ENV: env.enum(['development', 'preview', 'production']),
    PORT: env.port({ default: 3000 }),
    PUBLIC_APP_URL: env.url({ protocols: ['https:'] }),
    ENABLE_CACHE: env.boolean({ default: true }),
    WEBHOOK_SECRET: env.secret({ minLength: 16 }),
  },
});
```
