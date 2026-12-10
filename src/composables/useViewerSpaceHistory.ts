import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter, type LocationQuery, type LocationQueryRaw } from 'vue-router';
import {
  hasActiveOverlayTrap,
  markRestoringCancelledPop,
  navigateReplacingOverlayTrap,
  popOverlayTrapWith,
  prepareTrapReplace,
} from '@/router/overlay-back';

const SPACE_FROM_VIEWER_KEY = 'ufcimSpaceFromViewer';

export interface UseViewerSpaceHistoryOptions {
  ready: MaybeRefOrGetter<boolean>;
  hasSpace: (modelId: string) => boolean;
  isPopupOpen: () => boolean;
  isPopupDirty: () => boolean;
  requestPopupClose: () => void;
  openByModelId: (modelId: string) => void;
  closePopupLocal: () => void;
}

export function omitSpaceQuery(query: LocationQuery): LocationQueryRaw {
  const next: LocationQueryRaw = {};
  for (const [key, value] of Object.entries(query)) {
    if (key !== 'space') next[key] = value;
  }
  return next;
}

function readSpaceParam(query: LocationQuery): string | null {
  return typeof query.space === 'string' && query.space.length > 0 ? query.space : null;
}

function readPushedFromViewerState(): boolean {
  if (typeof window === 'undefined' || !window.history) return false;
  const state = window.history.state as Record<string, unknown> | null;
  return state?.[SPACE_FROM_VIEWER_KEY] === true;
}

export function useViewerSpaceHistory(options: UseViewerSpaceHistoryOptions) {
  const route = useRoute();
  const router = useRouter();

  const spacePushedFromViewer = ref(readPushedFromViewerState());
  let handledQuerySpace: string | null = null;

  function maybeOpenQuerySpace() {
    if (!toValue(options.ready)) return;
    const modelId = readSpaceParam(route.query);
    if (!modelId || modelId === handledQuerySpace) return;
    if (!options.hasSpace(modelId)) return;
    handledQuerySpace = modelId;
    spacePushedFromViewer.value = readPushedFromViewerState();
    options.openByModelId(modelId);
  }

  function syncOpenSpace(modelId: string) {
    handledQuerySpace = modelId;
    if (readSpaceParam(route.query) === modelId) return;
    spacePushedFromViewer.value = true;
    void navigateReplacingOverlayTrap({
      query: { ...route.query, space: modelId },
      state: { [SPACE_FROM_VIEWER_KEY]: true },
    });
  }

  function syncCloseSpace() {
    handledQuerySpace = null;
    if (!readSpaceParam(route.query)) return;
    const pushedFromViewer = spacePushedFromViewer.value;
    spacePushedFromViewer.value = false;

    if (pushedFromViewer) {
      if (!popOverlayTrapWith(1)) router.back();
      return;
    }

    const cleanQuery = omitSpaceQuery(route.query);
    if (hasActiveOverlayTrap()) {
      const stop = router.afterEach(() => {
        stop();
        void router.replace({ query: cleanQuery });
      });
      popOverlayTrapWith(0);
      return;
    }
    void router.replace({ query: cleanQuery });
  }

  async function morphSpaceToTray() {
    handledQuerySpace = null;
    const hadSpace = Boolean(readSpaceParam(route.query));
    const pushedFromViewer = spacePushedFromViewer.value;
    spacePushedFromViewer.value = false;
    const cleanQuery = omitSpaceQuery(route.query);

    if (hadSpace && pushedFromViewer) {
      prepareTrapReplace(cleanQuery);
      return;
    }
    if (hadSpace) {
      await router.replace({ query: cleanQuery });
    }
  }

  onBeforeRouteUpdate((to, from) => {
    const fromSpace = readSpaceParam(from.query);
    const toSpace = readSpaceParam(to.query);
    if (!options.isPopupOpen() || !fromSpace || fromSpace === toSpace) return true;
    if (!options.isPopupDirty()) return true;

    options.requestPopupClose();
    markRestoringCancelledPop();
    return false;
  });

  watch(
    () => readSpaceParam(route.query),
    (space) => {
      if (!space) {
        handledQuerySpace = null;
        spacePushedFromViewer.value = false;
        if (options.isPopupOpen()) options.closePopupLocal();
        return;
      }
      maybeOpenQuerySpace();
    },
  );

  watch(() => Boolean(toValue(options.ready)), (isReady) => {
    if (isReady) maybeOpenQuerySpace();
  });

  return {
    maybeOpenQuerySpace,
    syncOpenSpace,
    syncCloseSpace,
    morphSpaceToTray,
  };
}
