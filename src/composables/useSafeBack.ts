import { toValue, type MaybeRefOrGetter } from 'vue';
import { useRouter, type RouteLocationRaw } from 'vue-router';
import { useCampusStore } from '@/stores/campus';

export function hasAppBackHistory(): boolean {
  if (typeof window === 'undefined' || !window.history) return false;
  const back = (window.history.state as { back?: unknown } | null)?.back;
  return typeof back === 'string' && back.length > 0;
}

export function useSafeBack(fallback?: MaybeRefOrGetter<RouteLocationRaw | null | undefined>) {
  const router = useRouter();
  const campus = useCampusStore();

  return function goBack() {
    if (hasAppBackHistory()) {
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
