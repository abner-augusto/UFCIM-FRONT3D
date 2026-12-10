import { computed, ref, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { useBackOverlay } from '@/composables/useBackOverlay';

export interface UseDiscardGuardOptions {
  isDirty: MaybeRefOrGetter<boolean>;
  isLocked?: MaybeRefOrGetter<boolean>;
  canClose?: MaybeRefOrGetter<boolean>;
  open?: MaybeRefOrGetter<boolean>;
  isDesktop?: MaybeRefOrGetter<boolean>;
  historyBack?: boolean;
  onStepBack?: () => boolean;
  onDiscard: () => void;
}

export function useDiscardGuard(options: UseDiscardGuardOptions) {
  const discardDialogOpen = ref(false);
  const dismissed = ref(false);

  const locked = () => Boolean(toValue(options.isLocked));
  const closable = () => (options.canClose === undefined ? true : Boolean(toValue(options.canClose)));
  const dirty = () => Boolean(toValue(options.isDirty));

  if (options.open !== undefined) {
    watch(
      () => Boolean(toValue(options.open)),
      (isOpen) => {
        if (isOpen) dismissed.value = false;
        else discardDialogOpen.value = false;
      },
    );
  }

  const drawerDismissible = computed(() => !locked() && closable() && !dirty());
  const drawerBind = computed(() =>
    toValue(options.isDesktop) ? {} : { dismissible: drawerDismissible.value },
  );

  function finishDiscard() {
    if (options.open === undefined) dismissed.value = true;
    options.onDiscard();
  }

  function requestClose() {
    if (locked() || !closable()) return;
    if (dirty()) {
      discardDialogOpen.value = true;
      return;
    }
    finishDiscard();
  }

  function handleOpenChange(nextOpen: boolean) {
    if (!nextOpen) requestClose();
  }

  function handleOutsideDismiss(event: Event) {
    if (locked() || !closable()) {
      event.preventDefault();
      return;
    }
    if (dirty()) {
      event.preventDefault();
      discardDialogOpen.value = true;
    }
  }

  function confirmDiscard() {
    discardDialogOpen.value = false;
    finishDiscard();
  }

  function keepEditing() {
    discardDialogOpen.value = false;
  }

  function handleHistoryBack() {
    if (locked() || !closable()) return;
    if (options.onStepBack?.()) return;
    requestClose();
  }

  const isOverlayOpen = () => (options.open === undefined ? !dismissed.value : Boolean(toValue(options.open)));
  const shouldWatchClose = () => isOverlayOpen() && !discardDialogOpen.value && closable();

  useBackOverlay({
    open: isOverlayOpen,
    onBack: handleHistoryBack,
    closeWatcherOpen: shouldWatchClose,
    onCloseWatcher: requestClose,
    history: options.historyBack ?? true,
  });

  return {
    discardDialogOpen,
    drawerDismissible,
    drawerBind,
    requestClose,
    handleOpenChange,
    handleOutsideDismiss,
    confirmDiscard,
    keepEditing,
  };
}
