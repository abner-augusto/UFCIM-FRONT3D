import { nextTick } from 'vue';
import type { LocationQueryRaw, RouteLocationNormalized, RouteLocationRaw, Router } from 'vue-router';
import {
  createHistoryWaiter,
  createSessionNonce,
  currentHistoryPosition,
  hasInAppBackEntry,
  readHistoryState,
} from '@/router/history-state';

export interface OverlayBackEntry {
  id: number;
  onBack: () => void;
  isOpen: () => boolean;
}

type TrapPhase = 'idle' | 'pushing' | 'popping' | 'handling-pop';
type PopDirection = 'back' | 'forward' | 'unknown';

export const TRAP_STATE_KEY = 'ufcimOverlayTrap';
const HISTORY_IDLE_FALLBACK_MS = 120;

let sessionNonce = createSessionNonce();
let boundRouter: Router | null = null;
let uninstallBeforeEach: (() => void) | null = null;
let uninstallAfterEach: (() => void) | null = null;
let uninstallHistoryListen: (() => void) | null = null;

const stack: OverlayBackEntry[] = [];
let nextEntryId = 1;
let trapCounter = 0;
let activeTrapId: string | null = null;
let activeTrapPosition: number | null = null;
let phase: TrapPhase = 'idle';
let activePopDirection: PopDirection | null = null;
let nextTrapReplaceQuery: LocationQueryRaw | null = null;
let pushScheduled = false;
let popTimer: ReturnType<typeof setTimeout> | null = null;
let reconciling = false;

const historyWait = createHistoryWaiter(HISTORY_IDLE_FALLBACK_MS, () => {
  if (phase === 'popping') phase = 'idle';
});

function currentTrapInHistory(): string | null {
  const value = readHistoryState()?.[TRAP_STATE_KEY];
  return typeof value === 'string' && value.length > 0 ? value : null;
}

function clearActiveTrap() {
  activeTrapId = null;
  activeTrapPosition = null;
}

function clearPopTimer() {
  if (!popTimer) return;
  clearTimeout(popTimer);
  popTimer = null;
}

function pruneClosedEntries() {
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    if (!stack[i].isOpen()) stack.splice(i, 1);
  }
}

async function pushTrapEntry(router: Router): Promise<boolean> {
  if (typeof router.isReady === 'function') await router.isReady();
  pruneClosedEntries();
  if (stack.length === 0 || router.currentRoute.value.matched.length === 0) return false;

  const trapId = `${sessionNonce}:${++trapCounter}`;
  const replaceQuery = nextTrapReplaceQuery;
  nextTrapReplaceQuery = null;
  const current = router.currentRoute.value;
  const target = {
    path: current.path,
    query: replaceQuery ?? current.query,
    hash: current.hash,
    force: true,
    state: { [TRAP_STATE_KEY]: trapId },
  };

  phase = 'pushing';
  let failure: unknown;
  try {
    failure = await (replaceQuery !== null ? router.replace(target) : router.push(target));
  } finally {
    if (phase === 'pushing') phase = 'idle';
  }

  if (!failure && currentTrapInHistory() === trapId && hasInAppBackEntry()) {
    activeTrapId = trapId;
    activeTrapPosition = currentHistoryPosition();
    return true;
  }
  return false;
}

async function reconcileTrap() {
  pushScheduled = false;
  clearPopTimer();
  if (reconciling || !boundRouter || phase === 'handling-pop') return;
  reconciling = true;
  try {
    while (boundRouter) {
      const wait = historyWait.current();
      if (wait) await wait;
      pruneClosedEntries();
      const inHistory = currentTrapInHistory();

      if (stack.length > 0) {
        if (activeTrapId !== null && inHistory === activeTrapId) return;
        if (!(await pushTrapEntry(boundRouter))) return;
        continue;
      }

      if (activeTrapId !== null) {
        const expected = activeTrapId;
        clearActiveTrap();
        if (inHistory === expected && hasInAppBackEntry()) {
          phase = 'popping';
          void historyWait.begin();
          boundRouter.back();
          continue;
        }
      }
      return;
    }
  } finally {
    reconciling = false;
  }
}

function schedulePushReconcile() {
  clearPopTimer();
  if (pushScheduled || !boundRouter) return;
  pushScheduled = true;
  queueMicrotask(() => { void reconcileTrap(); });
}

function schedulePopReconcile() {
  if (!boundRouter || stack.length > 0 || activeTrapId === null || popTimer) return;
  popTimer = setTimeout(() => { popTimer = null; void reconcileTrap(); }, 0);
}

export const allocateOverlayId = (): number => nextEntryId++;
export const prepareTrapReplace = (query: LocationQueryRaw): void => { nextTrapReplaceQuery = query; };
export const markRestoringCancelledPop = (): void => { void historyWait.begin(); };
export const isPopstateNavigation = (): boolean => activePopDirection !== null;
export const hasActiveOverlayTrap = (): boolean => activeTrapId !== null && currentTrapInHistory() === activeTrapId;

export function hasOpenOverlays(): boolean {
  pruneClosedEntries();
  return stack.length > 0;
}

export function registerOverlayBack(entry: OverlayBackEntry): void {
  const existing = stack.findIndex((item) => item.id === entry.id);
  if (existing >= 0) stack.splice(existing, 1);
  stack.push(entry);
  schedulePushReconcile();
}

export function unregisterOverlayBack(id: number): void {
  const index = stack.findIndex((item) => item.id === id);
  if (index >= 0) stack.splice(index, 1);
  schedulePopReconcile();
}

export function popOverlayTrapWith(extraBackSteps = 0): boolean {
  if (!boundRouter || !hasActiveOverlayTrap() || !hasInAppBackEntry()) return false;
  clearPopTimer();
  clearActiveTrap();
  phase = 'popping';
  void historyWait.begin();
  boundRouter.go(-(1 + extraBackSteps));
  return true;
}

export async function unwindHistorySteps(steps: number): Promise<void> {
  if (!boundRouter || steps <= 0 || !hasInAppBackEntry()) return;
  clearPopTimer();
  const wait = historyWait.begin();
  boundRouter.go(-steps);
  await wait;
}

export async function navigateReplacingOverlayTrap(
  location: RouteLocationRaw & { state?: Record<string, unknown> },
): Promise<boolean> {
  if (!boundRouter) return false;
  clearPopTimer();
  await nextTick();
  pruneClosedEntries();
  const shouldReplace = hasActiveOverlayTrap() && stack.length === 0;
  if (shouldReplace) clearActiveTrap();
  const baseState = typeof location === 'object' && location && 'state' in location ? location.state : undefined;
  const nextState = { ...baseState, [TRAP_STATE_KEY]: null };
  const target = typeof location === 'string'
    ? { path: location, replace: shouldReplace, state: nextState }
    : { ...location, replace: shouldReplace || location.replace, state: nextState };
  return !(await boundRouter.push(target));
}

async function handleTrapPop(): Promise<boolean> {
  clearPopTimer();
  pruneClosedEntries();
  if (stack.length === 0) {
    clearActiveTrap();
    return true;
  }
  phase = 'handling-pop';
  try {
    stack[stack.length - 1].onBack();
    await nextTick();
    clearPopTimer();
    pruneClosedEntries();
    if (stack.length > 0) {
      void historyWait.begin();
      return false;
    }
    clearActiveTrap();
    return true;
  } finally {
    if (phase === 'handling-pop') phase = 'idle';
  }
}

function handleOrphanTrap(direction: PopDirection): boolean {
  if (direction === 'forward') return false;
  if (direction === 'back' && hasInAppBackEntry() && boundRouter) {
    const router = boundRouter;
    setTimeout(() => {
      if (activeTrapId !== null || stack.length > 0 || currentTrapInHistory() === null) return;
      phase = 'popping';
      void historyWait.begin();
      router.back();
    }, 0);
  }
  return true;
}

function handlePopNavigation(popDirection: PopDirection, inHistory: string | null) {
  if (activeTrapId !== null) {
    const destPos = currentHistoryPosition();
    if (activeTrapPosition !== null && destPos !== null && destPos >= activeTrapPosition) return true;
    return inHistory !== activeTrapId ? handleTrapPop() : true;
  }
  return stack.length === 0 && inHistory !== null ? handleOrphanTrap(popDirection) : true;
}

function handleBeforeEach(to: RouteLocationNormalized, from: RouteLocationNormalized) {
  if (phase === 'pushing') return true;
  if (phase === 'popping') {
    phase = 'idle';
    historyWait.finish();
    return true;
  }
  const popDirection = activePopDirection;
  const inHistory = currentTrapInHistory();
  if (popDirection) return handlePopNavigation(popDirection, inHistory);

  if (activeTrapId !== null && inHistory === activeTrapId && to.fullPath !== from.fullPath) {
    pruneClosedEntries();
    if (to.path !== from.path || stack.length === 0) {
      clearPopTimer();
      clearActiveTrap();
      return { path: to.path, query: to.query, hash: to.hash, replace: true, state: { [TRAP_STATE_KEY]: null } };
    }
  }
  return true;
}

function handleAfterEach() {
  activePopDirection = null;
  if (phase === 'idle' && activeTrapId === null) {
    void nextTick(() => {
      pruneClosedEntries();
      if (stack.length > 0 && activeTrapId === null) schedulePushReconcile();
    });
  }
}

function detachListeners() {
  uninstallBeforeEach?.();
  uninstallAfterEach?.();
  uninstallHistoryListen?.();
  uninstallBeforeEach = uninstallAfterEach = uninstallHistoryListen = null;
}

export function installOverlayBackGuard(router: Router): () => void {
  detachListeners();
  boundRouter = router;
  uninstallHistoryListen = router.options?.history?.listen?.((_to, _from, info) => {
    activePopDirection = info.direction === 'forward' ? 'forward' : info.direction === 'back' ? 'back' : 'unknown';
  }) ?? null;
  uninstallBeforeEach = router.beforeEach(handleBeforeEach);
  uninstallAfterEach = router.afterEach(handleAfterEach);
  return () => {
    detachListeners();
    if (boundRouter === router) boundRouter = null;
  };
}

export function resetOverlayBackForTests(): void {
  detachListeners();
  boundRouter = null;
  stack.length = 0;
  nextEntryId = 1;
  trapCounter = 0;
  sessionNonce = createSessionNonce();
  clearActiveTrap();
  phase = 'idle';
  activePopDirection = null;
  nextTrapReplaceQuery = null;
  pushScheduled = false;
  clearPopTimer();
  reconciling = false;
  historyWait.finish();
}
