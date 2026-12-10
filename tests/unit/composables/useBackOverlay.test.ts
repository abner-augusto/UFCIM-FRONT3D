import { afterEach, describe, expect, it, vi } from 'vitest';
import { effectScope, nextTick, ref } from 'vue';
import { useBackOverlay } from '@/composables/useBackOverlay';
import * as overlayBack from '@/router/overlay-back';

afterEach(() => {
  overlayBack.resetOverlayBackForTests();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('useBackOverlay', () => {
  it('registers and unregisters synchronously with open state and disposes on unmount', () => {
    const regSpy = vi.spyOn(overlayBack, 'registerOverlayBack');
    const unregSpy = vi.spyOn(overlayBack, 'unregisterOverlayBack');

    const open = ref(false);
    const onBack = vi.fn();
    const scope = effectScope();

    scope.run(() => {
      useBackOverlay({ open, onBack, closeWatcher: false });
    });

    expect(regSpy).not.toHaveBeenCalled();

    open.value = true;
    expect(regSpy).toHaveBeenCalledTimes(1);

    open.value = false;
    expect(unregSpy).toHaveBeenCalledTimes(1);

    open.value = true;
    expect(regSpy).toHaveBeenCalledTimes(2);

    scope.stop();
    expect(unregSpy).toHaveBeenCalledTimes(2);
  });

  it('skips history registration when history is false while keeping CloseWatcher active', async () => {
    const regSpy = vi.spyOn(overlayBack, 'registerOverlayBack');
    const instances: { onclose: (() => void) | null; destroy: ReturnType<typeof vi.fn> }[] = [];
    class FakeCloseWatcher {
      onclose: (() => void) | null = null;
      destroy = vi.fn();
      constructor() { instances.push(this); }
    }
    vi.stubGlobal('window', { CloseWatcher: FakeCloseWatcher });

    const open = ref(true);
    const onBack = vi.fn();
    const onCloseWatcher = vi.fn();
    const scope = effectScope();

    scope.run(() => {
      useBackOverlay({ open, onBack, onCloseWatcher, history: false });
    });

    expect(regSpy).not.toHaveBeenCalled();
    expect(instances).toHaveLength(1);

    instances[0].onclose?.();
    expect(onCloseWatcher).toHaveBeenCalledTimes(1);
    expect(onBack).not.toHaveBeenCalled();

    open.value = false;
    await nextTick();
    expect(instances[0].destroy).toHaveBeenCalledTimes(1);
    scope.stop();
  });
});
