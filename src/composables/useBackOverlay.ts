import { getCurrentScope, onScopeDispose, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { useCloseWatcher } from '@/composables/useCloseWatcher';
import { allocateOverlayId, registerOverlayBack, unregisterOverlayBack } from '@/router/overlay-back';

export interface UseBackOverlayOptions {
  open: MaybeRefOrGetter<boolean>;
  onBack: () => void;
  closeWatcherOpen?: MaybeRefOrGetter<boolean>;
  onCloseWatcher?: () => void;
  history?: boolean;
  closeWatcher?: boolean;
}

export function useBackOverlay(options: UseBackOverlayOptions): void {
  const useHistory = options.history ?? true;
  const useWatcher = options.closeWatcher ?? true;
  const isOpen = () => Boolean(toValue(options.open));

  if (useWatcher) {
    useCloseWatcher(options.closeWatcherOpen ?? isOpen, options.onCloseWatcher ?? options.onBack);
  }

  if (!useHistory) return;

  const entryId = allocateOverlayId();
  let registered = false;

  function sync(open: boolean) {
    if (open && !registered) {
      registered = true;
      registerOverlayBack({
        id: entryId,
        onBack: options.onBack,
        isOpen,
      });
    } else if (!open && registered) {
      registered = false;
      unregisterOverlayBack(entryId);
    }
  }

  watch(isOpen, sync, { immediate: true, flush: 'sync' });

  if (getCurrentScope()) {
    onScopeDispose(() => {
      if (registered) {
        registered = false;
        unregisterOverlayBack(entryId);
      }
    });
  }
}
