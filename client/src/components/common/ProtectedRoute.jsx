import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';
import { dashboardFor } from '../../services/roles';

// Blocks pages for logged-out users, and (when `role` is given) for users
// with a different role. A student who opens /faculty/... is sent to their
// own dashboard. The server enforces the same rule on every API request.
export default function ProtectedRoute({ children, role }) {
  const { isAuthenticated, role: userRole } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (role && userRole !== role) {
    return <Navigate to={dashboardFor(userRole)} replace />;
  }

  return children;
}
