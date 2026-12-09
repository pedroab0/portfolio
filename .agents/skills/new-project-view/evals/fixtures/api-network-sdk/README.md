# @pedroab0/retry-pulse

![npm](https://img.shields.io/npm/v/@pedroab0/retry-pulse)

Zero-dependency typed `fetch` resilience wrapper for Node 26 and Edge runtimes with exponential backoff, decorrelated jitter, `Retry-After` support, and a lightweight circuit breaker.

## Core Mechanics
- Retryable HTTP statuses by default: `408`, `429`, `500`, `502`, `503`, `504` (never retries `400`, `401`, `403`, `404`)
- Backoff strategies: `exponential` (`baseDelayMs * 2^(attempt-1)`), `decorrelated-jitter`, and `fixed`
- Honors HTTP `Retry-After` seconds on `429 Too Many Requests` (clamped by `maxDelayMs`)
- Circuit breaker state machine (`closed` -> `open` after `failureThreshold` consecutive failures -> `half-open` probe after `cooldownMs`)
- Per-attempt `AbortSignal.timeout(timeoutMs)` with typed `RetryExhaustedError`

## Usage
```ts
import { createPulseClient } from '@pedroab0/retry-pulse';

const client = createPulseClient({
  maxRetries: 3,
  baseDelayMs: 250,
  maxDelayMs: 4000,
  strategy: 'decorrelated-jitter',
  timeoutMs: 3000,
  circuitBreaker: { failureThreshold: 3, cooldownMs: 15000 },
});
```
