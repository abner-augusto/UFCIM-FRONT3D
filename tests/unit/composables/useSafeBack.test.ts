import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createPinia, setActivePinia } from 'pinia';
import { useCampusStore } from '@/stores/campus';

const backMock = vi.fn();
const replaceMock = vi.fn();

vi.mock('vue-router', () => ({
  useRouter: () => ({ back: backMock, replace: replaceMock }),
}));

import { hasAppBackHistory, useSafeBack } from '@/composables/useSafeBack';

beforeEach(() => {
  setActivePinia(createPinia());
  backMock.mockReset();
  replaceMock.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useSafeBack', () => {
  it('calls router.back() when in-app back history exists', () => {
    vi.stubGlobal('window', { history: { state: { back: '/campus/benfica/viewer?space=B1-01' } } });
    expect(hasAppBackHistory()).toBe(true);

    const goBack = useSafeBack({ name: 'campus-select' });
    goBack();

    expect(backMock).toHaveBeenCalledTimes(1);
    expect(replaceMock).not.toHaveBeenCalled();
  });

  it('falls back to explicit target on cold deep-link without back history', () => {
    vi.stubGlobal('window', { history: { state: { back: null } } });
    expect(hasAppBackHistory()).toBe(false);

    const goBack = useSafeBack(() => ({
      name: 'viewer',
      params: { campusId: 'benfica' },
      query: { space: 'B1-01' },
    }));
    goBack();

    expect(backMock).not.toHaveBeenCalled();
    expect(replaceMock).toHaveBeenCalledWith({
      name: 'viewer',
      params: { campusId: 'benfica' },
      query: { space: 'B1-01' },
    });
  });

  it('falls back to selected campus viewer or campus-select when no explicit fallback is given', () => {
    vi.stubGlobal('window', { history: { state: {} } });

    const campus = useCampusStore();
    campus.selectCampus('benfica');
    useSafeBack()();
    expect(replaceMock).toHaveBeenLastCalledWith({ name: 'viewer', params: { campusId: 'benfica' } });

    campus.selectCampus('');
    useSafeBack()();
    expect(replaceMock).toHaveBeenLastCalledWith({ name: 'campus-select' });
  });
});
