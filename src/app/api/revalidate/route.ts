import { revalidateTag } from 'next/cache';
import { resolveRevalidateTags, verifyWebhookAuth } from '@/lib/revalidate';

export async function POST(request: Request): Promise<Response> {
  const rawBody = await request.text();
  const auth = verifyWebhookAuth({
    rawBody,
    signatureHeader: request.headers.get('x-hub-signature-256'),
    authHeader: request.headers.get('authorization'),
    secret: process.env.REVALIDATE_WEBHOOK_SECRET,
  });

  if (!auth.ok) {
    return Response.json({ ok: false, error: auth.reason }, { status: auth.status });
  }

  let payload: unknown = null;
  if (rawBody.trim().length > 0) {
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return Response.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
    }
  }

  const githubEvent = request.headers.get('x-github-event');
  if (githubEvent === 'ping') {
    return Response.json({ ok: true, event: 'ping', revalidated: [] });
  }

  const requestedTags =
    auth.mode === 'bearer' && payload !== null && typeof payload === 'object' && 'tags' in payload
      ? (payload as { tags?: unknown }).tags
      : undefined;

  const tags = resolveRevalidateTags({
    githubEvent,
    payload,
    requestedTags,
  });

  for (const tag of tags) {
    revalidateTag(tag, { expire: 0 });
  }

  return Response.json({
    ok: true,
    mode: auth.mode,
    revalidated: tags,
  });
}
