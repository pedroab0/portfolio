import type { ReadmePreview } from './types.ts';

const MAX_EXCERPT_LEN = 360;
const MAX_BULLET_LEN = 160;
const MAX_PARAGRAPHS = 2;
const MAX_BULLETS = 6;

function truncate(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1).trimEnd();
  return `${sliced}…`;
}

function cleanInline(line: string): string {
  return line
    .replace(/^\s*>\s*/, '')
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '')
    .replace(/\[!\[[^\]]*\]\[[^\]]*\]\]\[[^\]]*\]/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/!\[[^\]]*\]\[[^\]]*\]/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(\*\*|__|~~)(.*?)\1/g, '$2')
    .replace(/(?<!\w)(\*|_)(.+?)\1(?!\w)/g, '$2')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Strips HTML, badges, and fenced code from Markdown to extract a CSP-safe excerpt and highlight bullets. */
export function extractReadmePreview(markdown: string): ReadmePreview {
  if (typeof markdown !== 'string' || !markdown.trim()) {
    return { excerpt: '', bullets: [] };
  }

  const sanitized = markdown
    .replace(/\r\n/g, '\n')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/~~~[\s\S]*?~~~/g, '')
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<[^>]+>/g, '');

  const paragraphs: string[] = [];
  const bullets: string[] = [];
  let currentParagraph: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length === 0) return;
    const text = currentParagraph.join(' ').replace(/\s+/g, ' ').trim();
    if (text && paragraphs.length < MAX_PARAGRAPHS) {
      paragraphs.push(text);
    }
    currentParagraph = [];
  };

  for (const rawLine of sanitized.split('\n')) {
    const trimmed = rawLine.trim();
    if (
      !trimmed ||
      /^#{1,6}\s/.test(trimmed) ||
      /^([-*_=])\1{2,}$/.test(trimmed) ||
      /^\|/.test(trimmed) ||
      /^\[[^\]]+\]:\s+\S+/.test(trimmed)
    ) {
      flushParagraph();
      continue;
    }

    const bulletMatch = /^(?:[-*+]|\d+\.)\s+(.+)$/.exec(trimmed);
    if (bulletMatch) {
      flushParagraph();
      const cleaned = cleanInline(bulletMatch[1]);
      if (cleaned && bullets.length < MAX_BULLETS) {
        bullets.push(truncate(cleaned, MAX_BULLET_LEN));
      }
      continue;
    }

    const cleaned = cleanInline(trimmed);
    if (cleaned) {
      currentParagraph.push(cleaned);
    }
  }
  flushParagraph();

  const excerpt = truncate(paragraphs.join(' ').trim(), MAX_EXCERPT_LEN);
  return { excerpt, bullets };
}
