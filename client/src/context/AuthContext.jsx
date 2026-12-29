import React, { createContext, useContext, useState, useEffect } from 'react';
import { loginAdmin, checkAdminAuth } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [adminUser, setAdminUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('mrw_admin_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      const savedToken = localStorage.getItem('mrw_admin_token');
      if (savedToken) {
        try {
          const res = await checkAdminAuth();
          if (res.success && res.user) {
            setAdminUser(res.user);
          } else {
            logout();
          }
        } catch (error) {
          logout();
        }
      }
      setLoading(false);
    };

    verifyAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await loginAdmin({ email, password });
      if (res.success && res.token) {
        localStorage.setItem('mrw_admin_token', res.token);
        setToken(res.token);
        setAdminUser(res.user);
        return { success: true };
      }
      return { success: false, message: res.message || 'Login failed' };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || error.message || 'Login failed',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('mrw_admin_token');
    setToken(null);
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, token, isAuthenticated: !!adminUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
