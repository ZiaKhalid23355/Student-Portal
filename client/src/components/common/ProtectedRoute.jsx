import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useContext(AuthContext);

  //temperorily added console log to check if the user is authenticated
// console.log(
//   "Protected Route:",
//   isAuthenticated

// );
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
