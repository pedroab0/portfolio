import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { describe, it } from 'node:test';
import {
  ALLOWED_REVALIDATE_TAGS,
  DEFAULT_GITHUB_REVALIDATE_TAGS,
  resolveRevalidateTags,
  verifyWebhookAuth,
} from '../src/lib/revalidate/index.ts';

const SECRET = 'super-secret-webhook-key';
const signBody = (rawBody: string, secret = SECRET): string =>
  `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`;

describe('revalidate/constants', () => {
  it('exposes exact allowed and default tag allowlists', () => {
    assert.deepEqual(ALLOWED_REVALIDATE_TAGS, [
      'projects', 'github', 'npm', 'downloads', 'credly', 'breu', 'skills',
    ]);
    assert.deepEqual(DEFAULT_GITHUB_REVALIDATE_TAGS, ['projects', 'github', 'npm', 'downloads']);
  });
});

describe('revalidate/verifyWebhookAuth', () => {
  it('fails closed with 503 when secret is unset or blank', () => {
    for (const secret of [undefined, '', '   ']) {
      assert.deepEqual(
        verifyWebhookAuth({ rawBody: '{}', signatureHeader: null, authHeader: null, secret }),
        { ok: false, status: 503, reason: 'Webhook secret not configured' }
      );
    }
  });

  it('accepts a valid GitHub HMAC-SHA256 signature and rejects spoofed/tampered ones', () => {
    const rawBody = JSON.stringify({ repository: { name: 'breu' } });
    assert.deepEqual(
      verifyWebhookAuth({ rawBody, signatureHeader: signBody(rawBody), authHeader: null, secret: SECRET }),
      { ok: true, mode: 'github' }
    );
    for (const signatureHeader of [signBody(rawBody, 'wrong-secret'), signBody('{"tampered":true}'), 'sha256=deadbeef']) {
      assert.deepEqual(
        verifyWebhookAuth({ rawBody, signatureHeader, authHeader: `Bearer ${SECRET}`, secret: SECRET }),
        { ok: false, status: 401, reason: 'Invalid GitHub signature' }
      );
    }
  });

  it('accepts valid Bearer token and rejects invalid or missing auth with 401', () => {
    assert.deepEqual(
      verifyWebhookAuth({ rawBody: '', signatureHeader: null, authHeader: `Bearer ${SECRET}`, secret: SECRET }),
      { ok: true, mode: 'bearer' }
    );
    assert.deepEqual(
      verifyWebhookAuth({ rawBody: '', signatureHeader: null, authHeader: 'Bearer wrong', secret: SECRET }),
      { ok: false, status: 401, reason: 'Invalid bearer token' }
    );
    assert.deepEqual(
      verifyWebhookAuth({ rawBody: '', signatureHeader: null, authHeader: null, secret: SECRET }),
      { ok: false, status: 401, reason: 'Missing authentication' }
    );
  });
});

describe('revalidate/resolveRevalidateTags', () => {
  it('whitelists and deduplicates requestedTags without falling back when only invalid tags are passed', () => {
    assert.deepEqual(
      resolveRevalidateTags({
        githubEvent: null,
        payload: null,
        requestedTags: ['projects', 'evil-tag', 'credly', 'projects', 123],
      }),
      ['projects', 'credly']
    );
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: null, payload: null, requestedTags: ['evil-tag'] }),
      []
    );
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: null, payload: null }),
      [...DEFAULT_GITHUB_REVALIDATE_TAGS]
    );
  });

  it('adds repo-specific tags (including project:<repo>) on GitHub release/push/repository events', () => {
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: 'release', payload: { repository: { name: 'breu' } } }),
      [...DEFAULT_GITHUB_REVALIDATE_TAGS, 'project:breu', 'breu']
    );
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: 'push', payload: { repository: { name: 'skills' } } }),
      [...DEFAULT_GITHUB_REVALIDATE_TAGS, 'project:skills', 'skills']
    );
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: 'repository', payload: { repository: { name: 'cnpj-vo' } } }),
      [...DEFAULT_GITHUB_REVALIDATE_TAGS, 'project:cnpj-vo']
    );
    assert.deepEqual(
      resolveRevalidateTags({ githubEvent: 'star', payload: { repository: { name: 'breu' } } }),
      []
    );
  });
});
