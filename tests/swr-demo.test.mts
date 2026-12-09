import assert from 'node:assert/strict';
import { afterEach, beforeEach, describe, it } from 'node:test';
import { INITIAL_DEMO_TODOS } from '../src/lib/swrDemo/constants.ts';
import {
  createDemoTodo,
  deleteDemoTodo,
  fetchDemoTodos,
  getDemoNetworkMode,
  resetDemoStore,
  setDemoNetworkMode,
  updateDemoTodo,
} from '../src/lib/swrDemo/store.ts';

const originalSetTimeout = globalThis.setTimeout;

describe('swrDemo/store', () => {
  beforeEach(() => {
    globalThis.setTimeout = ((fn: () => void) => {
      queueMicrotask(fn);
      return 0 as unknown as ReturnType<typeof setTimeout>;
    }) as typeof setTimeout;
    setDemoNetworkMode('happy');
    resetDemoStore();
  });

  afterEach(() => {
    globalThis.setTimeout = originalSetTimeout;
    setDemoNetworkMode('happy');
    resetDemoStore();
  });

  it('returns defensive clones on fetchDemoTodos and supports create, update, and delete', async () => {
    const initial = await fetchDemoTodos();
    assert.equal(initial.length, INITIAL_DEMO_TODOS.length);
    initial[0].title = 'Mutated externally';
    assert.equal((await fetchDemoTodos())[0].title, INITIAL_DEMO_TODOS[0].title);

    const created = await createDemoTodo({ title: 'Ship tests' });
    assert.equal(created.id, `t-${INITIAL_DEMO_TODOS.length + 1}`);
    assert.equal(created.done, false);

    const updated = await updateDemoTodo(created.id, { done: true });
    assert.equal(updated.done, true);

    await deleteDemoTodo(created.id);
    const afterDelete = await fetchDemoTodos();
    assert.equal(afterDelete.some((item) => item.id === created.id), false);
  });

  it('rejects missing IDs and simulated network errors cleanly', async () => {
    await assert.rejects(() => updateDemoTodo('t-missing', { done: true }), /not found/);

    setDemoNetworkMode('network-error');
    assert.equal(getDemoNetworkMode(), 'network-error');
    await assert.rejects(() => createDemoTodo({ title: 'Should fail' }), /simulated timeout/);
  });

  it('prevents stale in-flight mutations from mutating the store after resetDemoStore', async () => {
    let releaseTimer: (() => void) | null = null;
    globalThis.setTimeout = ((fn: () => void) => {
      releaseTimer = fn;
      return 0 as unknown as ReturnType<typeof setTimeout>;
    }) as typeof setTimeout;

    const pendingCreate = createDemoTodo({ title: 'Stale write' });
    resetDemoStore();
    assert.ok(releaseTimer);
    (releaseTimer as () => void)();
    await pendingCreate;

    const current = await fetchDemoTodos();
    assert.equal(current.length, INITIAL_DEMO_TODOS.length);
    assert.equal(current.some((item) => item.title === 'Stale write'), false);
  });
});
