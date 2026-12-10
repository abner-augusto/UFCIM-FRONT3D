import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, reactive, ref } from 'vue';
import type { LocationQuery, RouteLocationNormalized } from 'vue-router';

const backMock = vi.fn();
const goMock = vi.fn();
const replaceMock = vi.fn();
const afterEachHooks: Array<() => void> = [];
let routeUpdateGuard: ((to: RouteLocationNormalized, from: RouteLocationNormalized) => unknown) | null = null;
const routeState = reactive<{ query: LocationQuery }>({ query: {} });

vi.mock('vue-router', () => ({
  useRoute: () => routeState,
  useRouter: () => ({
    back: backMock,
    go: goMock,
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
  hasOpenOverlays: vi.fn(() => false),
  isPopstateNavigation: vi.fn(() => false),
  markRestoringCancelledPop: vi.fn(),
  navigateReplacingOverlayTrap: vi.fn(async () => true),
  popOverlayTrapWith: vi.fn(() => false),
  prepareTrapReplace: vi.fn(),
  unwindHistorySteps: vi.fn(async () => {}),
}));

vi.mock('@/router/overlay-back', () => overlayMocks);

import { omitSpaceQuery, useViewerSpaceHistory } from '@/composables/useViewerSpaceHistory';

beforeEach(() => {
  routeState.query = {};
  routeUpdateGuard = null;
  afterEachHooks.length = 0;
  backMock.mockReset();
  goMock.mockReset();
  replaceMock.mockReset();
  Object.values(overlayMocks).forEach((fn) => fn.mockReset());
  overlayMocks.hasOpenOverlays.mockReturnValue(false);
  overlayMocks.isPopstateNavigation.mockReturnValue(false);
  overlayMocks.navigateReplacingOverlayTrap.mockResolvedValue(true);
  overlayMocks.popOverlayTrapWith.mockReturnValue(false);
  overlayMocks.unwindHistorySteps.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useViewerSpaceHistory', () => {
  it('omits only the space parameter from a query object', () => {
    expect(omitSpaceQuery({ space: 'B1-01', block: 'bloco1' })).toEqual({ block: 'bloco1' });
  });

  it('tracks contiguous viewer-pushed spaces so close jumps straight back to maquete', async () => {
    vi.stubGlobal('window', { history: { state: {} } });

    const ready = ref(true);
    const popupOpen = ref(false);
    const scope = effectScope();
    const api = scope.run(() =>
      useViewerSpaceHistory({
        ready,
        hasSpace: () => true,
        isPopupOpen: () => popupOpen.value,
        isPopupDirty: () => false,
        requestPopupClose: vi.fn(),
        openByModelId: vi.fn(),
        closePopupLocal: vi.fn(),
      }),
    )!;

    await api.syncOpenSpace('B1-01');
    expect(overlayMocks.navigateReplacingOverlayTrap).toHaveBeenLastCalledWith({
      query: { space: 'B1-01' },
      state: { ufcimSpaceDepth: 1, ufcimDeepLinkDepth: 0 },
    });
    routeState.query = { space: 'B1-01' };

    await api.syncOpenSpace('B1-02');
    expect(overlayMocks.navigateReplacingOverlayTrap).toHaveBeenLastCalledWith({
      query: { space: 'B1-02' },
      state: { ufcimSpaceDepth: 2, ufcimDeepLinkDepth: 0 },
    });
    routeState.query = { space: 'B1-02' };

    api.syncCloseSpace();
    expect(goMock).toHaveBeenCalledWith(-2);
    scope.stop();
  });

  it('does not update depth when navigateReplacingOverlayTrap fails', async () => {
    vi.stubGlobal('window', { history: { state: {} } });
    overlayMocks.navigateReplacingOverlayTrap.mockResolvedValue(false);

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

    await api.syncOpenSpace('B1-01');
    routeState.query = { space: 'B1-01' };
    api.syncCloseSpace();

    expect(goMock).not.toHaveBeenCalled();
    expect(replaceMock).toHaveBeenCalledWith({ query: {} });
    scope.stop();
  });

  it('registers afterEach on deep-link close only when popOverlayTrapWith(0) returns true', () => {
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
    expect(afterEachHooks).toHaveLength(0);
    expect(replaceMock).toHaveBeenCalledWith({ query: { block: 'bloco1' } });

    overlayMocks.popOverlayTrapWith.mockReturnValue(true);
    api.syncCloseSpace();
    expect(afterEachHooks).toHaveLength(1);
    afterEachHooks[0]?.();
    expect(replaceMock).toHaveBeenCalledTimes(2);
    scope.stop();
  });

  it('morphs single space into trap when no overlay is open and unwinds when depth > 1 or overlay active', async () => {
    vi.stubGlobal('window', { history: { state: { ufcimSpaceDepth: 1 } } });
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
    expect(overlayMocks.unwindHistorySteps).not.toHaveBeenCalled();

    overlayMocks.hasOpenOverlays.mockReturnValue(true);
    await api.syncOpenSpace('B1-02');
    routeState.query = { space: 'B1-02' };
    await api.morphSpaceToTray();
    expect(overlayMocks.unwindHistorySteps).toHaveBeenCalledWith(1);
    scope.stop();
  });

  it('calls markRestoringCancelledPop only on popstate-driven dirty route updates', async () => {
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

    const from = { query: { space: 'B1-01' } } as unknown as RouteLocationNormalized;
    const to = { query: {} } as unknown as RouteLocationNormalized;

    expect(routeUpdateGuard?.(to, from)).toBe(false);
    expect(requestPopupClose).toHaveBeenCalledTimes(1);
    expect(overlayMocks.markRestoringCancelledPop).not.toHaveBeenCalled();

    overlayMocks.isPopstateNavigation.mockReturnValue(true);
    expect(routeUpdateGuard?.(to, from)).toBe(false);
    expect(overlayMocks.markRestoringCancelledPop).toHaveBeenCalledTimes(1);

    await nextTick();
    scope.stop();
  });
});
