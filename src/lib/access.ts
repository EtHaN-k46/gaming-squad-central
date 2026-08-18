export type RouteAccessLevel = 'auth' | 'vetted';

export type RouteAccessDecision = 'loading' | 'auth' | 'profile' | 'ok';

export const canShowOpsNav = (user: unknown, isVetted: boolean): boolean =>
  Boolean(user) && isVetted;

export const canShowRoster = (user: unknown, isVetted: boolean): boolean =>
  Boolean(user) && isVetted;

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
