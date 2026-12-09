import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

interface SmokeOptions { file: string; url: string; outDir: string; expectCustom: boolean; }
interface SmokePage {
  on: (event: string, cb: (arg: unknown) => void) => void;
  goto: (url: string, opts: { waitUntil: string; timeout: number }) => Promise<unknown>;
  waitForTimeout: (ms: number) => Promise<void>;
  evaluate: <T>(fn: () => T) => Promise<T>;
  screenshot: (opts: { path: string; fullPage: boolean }) => Promise<unknown>;
  locator: (selector: string) => {
    count: () => Promise<number>;
    nth: (i: number) => {
      isVisible: () => Promise<boolean>;
      getAttribute: (name: string) => Promise<string | null>;
      click: (opts?: { timeout?: number }) => Promise<void>;
      fill: (val: string, opts?: { timeout?: number }) => Promise<void>;
      evaluate: <T>(fn: (el: Element) => T) => Promise<T>;
    };
  };
}
interface PlaywrightModule {
  chromium: {
    launch: (opts: { headless: boolean }) => Promise<{
      newContext: (opts: { viewport: { width: number; height: number } }) => Promise<{
        newPage: () => Promise<SmokePage>;
        close: () => Promise<void>;
      }>;
      close: () => Promise<void>;
    }>;
  };
}

function parseArgs(argv: string[]): SmokeOptions {
  const get = (prefix: string): string | undefined =>
    argv.find((arg) => arg.startsWith(prefix))?.slice(prefix.length);
  const file = get('--file=') ?? 'overview.md';
  const url = (get('--url=') ?? `http://localhost:${get('--port=') ?? '3098'}`).replace(/\/$/, '');
  return { file, url, outDir: path.resolve(get('--out=') ?? '.tmp/smoke'), expectCustom: argv.includes('--expect-custom') };
}

async function loadPlaywright(): Promise<PlaywrightModule> {
  try {
    return (await import('playwright' as string)) as unknown as PlaywrightModule;
  } catch {
    try {
      const req = createRequire(import.meta.url);
      return req('playwright') as PlaywrightModule;
    } catch {
      console.error('Playwright is not installed. Run with NODE_PATH pointing to a Playwright install.');
      process.exit(1);
    }
  }
}

async function exerciseLabControl(page: SmokePage): Promise<{ interacted: boolean; mutated: boolean }> {
  const controls = page.locator('main button:not([disabled]), main input:not([disabled])');
  const total = Math.min(await controls.count(), 20);
  const before = await page.evaluate(() => document.querySelector('main')?.innerHTML.length ?? 0);
  for (let i = 0; i < total; i += 1) {
    const el = controls.nth(i);
    if (!(await el.isVisible())) continue;
    const aria = (await el.getAttribute('aria-label')) ?? '';
    if (/\b(?:copy|copiar)\b/i.test(aria)) continue;
    const tag = await el.evaluate((node) => node.tagName.toLowerCase());
    if (tag === 'input') {
      const type = (await el.getAttribute('type')) ?? 'text';
      if (type !== 'text' && type !== 'search') continue;
      await el.fill('test', { timeout: 3000 });
    } else if (tag === 'button') {
      await el.click({ timeout: 3000 });
    } else continue;
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => document.querySelector('main')?.innerHTML.length ?? 0);
    return { interacted: true, mutated: after !== before || tag === 'input' };
  }
  return { interacted: false, mutated: false };
}

async function main(): Promise<void> {
  const opts = parseArgs(process.argv.slice(2));
  const pw = await loadPlaywright();
  mkdirSync(opts.outDir, { recursive: true });
  const browser = await pw.chromium.launch({ headless: true });
  const matrix = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ] as const;
  const failures: string[] = [];

  try {
    for (const vp of matrix) {
      for (const lang of ['en', 'pt'] as const) {
        const label = `${vp.name}-${lang}`;
        const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
        const page = await context.newPage();
        const runtimeErrors: string[] = [];
        page.on('console', (msg) => {
          const m = msg as { type: () => string; text: () => string };
          if (m.type() === 'error') runtimeErrors.push(`console.error: ${m.text()}`);
        });
        page.on('pageerror', (err) => runtimeErrors.push(`pageerror: ${String(err)}`));

        const targetUrl = `${opts.url}/?file=${encodeURIComponent(opts.file)}&lang=${lang}`;
        await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 25000 });
        await page.waitForTimeout(350);

        const state = await page.evaluate(() => ({
          activeFile: new URL(window.location.href).searchParams.get('file'),
          isGeneric: Boolean(document.querySelector('[data-project-view="generic"]')),
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        if (state.activeFile !== opts.file) {
          failures.push(`${label}: active ?file= mismatch (got ${state.activeFile ?? 'null'}, expected ${opts.file})`);
        }
        if (opts.expectCustom && state.isGeneric) {
          failures.push(`${label}: rendered GenericProjectView fallback instead of custom view`);
        }
        if (state.scrollWidth > state.clientWidth + 1) {
          failures.push(`${label}: horizontal overflow (${state.scrollWidth}px > ${state.clientWidth}px)`);
        }

        const { interacted } = await exerciseLabControl(page);
        if (!interacted) failures.push(`${label}: no non-copy interactive lab control found in <main>`);

        const postOverflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
        );
        if (postOverflow) failures.push(`${label}: horizontal overflow after interaction`);

        await page.screenshot({ path: path.join(opts.outDir, `${label}.png`), fullPage: true });
        for (const err of runtimeErrors) failures.push(`${label}: ${err}`);
        await context.close();
        console.log(`smoke-view [${label}] file=${state.activeFile} generic=${state.isGeneric} ok=${runtimeErrors.length === 0}`);
      }
    }
  } finally {
    await browser.close();
  }

  if (failures.length > 0) {
    console.error(`smoke-view FAILED (${failures.length} issue${failures.length === 1 ? '' : 's'}):`);
    for (const f of failures) console.error(`  FAIL  ${f}`);
    process.exit(1);
  }
  console.log(`smoke-view PASS: screenshots saved to ${opts.outDir}`);
}

main().catch((err) => { console.error('smoke-view fatal error:', err); process.exit(1); });
