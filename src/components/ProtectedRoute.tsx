import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useVettingStatus } from '@/hooks/useVettingStatus';

export type RouteAccess = 'auth' | 'vetted';

import LoadingScreen from '@/components/layout/LoadingScreen';

interface ProtectedRouteProps {
  children: React.ReactNode;
  access?: RouteAccess;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, access = 'auth' }) => {
  const location = useLocation();
  const { user, loading: authLoading } = useAuth();
  const { isVetted, loading: vettingLoading } = useVettingStatus();

  if (authLoading || (access === 'vetted' && vettingLoading)) {
    return <LoadingScreen />;
  }

  if (!user) {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  }

  if (access === 'vetted' && !isVetted) {
    return (
      <Navigate
        to="/profile"
        replace
        state={{ from: location.pathname, requiresVetting: true }}
      />
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;
