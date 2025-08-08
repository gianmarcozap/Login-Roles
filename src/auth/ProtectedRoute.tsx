import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import type { Role } from './types';

type Props = React.PropsWithChildren<{ roles?: Role[] }>;

const ProtectedRoute: React.FC<Props> = ({ roles, children }) => {
  const { session } = useAuth();
  if (!session) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(session.role)) {
    return <Navigate to="/unauthorized" replace />;
  }
  return <>{children}</>;
};

export default ProtectedRoute;
