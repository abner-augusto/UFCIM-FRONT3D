import { ref, toValue, watch, type MaybeRefOrGetter } from 'vue';
import { onBeforeRouteUpdate, useRoute, useRouter, type LocationQuery, type LocationQueryRaw } from 'vue-router';
import { readHistoryState } from '@/router/history-state';
import {
  hasOpenOverlays,
  isPopstateNavigation,
  markRestoringCancelledPop,
  navigateReplacingOverlayTrap,
  popOverlayTrapWith,
  prepareTrapReplace,
  unwindHistorySteps,
} from '@/router/overlay-back';

const SPACE_DEPTH_KEY = 'ufcimSpaceDepth';
const DEEPLINK_DEPTH_KEY = 'ufcimDeepLinkDepth';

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

function readDepthField(key: string): number {
  const value = readHistoryState()?.[key];
  return typeof value === 'number' && value > 0 ? value : 0;
}

export function useViewerSpaceHistory(options: UseViewerSpaceHistoryOptions) {
  const route = useRoute();
  const router = useRouter();

  const viewerSpaceDepth = ref(readDepthField(SPACE_DEPTH_KEY));
  const deepLinkSpaceDepth = ref(readDepthField(DEEPLINK_DEPTH_KEY));
  let handledQuerySpace: string | null = null;
  let pendingOpenModelId: string | null = null;
  let suppressQueryOpen = false;

  function maybeOpenQuerySpace() {
    if (suppressQueryOpen || !toValue(options.ready)) return;
    const modelId = readSpaceParam(route.query);
    if (!modelId || modelId === handledQuerySpace) return;
    if (!options.hasSpace(modelId)) return;
    handledQuerySpace = modelId;
    viewerSpaceDepth.value = readDepthField(SPACE_DEPTH_KEY);
    deepLinkSpaceDepth.value = readDepthField(DEEPLINK_DEPTH_KEY);
    options.openByModelId(modelId);
  }

  async function syncOpenSpace(modelId: string) {
    handledQuerySpace = modelId;
    if (readSpaceParam(route.query) === modelId || pendingOpenModelId === modelId) return;

    const hadSpace = Boolean(readSpaceParam(route.query));
    const nextViewerDepth = !hadSpace ? 1 : viewerSpaceDepth.value > 0 ? viewerSpaceDepth.value + 1 : 0;
    const nextDeepDepth = hadSpace && viewerSpaceDepth.value === 0 ? deepLinkSpaceDepth.value + 1 : 0;

    pendingOpenModelId = modelId;
    try {
      const ok = await navigateReplacingOverlayTrap({
        query: { ...route.query, space: modelId },
        state: {
          [SPACE_DEPTH_KEY]: nextViewerDepth,
          [DEEPLINK_DEPTH_KEY]: nextDeepDepth,
        },
      });
      if (ok) {
        viewerSpaceDepth.value = nextViewerDepth;
        deepLinkSpaceDepth.value = nextDeepDepth;
      } else {
        handledQuerySpace = readSpaceParam(route.query);
      }
    } finally {
      if (pendingOpenModelId === modelId) pendingOpenModelId = null;
    }
  }

  function replaceAfterPop(cleanQuery: LocationQueryRaw) {
    const stop = router.afterEach(() => {
      stop();
      suppressQueryOpen = false;
      void router.replace({ query: cleanQuery });
    });
  }

  function syncCloseSpace() {
    handledQuerySpace = null;
    if (!readSpaceParam(route.query)) return;
    const depth = viewerSpaceDepth.value;
    const dlDepth = deepLinkSpaceDepth.value;
    viewerSpaceDepth.value = 0;
    deepLinkSpaceDepth.value = 0;

    if (depth > 0) {
      if (!popOverlayTrapWith(depth)) router.go(-depth);
      return;
    }

    const cleanQuery = omitSpaceQuery(route.query);
    if (dlDepth > 0) {
      suppressQueryOpen = true;
      replaceAfterPop(cleanQuery);
      if (!popOverlayTrapWith(dlDepth)) router.go(-dlDepth);
      return;
    }

    if (popOverlayTrapWith(0)) {
      replaceAfterPop(cleanQuery);
      return;
    }
    void router.replace({ query: cleanQuery });
  }

  async function morphSpaceToTray() {
    handledQuerySpace = null;
    const hadSpace = Boolean(readSpaceParam(route.query));
    const depth = viewerSpaceDepth.value;
    const dlDepth = deepLinkSpaceDepth.value;
    viewerSpaceDepth.value = 0;
    deepLinkSpaceDepth.value = 0;
    if (!hadSpace) return;

    const cleanQuery = omitSpaceQuery(route.query);
    if (depth === 1 && !hasOpenOverlays()) {
      prepareTrapReplace(cleanQuery);
      return;
    }

    if (depth > 0) {
      suppressQueryOpen = true;
      try {
        await unwindHistorySteps(depth);
      } finally {
        suppressQueryOpen = false;
      }
      return;
    }

    if (dlDepth > 0) {
      suppressQueryOpen = true;
      try {
        await unwindHistorySteps(dlDepth);
      } finally {
        suppressQueryOpen = false;
      }
    }
    await router.replace({ query: cleanQuery });
  }

  onBeforeRouteUpdate((to, from) => {
    const fromSpace = readSpaceParam(from.query);
    const toSpace = readSpaceParam(to.query);
    if (!options.isPopupOpen() || !fromSpace || fromSpace === toSpace) return true;
    if (!options.isPopupDirty()) return true;

    options.requestPopupClose();
    if (isPopstateNavigation()) markRestoringCancelledPop();
    return false;
  });

  watch(
    () => readSpaceParam(route.query),
    (space) => {
      if (suppressQueryOpen) return;
      if (!space) {
        handledQuerySpace = null;
        viewerSpaceDepth.value = 0;
        deepLinkSpaceDepth.value = 0;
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
