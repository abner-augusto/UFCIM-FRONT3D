import type { LocationQueryRaw, RouteLocationNormalized, RouteLocationRaw, Router } from 'vue-router';

export interface OverlayBackEntry {
  id: number;
  onBack: () => void;
  isOpen: () => boolean;
}

const TRAP_STATE_KEY = 'ufcimOverlayTrap';
const HISTORY_IDLE_FALLBACK_MS = 120;

let boundRouter: Router | null = null;
let uninstallBeforeEach: (() => void) | null = null;

const stack: OverlayBackEntry[] = [];
let nextEntryId = 1;
let nextTrapId = 1;
let activeTrapId: number | null = null;
let pendingTrapPush = false;
let pendingTrapPop = false;
let pendingReplaceNextTrap = false;
let pendingReplaceQuery: LocationQueryRaw | null = null;
let pushScheduled = false;
let popTimer: ReturnType<typeof setTimeout> | null = null;
let reconciling = false;

let historyIdlePromise: Promise<void> | null = null;
let resolveHistoryIdle: (() => void) | null = null;
let historyIdleTimer: ReturnType<typeof setTimeout> | null = null;
let popstateCleanup: (() => void) | null = null;

function readHistoryState(): Record<string, unknown> | null {
  if (typeof window === 'undefined' || !window.history) return null;
  const state = window.history.state;
  return state && typeof state === 'object' ? (state as Record<string, unknown>) : null;
}

function currentTrapInHistory(): number | null {
  const value = readHistoryState()?.[TRAP_STATE_KEY];
  return typeof value === 'number' ? value : null;
}

function hasInAppBackEntry(): boolean {
  const state = readHistoryState();
  if (!state || !('back' in state)) return true;
  return typeof state.back === 'string' && state.back.length > 0;
}

function clearPopTimer() {
  if (!popTimer) return;
  clearTimeout(popTimer);
  popTimer = null;
}

function finishHistoryWait() {
  if (historyIdleTimer) {
    clearTimeout(historyIdleTimer);
    historyIdleTimer = null;
  }
  if (popstateCleanup) {
    popstateCleanup();
    popstateCleanup = null;
  }
  const done = resolveHistoryIdle;
  resolveHistoryIdle = null;
  historyIdlePromise = null;
  done?.();
}

function beginHistoryWait() {
  finishHistoryWait();
  historyIdlePromise = new Promise<void>((resolve) => {
    resolveHistoryIdle = resolve;
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      const onPop = () => finishHistoryWait();
      window.addEventListener('popstate', onPop, { once: true });
      popstateCleanup = () => window.removeEventListener('popstate', onPop);
    }
    historyIdleTimer = setTimeout(finishHistoryWait, HISTORY_IDLE_FALLBACK_MS);
  });
}

function pruneClosedEntries() {
  for (let i = stack.length - 1; i >= 0; i -= 1) {
    if (!stack[i].isOpen()) stack.splice(i, 1);
  }
}

async function pushTrapEntry(router: Router): Promise<boolean> {
  if (typeof router.isReady === 'function') {
    await router.isReady();
  }
  pruneClosedEntries();
  if (stack.length === 0 || router.currentRoute.value.matched.length === 0) {
    return false;
  }

  const trapId = nextTrapId++;
  const useReplace = pendingReplaceNextTrap;
  const current = router.currentRoute.value;
  const query = useReplace && pendingReplaceQuery !== null ? pendingReplaceQuery : current.query;
  pendingReplaceNextTrap = false;
  pendingReplaceQuery = null;

  pendingTrapPush = true;
  let failure: unknown;
  try {
    const target = {
      path: current.path,
      query,
      hash: current.hash,
      force: true,
      state: { [TRAP_STATE_KEY]: trapId },
    };
    failure = await (useReplace ? router.replace(target) : router.push(target));
  } finally {
    pendingTrapPush = false;
  }

  if (!failure && currentTrapInHistory() === trapId && hasInAppBackEntry()) {
    activeTrapId = trapId;
    return true;
  }
  return false;
}

async function reconcileTrap() {
  pushScheduled = false;
  clearPopTimer();
  if (reconciling || !boundRouter) return;
  reconciling = true;

  try {
    while (boundRouter) {
      if (historyIdlePromise) await historyIdlePromise;
      pruneClosedEntries();
      const inHistory = currentTrapInHistory();

      if (stack.length > 0) {
        if (activeTrapId !== null && inHistory === activeTrapId) return;
        const pushed = await pushTrapEntry(boundRouter);
        if (!pushed) return;
        continue;
      }

      if (activeTrapId !== null) {
        const expected = activeTrapId;
        activeTrapId = null;
        if (inHistory === expected && hasInAppBackEntry()) {
          pendingTrapPop = true;
          beginHistoryWait();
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
  queueMicrotask(() => {
    void reconcileTrap();
  });
}

function schedulePopReconcile() {
  if (!boundRouter || stack.length > 0 || activeTrapId === null || popTimer) return;
  popTimer = setTimeout(() => {
    popTimer = null;
    void reconcileTrap();
  }, 0);
}

export function allocateOverlayId(): number {
  return nextEntryId++;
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

export function prepareTrapReplace(query?: LocationQueryRaw): void {
  pendingReplaceNextTrap = true;
  pendingReplaceQuery = query ?? null;
}

export function markRestoringCancelledPop(): void {
  beginHistoryWait();
}

export function hasActiveOverlayTrap(): boolean {
  return activeTrapId !== null && currentTrapInHistory() === activeTrapId;
}

export function popOverlayTrapWith(extraBackSteps = 0): boolean {
  if (!boundRouter || !hasActiveOverlayTrap() || !hasInAppBackEntry()) return false;
  clearPopTimer();
  activeTrapId = null;
  pendingTrapPop = true;
  beginHistoryWait();
  boundRouter.go(-(1 + extraBackSteps));
  return true;
}

export async function navigateReplacingOverlayTrap(
  location: RouteLocationRaw & { state?: Record<string, unknown> },
): Promise<void> {
  if (!boundRouter) return;
  clearPopTimer();
  const shouldReplace = hasActiveOverlayTrap();
  if (shouldReplace) activeTrapId = null;
  const target = typeof location === 'string'
    ? { path: location, replace: shouldReplace }
    : { ...location, replace: shouldReplace || location.replace };
  await boundRouter.push(target);
}

function handleTrapPop(): boolean {
  clearPopTimer();
  pruneClosedEntries();
  if (stack.length === 0) {
    activeTrapId = null;
    return true;
  }

  stack[stack.length - 1].onBack();
  pruneClosedEntries();

  if (stack.length > 0) {
    beginHistoryWait();
    return false;
  }

  activeTrapId = null;
  return true;
}

function handleBeforeEach(to: RouteLocationNormalized, from: RouteLocationNormalized) {
  if (pendingTrapPush) return true;
  if (pendingTrapPop) {
    pendingTrapPop = false;
    finishHistoryWait();
    return true;
  }
  if (activeTrapId === null) return true;

  if (currentTrapInHistory() !== activeTrapId) {
    return handleTrapPop();
  }

  if (to.fullPath !== from.fullPath) {
    clearPopTimer();
    activeTrapId = null;
    stack.length = 0;
    return { path: to.path, query: to.query, hash: to.hash, replace: true };
  }
  return true;
}

export function installOverlayBackGuard(router: Router): () => void {
  uninstallBeforeEach?.();
  boundRouter = router;
  uninstallBeforeEach = router.beforeEach(handleBeforeEach);
  return () => {
    uninstallBeforeEach?.();
    uninstallBeforeEach = null;
    if (boundRouter === router) boundRouter = null;
  };
}

export function resetOverlayBackForTests(): void {
  uninstallBeforeEach?.();
  uninstallBeforeEach = null;
  boundRouter = null;
  stack.length = 0;
  nextEntryId = 1;
  nextTrapId = 1;
  activeTrapId = null;
  pendingTrapPush = false;
  pendingTrapPop = false;
  pendingReplaceNextTrap = false;
  pendingReplaceQuery = null;
  pushScheduled = false;
  clearPopTimer();
  reconciling = false;
  finishHistoryWait();
}
