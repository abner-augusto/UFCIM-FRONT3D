import { afterEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { createMemoryHistory, createRouter, type RouterHistory } from 'vue-router';
import {
  TRAP_STATE_KEY,
  allocateOverlayId,
  hasActiveOverlayTrap,
  installOverlayBackGuard,
  isPopstateNavigation,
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
  state: Record<string, unknown>;
}

function createSyncedHistory(): {
  history: RouterHistory;
  entries: FakeHistoryEntry[];
  goDeltas: number[];
  getIndex: () => number;
} {
  const memory = createMemoryHistory();
  const entries: FakeHistoryEntry[] = [{ url: '/', state: { back: null, current: '/', forward: null, position: 0 } }];
  let index = 0;
  const goDeltas: number[] = [];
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
    const prev = entries[index];
    prev.state = { ...prev.state, forward: to };
    entries.splice(index + 1);
    entries.push({
      url: to,
      state: {
        back: prev.url,
        current: to,
        forward: null,
        position: index + 1,
        ...((data as Record<string, unknown> | undefined) ?? {}),
      },
    });
    index = entries.length - 1;
    origPush(to, data);
  };

  memory.replace = (to, data) => {
    const prev = entries[index];
    entries[index] = {
      url: to,
      state: {
        ...prev.state,
        current: to,
        position: index,
        ...((data as Record<string, unknown> | undefined) ?? {}),
      },
    };
    origReplace(to, data);
  };

  memory.go = (delta, triggerListeners) => {
    goDeltas.push(delta);
    index = Math.max(0, Math.min(entries.length - 1, index + delta));
    for (const listener of [...popListeners]) listener();
    origGo(delta, triggerListeners);
  };

  return { history: memory, entries, goDeltas, getIndex: () => index };
}

function createTestRouter() {
  const synced = createSyncedHistory();
  const router = createRouter({
    history: synced.history,
    routes: [
      { path: '/campus', name: 'campus-select', component: { template: '<div />' } },
      { path: '/campus/:campusId/viewer', name: 'viewer', component: { template: '<div />' } },
      { path: '/relatorios', name: 'reports', component: { template: '<div />' } },
      { path: '/notificacoes', name: 'notifications', component: { template: '<div />' } },
    ],
  });
  return { router, ...synced };
}

async function flush() {
  await nextTick();
  await Promise.resolve();
  await new Promise((r) => setTimeout(r, 20));
}

afterEach(() => {
  resetOverlayBackForTests();
  vi.unstubAllGlobals();
});

describe('overlay-back controller', () => {
  it('closes parent-controlled overlay on Back in one step with no go(+1) bounce', async () => {
    const { router, goDeltas, getIndex } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);
    const baseIndex = getIndex();

    let open = true;
    const id = allocateOverlayId();
    registerOverlayBack({
      id,
      isOpen: () => open,
      onBack: () => {
        void nextTick(() => {
          open = false;
          unregisterOverlayBack(id);
        });
      },
    });
    await flush();
    expect(hasActiveOverlayTrap()).toBe(true);
    goDeltas.length = 0;

    router.back();
    await flush();

    expect(open).toBe(false);
    expect(getIndex()).toBe(baseIndex);
    expect(hasActiveOverlayTrap()).toBe(false);
    expect(goDeltas).toEqual([-1]);
  });

  it('closes stacked overlays LIFO with a single trap entry', async () => {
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
      onBack: () => { void nextTick(() => { firstOpen = false; unregisterOverlayBack(firstId); }); },
    });
    await flush();
    const countAfterFirst = entries.length;

    registerOverlayBack({
      id: secondId,
      isOpen: () => secondOpen,
      onBack: () => { void nextTick(() => { secondOpen = false; unregisterOverlayBack(secondId); }); },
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

  it('keeps fullscreen trap alive when pushing ?space above it and unwinds popup then fullscreen', async () => {
    const { router, getIndex } = createTestRouter();
    await router.push('/campus');
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);
    const viewerIndex = getIndex();

    let fullscreen = true;
    const fsId = allocateOverlayId();
    registerOverlayBack({
      id: fsId,
      isOpen: () => fullscreen,
      onBack: () => { fullscreen = false; unregisterOverlayBack(fsId); },
    });
    await flush();
    expect(getIndex()).toBe(viewerIndex + 1);

    const ok = await navigateReplacingOverlayTrap({
      query: { space: 'B1-01' },
      state: { ufcimSpaceDepth: 1 },
    });
    await flush();
    expect(ok).toBe(true);
    expect(router.currentRoute.value.query.space).toBe('B1-01');
    expect(getIndex()).toBe(viewerIndex + 2);

    router.back();
    await flush();
    expect(router.currentRoute.value.query.space).toBeUndefined();
    expect(fullscreen).toBe(true);
    expect(hasActiveOverlayTrap()).toBe(true);

    router.back();
    await flush();
    expect(fullscreen).toBe(false);
    expect(getIndex()).toBe(viewerIndex);
    expect(router.currentRoute.value.path).toBe('/campus/benfica/viewer');
  });

  it('strips trap key on forward replace, avoids reload ID collisions, and skips orphan trap on Forward', async () => {
    const { router, entries, getIndex } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);

    let drawerOpen = true;
    const id1 = allocateOverlayId();
    registerOverlayBack({
      id: id1,
      isOpen: () => drawerOpen,
      onBack: () => { drawerOpen = false; unregisterOverlayBack(id1); },
    });
    await flush();
    const firstTrapId = entries[getIndex()].state[TRAP_STATE_KEY];
    expect(typeof firstTrapId).toBe('string');

    drawerOpen = false;
    unregisterOverlayBack(id1);
    await router.push('/notificacoes');
    await flush();
    expect(router.currentRoute.value.path).toBe('/notificacoes');
    expect(entries[getIndex()].state[TRAP_STATE_KEY]).toBeNull();

    resetOverlayBackForTests();
    installOverlayBackGuard(router);
    let drawer2Open = true;
    const id2 = allocateOverlayId();
    registerOverlayBack({
      id: id2,
      isOpen: () => drawer2Open,
      onBack: () => { drawer2Open = false; unregisterOverlayBack(id2); },
    });
    await flush();
    expect(entries[getIndex()].state[TRAP_STATE_KEY]).not.toBe(firstTrapId);

    router.back();
    await flush();
    expect(drawer2Open).toBe(false);
    const indexAfterClose = getIndex();

    router.go(1);
    await flush();
    expect(getIndex()).toBe(indexAfterClose);
  });

  it('re-pushes a sentinel when an overlay remains open across a forward route navigation', async () => {
    const { router } = createTestRouter();
    await router.push('/campus/benfica/viewer');
    installOverlayBackGuard(router);

    let stickyOpen = true;
    const id = allocateOverlayId();
    registerOverlayBack({
      id,
      isOpen: () => stickyOpen,
      onBack: () => { stickyOpen = false; unregisterOverlayBack(id); },
    });
    await flush();

    await router.push('/relatorios');
    await flush();
    expect(router.currentRoute.value.path).toBe('/relatorios');
    expect(hasActiveOverlayTrap()).toBe(true);

    router.back();
    await flush();
    expect(stickyOpen).toBe(false);
  });

  it('supports prepareTrapReplace, popOverlayTrapWith, markRestoringCancelledPop, and isPopstateNavigation', async () => {
    const { router, getIndex } = createTestRouter();
    await router.push('/campus');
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
    expect(isPopstateNavigation()).toBe(false);

    markRestoringCancelledPop();
    await new Promise((r) => setTimeout(r, 150));

    open = false;
    expect(popOverlayTrapWith(0)).toBe(true);
    await flush();
    expect(hasActiveOverlayTrap()).toBe(false);
  });
});
