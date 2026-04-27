import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { authApi } from '../api/auth';

const AuthContext = createContext(null);

const TOKEN_KEY = 'tireshop_token';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while checking stored token

  // Attach token to every axios request when it exists
  const setAxiosToken = (token) => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete api.defaults.headers.common['Authorization'];
    }
  };

  // On mount: restore session from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(TOKEN_KEY);
    if (!stored) {
      setLoading(false);
      return;
    }

    setAxiosToken(stored);

    authApi.getMe()
      .then((res) => setUser(res.data.data))
      .catch(() => {
        // Token invalid or expired — clear it
        localStorage.removeItem(TOKEN_KEY);
        setAxiosToken(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login(email, password);
    const { token, user: userData } = res.data.data;

    localStorage.setItem(TOKEN_KEY, token);
    setAxiosToken(token);
    setUser(userData);

    return userData;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setAxiosToken(null);
    setUser(null);
  }, []);

  const isAdmin = user?.role === 'admin';
  const isLoggedIn = Boolean(user);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAdmin, isLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
