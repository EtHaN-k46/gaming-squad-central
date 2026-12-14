import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';
import LoadingScreen from '@/components/layout/LoadingScreen';
import { resolveRouteAccess, type RouteAccessLevel } from '@/lib/access';

export type RouteAccess = RouteAccessLevel;

interface ProtectedRouteProps {
  children: React.ReactNode;
  access?: RouteAccess;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, access = 'auth' }) => {
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const { isVetted, loading: vettingLoading } = useVettingStatus();

  const decision = resolveRouteAccess({
    user,
    isVetted,
    authLoading,
    vettingLoading,
    access,
  });

  switch (decision) {
    case 'loading':
      return <LoadingScreen />;
    case 'auth':
      return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
    case 'profile':
      return (
        <Navigate
          to="/profile"
          replace
          state={{ from: location.pathname, requiresVetting: true }}
        />
      );
    case 'ok':
      return <>{children}</>;
    default: {
      const _exhaustive: never = decision;
      return _exhaustive;
    }
  }
};

export default ProtectedRoute;
