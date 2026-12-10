import { toValue, type MaybeRefOrGetter } from 'vue';
import { useRouter, type RouteLocationRaw } from 'vue-router';
import { hasInAppBackEntry } from '@/router/history-state';
import { useCampusStore } from '@/stores/campus';

export const hasAppBackHistory = hasInAppBackEntry;

export function useSafeBack(fallback?: MaybeRefOrGetter<RouteLocationRaw | null | undefined>) {
  const router = useRouter();
  const campus = useCampusStore();

  return function goBack() {
    if (hasInAppBackEntry()) {
      router.back();
      return;
    }

    const explicit = fallback !== undefined ? toValue(fallback) : null;
    if (explicit) {
      void router.replace(explicit);
      return;
    }

    if (campus.selectedCampusId) {
      void router.replace({ name: 'viewer', params: { campusId: campus.selectedCampusId } });
      return;
    }

    void router.replace({ name: 'campus-select' });
  };
}
