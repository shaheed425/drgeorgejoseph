import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('stride_admin_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      const res = await api.get('/admin/auth/me');
      if (res.data && res.data.success) {
        setUser(res.data.user);
        localStorage.setItem('stride_admin_user', JSON.stringify(res.data.user));
      } else {
        setUser(null);
        localStorage.removeItem('stride_admin_user');
        localStorage.removeItem('stride_admin_token');
      }
    } catch {
      setUser(null);
      localStorage.removeItem('stride_admin_user');
      localStorage.removeItem('stride_admin_token');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/admin/auth/login', { email, password });
    if (res.data.success) {
      setUser(res.data.user);
      localStorage.setItem('stride_admin_user', JSON.stringify(res.data.user));
      if (res.data.token) {
        localStorage.setItem('stride_admin_token', res.data.token);
      }
      return res.data;
    }
    throw new Error(res.data.message || 'Login failed');
  };

  const logout = async () => {
    try {
      await api.post('/admin/auth/logout');
    } catch (err) {
      console.warn('Logout request warning:', err);
    } finally {
      setUser(null);
      localStorage.removeItem('stride_admin_user');
      localStorage.removeItem('stride_admin_token');
      window.location.href = '/dr-portal/login';
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

