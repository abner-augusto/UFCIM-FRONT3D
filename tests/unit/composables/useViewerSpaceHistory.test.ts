import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, reactive, ref } from 'vue';
import type { LocationQuery, RouteLocationNormalized } from 'vue-router';

const backMock = vi.fn();
const replaceMock = vi.fn();
const afterEachHooks: Array<() => void> = [];
let routeUpdateGuard: ((to: RouteLocationNormalized, from: RouteLocationNormalized) => unknown) | null = null;
const routeState = reactive<{ query: LocationQuery }>({ query: {} });

vi.mock('vue-router', () => ({
  useRoute: () => routeState,
  useRouter: () => ({
    back: backMock,
    replace: replaceMock,
    afterEach: (fn: () => void) => {
      afterEachHooks.push(fn);
      return () => {
        const idx = afterEachHooks.indexOf(fn);
        if (idx >= 0) afterEachHooks.splice(idx, 1);
      };
    },
  }),
  onBeforeRouteUpdate: (fn: (to: RouteLocationNormalized, from: RouteLocationNormalized) => unknown) => {
    routeUpdateGuard = fn;
  },
}));

const overlayMocks = vi.hoisted(() => ({
  hasActiveOverlayTrap: vi.fn(() => false),
  markRestoringCancelledPop: vi.fn(),
  navigateReplacingOverlayTrap: vi.fn(),
  popOverlayTrapWith: vi.fn(() => false),
  prepareTrapReplace: vi.fn(),
}));

vi.mock('@/router/overlay-back', () => overlayMocks);

import { omitSpaceQuery, useViewerSpaceHistory } from '@/composables/useViewerSpaceHistory';

beforeEach(() => {
  routeState.query = {};
  routeUpdateGuard = null;
  afterEachHooks.length = 0;
  backMock.mockReset();
  replaceMock.mockReset();
  Object.values(overlayMocks).forEach((fn) => fn.mockReset());
  overlayMocks.hasActiveOverlayTrap.mockReturnValue(false);
  overlayMocks.popOverlayTrapWith.mockReturnValue(false);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useViewerSpaceHistory', () => {
  it('omits only the space parameter from a query object', () => {
    expect(omitSpaceQuery({ space: 'B1-01', block: 'bloco1' })).toEqual({ block: 'bloco1' });
  });

  it('opens space from query when ready, syncs open/close, and closes popup when query space is popped', async () => {
    vi.stubGlobal('window', { history: { state: { ufcimSpaceFromViewer: true } } });
    routeState.query = { space: 'B1-01' };

    const ready = ref(false);
    const popupOpen = ref(false);
    const openByModelId = vi.fn(() => { popupOpen.value = true; });
    const closePopupLocal = vi.fn(() => { popupOpen.value = false; });

    const scope = effectScope();
    const api = scope.run(() =>
      useViewerSpaceHistory({
        ready,
        hasSpace: (id) => id === 'B1-01' || id === 'B1-02',
        isPopupOpen: () => popupOpen.value,
        isPopupDirty: () => false,
        requestPopupClose: vi.fn(),
        openByModelId,
        closePopupLocal,
      }),
    )!;

    expect(openByModelId).not.toHaveBeenCalled();

    ready.value = true;
    await nextTick();
    expect(openByModelId).toHaveBeenCalledWith('B1-01');

    routeState.query = {};
    await nextTick();
    expect(closePopupLocal).toHaveBeenCalledTimes(1);

    api.syncOpenSpace('B1-02');
    expect(overlayMocks.navigateReplacingOverlayTrap).toHaveBeenCalledWith({
      query: { space: 'B1-02' },
      state: { ufcimSpaceFromViewer: true },
    });

    routeState.query = { space: 'B1-02' };
    api.syncCloseSpace();
    expect(backMock).toHaveBeenCalledTimes(1);
    scope.stop();
  });

  it('replaces query without leaving viewer when closing a deep-linked space', async () => {
    vi.stubGlobal('window', { history: { state: {} } });
    routeState.query = { space: 'B1-01', block: 'bloco1' };

    const scope = effectScope();
    const api = scope.run(() =>
      useViewerSpaceHistory({
        ready: true,
        hasSpace: () => true,
        isPopupOpen: () => true,
        isPopupDirty: () => false,
        requestPopupClose: vi.fn(),
        openByModelId: vi.fn(),
        closePopupLocal: vi.fn(),
      }),
    )!;

    api.syncCloseSpace();
    expect(backMock).not.toHaveBeenCalled();
    expect(replaceMock).toHaveBeenCalledWith({ query: { block: 'bloco1' } });

    overlayMocks.hasActiveOverlayTrap.mockReturnValue(true);
    api.syncCloseSpace();
    expect(overlayMocks.popOverlayTrapWith).toHaveBeenCalledWith(0);
    afterEachHooks[0]?.();
    expect(replaceMock).toHaveBeenCalledTimes(2);
    scope.stop();
  });

  it('morphs viewer-pushed popup into a tray trap and cleans deep-linked space before opening tray', async () => {
    vi.stubGlobal('window', { history: { state: { ufcimSpaceFromViewer: true } } });
    routeState.query = { space: 'B1-01' };

    const scope = effectScope();
    const api = scope.run(() =>
      useViewerSpaceHistory({
        ready: true,
        hasSpace: () => true,
        isPopupOpen: () => true,
        isPopupDirty: () => false,
        requestPopupClose: vi.fn(),
        openByModelId: vi.fn(),
        closePopupLocal: vi.fn(),
      }),
    )!;

    await api.morphSpaceToTray();
    expect(overlayMocks.prepareTrapReplace).toHaveBeenCalledWith({});
    expect(replaceMock).not.toHaveBeenCalled();

    await api.morphSpaceToTray();
    expect(replaceMock).toHaveBeenCalledWith({ query: {} });
    scope.stop();
  });

  it('blocks browser Back and requests discard confirmation when RoomPopup is dirty', () => {
    const requestPopupClose = vi.fn();
    const scope = effectScope();
    scope.run(() =>
      useViewerSpaceHistory({
        ready: true,
        hasSpace: () => true,
        isPopupOpen: () => true,
        isPopupDirty: () => true,
        requestPopupClose,
        openByModelId: vi.fn(),
        closePopupLocal: vi.fn(),
      }),
    );

    const allowed = routeUpdateGuard?.(
      { query: {} } as unknown as RouteLocationNormalized,
      { query: { space: 'B1-01' } } as unknown as RouteLocationNormalized,
    );
    expect(allowed).toBe(false);
    expect(requestPopupClose).toHaveBeenCalledTimes(1);
    expect(overlayMocks.markRestoringCancelledPop).toHaveBeenCalledTimes(1);
    scope.stop();
  });
});
