import { afterEach, describe, expect, it, vi } from 'vitest';
import { createMemoryHistory, createRouter, type RouterHistory } from 'vue-router';
import {
  allocateOverlayId,
  hasActiveOverlayTrap,
  installOverlayBackGuard,
  markRestoringCancelledPop,
  navigateReplacingOverlayTrap,
  popOverlayTrapWith,
  prepareTrapReplace,
  registerOverlayBack,
  resetOverlayBackForTests,
  unregisterOverlayBack,
} from '@/router/overlay-back';

interface FakeHistoryEntry {
  url: string;
  state: Record<string, unknown> | null;
}

function createSyncedHistory(): {
  history: RouterHistory;
  entries: FakeHistoryEntry[];
  getIndex: () => number;
} {
  const memory = createMemoryHistory();
  const entries: FakeHistoryEntry[] = [{ url: '/', state: null }];
  let index = 0;
  const popListeners = new Set<() => void>();

  vi.stubGlobal('window', {
    history: {
      get state() {
        return entries[index]?.state ?? null;
      },
      get length() {
        return entries.length;
      },
    },
    addEventListener: (_event: string, fn: () => void) => popListeners.add(fn),
    removeEventListener: (_event: string, fn: () => void) => popListeners.delete(fn),
  });

  const origPush = memory.push.bind(memory);
  const origReplace = memory.replace.bind(memory);
  const origGo = memory.go.bind(memory);

  memory.push = (to, data) => {
    entries.splice(index + 1);
    entries.push({ url: to, state: (data as Record<string, unknown> | undefined) ?? null });
    index = entries.length - 1;
    origPush(to, data);
  };

  memory.replace = (to, data) => {
    entries[index] = { url: to, state: (data as Record<string, unknown> | undefined) ?? null };
    origReplace(to, data);
  };

  memory.go = (delta, triggerListeners) => {
    index = Math.max(0, Math.min(entries.length - 1, index + delta));
    for (const listener of [...popListeners]) listener();
    origGo(delta, triggerListeners);
  };

  return { history: memory, entries, getIndex: () => index };
}

function createTestRouter() {
  const synced = createSyncedHistory();
  const router = createRouter({
    history: synced.history,
    routes: [
      { path: '/campus', name: 'campus-select', component: { template: '<div />' } },
      { path: '/campus/:campusId/viewer', name: 'viewer', component: { template: '<div />' } },
      { path: '/relatorios', name: 'reports', component: { template: '<div />' } },
    ],
  });
  return { router, ...synced };
}

async function flush() {
  await Promise.resolve();
  await Promise.resolve();
  await new Promise((r) => setTimeout(r, 15));
}

afterEach(() => {
  resetOverlayBackForTests();
  vi.unstubAllGlobals();
});

describe('overlay-back controller', () => {
  it('pushes one trap for stacked overlays, closes LIFO on back, and pops trap on last close', async () => {
    const { router, entries } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);

    let firstOpen = true;
    let secondOpen = true;
    const firstId = allocateOverlayId();
    const secondId = allocateOverlayId();

    registerOverlayBack({
      id: firstId,
      isOpen: () => firstOpen,
      onBack: () => { firstOpen = false; unregisterOverlayBack(firstId); },
    });
    await flush();
    expect(hasActiveOverlayTrap()).toBe(true);
    const countAfterFirst = entries.length;

    registerOverlayBack({
      id: secondId,
      isOpen: () => secondOpen,
      onBack: () => { secondOpen = false; unregisterOverlayBack(secondId); },
    });
    await flush();
    expect(entries.length).toBe(countAfterFirst);

    router.back();
    await flush();
    expect(secondOpen).toBe(false);
    expect(firstOpen).toBe(true);
    expect(hasActiveOverlayTrap()).toBe(true);

    router.back();
    await flush();
    expect(firstOpen).toBe(false);
    expect(hasActiveOverlayTrap()).toBe(false);
  });

  it('pops the trap when the last overlay closes programmatically', async () => {
    const { router, getIndex } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);
    const baseIndex = getIndex();

    let open = true;
    const id = allocateOverlayId();
    registerOverlayBack({ id, isOpen: () => open, onBack: () => { open = false; } });
    await flush();
    expect(getIndex()).toBe(baseIndex + 1);
    expect(hasActiveOverlayTrap()).toBe(true);

    open = false;
    unregisterOverlayBack(id);
    await flush();
    expect(getIndex()).toBe(baseIndex);
    expect(hasActiveOverlayTrap()).toBe(false);
  });

  it('overwrites the ephemeral trap on forward navigation instead of stacking above it', async () => {
    const { router, entries } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);

    let open = true;
    const id = allocateOverlayId();
    registerOverlayBack({ id, isOpen: () => open, onBack: () => { open = false; } });
    await flush();
    const lenWithTrap = entries.length;

    open = false;
    unregisterOverlayBack(id);
    await router.push('/relatorios');
    await flush();

    expect(router.currentRoute.value.path).toBe('/relatorios');
    expect(hasActiveOverlayTrap()).toBe(false);
    expect(entries.length).toBe(lenWithTrap);
  });

  it('supports prepareTrapReplace, popOverlayTrapWith, markRestoringCancelledPop, and navigateReplacingOverlayTrap', async () => {
    const { router, getIndex } = createTestRouter();
    await router.push('/campus/benfica/viewer?space=B1-01');
    installOverlayBackGuard(router);
    const indexBeforeMorph = getIndex();

    prepareTrapReplace({});
    let open = true;
    const id = allocateOverlayId();
    registerOverlayBack({ id, isOpen: () => open, onBack: () => { open = false; } });
    await flush();

    expect(getIndex()).toBe(indexBeforeMorph);
    expect(router.currentRoute.value.query).toEqual({});
    expect(hasActiveOverlayTrap()).toBe(true);

    await navigateReplacingOverlayTrap({ query: { space: 'B1-02' }, state: { ufcimSpaceFromViewer: true } });
    await flush();
    expect(router.currentRoute.value.query.space).toBe('B1-02');
    expect(hasActiveOverlayTrap()).toBe(false);

    markRestoringCancelledPop();
    const id2 = allocateOverlayId();
    let open2 = true;
    registerOverlayBack({ id: id2, isOpen: () => open2, onBack: () => { open2 = false; } });
    await new Promise((r) => setTimeout(r, 150));
    expect(hasActiveOverlayTrap()).toBe(true);

    const popped = popOverlayTrapWith(0);
    expect(popped).toBe(true);
    await flush();
    expect(hasActiveOverlayTrap()).toBe(false);
  });
});
