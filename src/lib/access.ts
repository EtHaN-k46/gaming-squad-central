export type RouteAccessLevel = 'auth' | 'vetted';

export type RouteAccessDecision = 'loading' | 'auth' | 'profile' | 'ok';

export type RosterGateState = 'loading' | 'signed-out' | 'unvetted' | 'ready';

export const canShowOpsNav = (user: unknown, isVetted: boolean): boolean =>
  Boolean(user) && isVetted;

export const rosterGateState = (
  user: unknown,
  isVetted: boolean,
  vettingLoading: boolean
): RosterGateState => {
  if (!user) {
    return 'signed-out';
  }

  if (vettingLoading) {
    return 'loading';
  }

  if (!isVetted) {
    return 'unvetted';
  }

  return 'ready';
};

export const canShowRoster = (
  user: unknown,
  isVetted: boolean,
  vettingLoading = false
): boolean => rosterGateState(user, isVetted, vettingLoading) === 'ready';

export const resolveRouteAccess = ({
  user,
  isVetted,
  authLoading,
  vettingLoading,
  access,
}: {
  user: unknown;
  isVetted: boolean;
  authLoading: boolean;
  vettingLoading: boolean;
  access: RouteAccessLevel;
}): RouteAccessDecision => {
  if (authLoading || (access === 'vetted' && vettingLoading)) {
    return 'loading';
  }

  if (!user) {
    return 'auth';
  }

  if (access === 'vetted' && !isVetted) {
    return 'profile';
  }

  return 'ok';
};
