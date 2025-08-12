import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { authService } from '../services/AuthService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export class AuthManager {
  constructor() {
    this.token = null;
    this.user = null;
  }

  setAuth(token, user) {
    this.token = token;
    this.user = user;
    Cookies.set('token', token, { expires: 7, secure: true, sameSite: 'strict' });
    localStorage.setItem('user', JSON.stringify(user));
  }

  clearAuth() {
    this.token = null;
    this.user = null;
    Cookies.remove('token');
    localStorage.removeItem('user');
  }

  getToken() {
    return this.token || Cookies.get('token');
  }

  getUser() {
    if (this.user) return this.user;
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  }

  isAuthenticated() {
    return !!this.getToken();
  }
}

export const AuthProvider = ({ children }) => {
  const [authManager] = useState(() => new AuthManager());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authManager.getToken();
        const savedUser = authManager.getUser();

        if (token && savedUser) {
          const isValid = await authService.validateToken();
          if (isValid) {
            setUser(savedUser);
            authManager.setAuth(token, savedUser);
          } else {
            authManager.clearAuth();
          }
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authManager.clearAuth();
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [authManager]);

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      const { accessToken: accessToken, user: userData } = response.data;

      authManager.setAuth(accessToken, userData);
      setUser(userData);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Login failed'
      };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      const { accessToken: accessToken, user: newUser } = response.data;

      authManager.setAuth(accessToken, newUser);
      setUser(newUser);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    authManager.clearAuth();
    setUser(null);
  };

  const updateUser = (updatedUser) => {
    const newUserData = { ...user, ...updatedUser };
    authManager.setAuth(authManager.getToken(), newUserData);
    setUser(newUserData);
  };

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    isAuthenticated: authManager.isAuthenticated(),
    loading,
    authManager
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};