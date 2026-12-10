export function readHistoryState(): Record<string, unknown> | null {
  if (typeof window === 'undefined' || !window.history) return null;
  const state = window.history.state;
  return state && typeof state === 'object' ? (state as Record<string, unknown>) : null;
}

export function hasInAppBackEntry(): boolean {
  const back = readHistoryState()?.back;
  return typeof back === 'string' && back.length > 0;
}

export function currentHistoryPosition(): number | null {
  const value = readHistoryState()?.position;
  return typeof value === 'number' ? value : null;
}

export function createSessionNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().slice(0, 8);
  }
  return Math.random().toString(36).slice(2, 10);
}

export interface HistoryWaiter {
  begin: () => Promise<void>;
  finish: () => void;
  current: () => Promise<void> | null;
}

export function createHistoryWaiter(fallbackMs: number, onFinish?: () => void): HistoryWaiter {
  let promise: Promise<void> | null = null;
  let resolveWait: (() => void) | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let popstateCleanup: (() => void) | null = null;

  function finish() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    if (popstateCleanup) {
      popstateCleanup();
      popstateCleanup = null;
    }
    onFinish?.();
    const done = resolveWait;
    resolveWait = null;
    promise = null;
    done?.();
  }

  function begin(): Promise<void> {
    finish();
    promise = new Promise<void>((resolve) => {
      resolveWait = resolve;
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        const onPop = () => finish();
        window.addEventListener('popstate', onPop, { once: true });
        popstateCleanup = () => window.removeEventListener('popstate', onPop);
      }
      timer = setTimeout(finish, fallbackMs);
    });
    return promise;
  }

  return { begin, finish, current: () => promise };
}
