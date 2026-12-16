import React, { createContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Read the payload ({ userId, role, exp }) from a JWT without verifying it.
// This is only used to decide which pages to show. The real security check
// happens on the server, which verifies the token on every request.
function readTokenPayload(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

// Treat missing, unreadable or expired tokens as "not logged in".
function getValidToken(token) {
  const payload = token ? readTokenPayload(token) : null;

  if (!payload || (payload.exp && payload.exp * 1000 < Date.now())) {
    return null;
  }

  return token;
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() =>
    typeof window !== 'undefined'
      ? getValidToken(localStorage.getItem('token'))
      : null
  );

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  const login = (newToken) => {
    setToken(newToken);
  };

  // Clear the stored JWT and update auth state.
  // This ensures the token is removed from localStorage and
  // the app no longer considers the user authenticated.
  const logout = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
    }
    setToken(null);
  };

  const value = {
    token,
    isAuthenticated: !!token,
    role: token ? readTokenPayload(token)?.role : null,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
