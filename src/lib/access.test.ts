import { describe, it, expect } from 'vitest';
import { canShowOpsNav, canShowRoster, resolveRouteAccess, rosterGateState } from '@/lib/access';

const user = { id: 'user-1' };

describe('canShowOpsNav', () => {
  it('hides ops nav when there is no user', () => {
    expect(canShowOpsNav(null, false)).toBe(false);
    expect(canShowOpsNav(null, true)).toBe(false);
    expect(canShowOpsNav(undefined, true)).toBe(false);
  });

  it('hides ops nav when the user is not vetted', () => {
    expect(canShowOpsNav(user, false)).toBe(false);
  });

  it('shows ops nav when the user is vetted', () => {
    expect(canShowOpsNav(user, true)).toBe(true);
  });
});

describe('canShowRoster', () => {
  it('hides roster when there is no user', () => {
    expect(canShowRoster(null, true)).toBe(false);
  });

  it('hides roster when the user is not vetted', () => {
    expect(canShowRoster(user, false)).toBe(false);
  });

  it('shows roster when the user is vetted', () => {
    expect(canShowRoster(user, true)).toBe(true);
  });

  it('hides roster while vetting is still loading', () => {
    expect(canShowRoster(user, true, true)).toBe(false);
    expect(canShowRoster(user, false, true)).toBe(false);
  });
});

describe('rosterGateState', () => {
  it('returns signed-out when there is no user', () => {
    expect(rosterGateState(null, false, false)).toBe('signed-out');
    expect(rosterGateState(null, true, true)).toBe('signed-out');
  });

  it('returns loading before treating a signed-in user as unvetted', () => {
    expect(rosterGateState(user, false, true)).toBe('loading');
  });

  it('returns unvetted after a pending fetch', () => {
    expect(rosterGateState(user, false, false)).toBe('unvetted');
  });

  it('returns ready for a vetted user', () => {
    expect(rosterGateState(user, true, false)).toBe('ready');
  });
});

describe('resolveRouteAccess', () => {
  it('returns loading while auth is loading', () => {
    expect(
      resolveRouteAccess({
        user: null,
        isVetted: false,
        authLoading: true,
        vettingLoading: false,
        access: 'auth',
      })
    ).toBe('loading');
  });

  it('returns loading while vetted access waits on vetting', () => {
    expect(
      resolveRouteAccess({
        user,
        isVetted: false,
        authLoading: false,
        vettingLoading: true,
        access: 'vetted',
      })
    ).toBe('loading');
  });

  it('does not wait on vetting for auth-only routes', () => {
    expect(
      resolveRouteAccess({
        user,
        isVetted: false,
        authLoading: false,
        vettingLoading: true,
        access: 'auth',
      })
    ).toBe('ok');
  });

  it('redirects unsigned visitors to auth', () => {
    expect(
      resolveRouteAccess({
        user: null,
        isVetted: false,
        authLoading: false,
        vettingLoading: false,
        access: 'auth',
      })
    ).toBe('auth');
  });

  it('redirects unvetted users to profile on vetted routes', () => {
    expect(
      resolveRouteAccess({
        user,
        isVetted: false,
        authLoading: false,
        vettingLoading: false,
        access: 'vetted',
      })
    ).toBe('profile');
  });

  it('allows vetted users onto vetted routes', () => {
    expect(
      resolveRouteAccess({
        user,
        isVetted: true,
        authLoading: false,
        vettingLoading: false,
        access: 'vetted',
      })
    ).toBe('ok');
  });
});
