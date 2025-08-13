import React, { createContext, useState, useEffect } from 'react';
import { authService } from '../services/AuthService';
import { AuthManager } from '../helpers/AuthManager';

// Create context in a separate const to avoid Fast Refresh issues
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [authManager] = useState(() => new AuthManager());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authManager.getToken();
        const savedUser = authManager.getUser();

        if (token && savedUser) {
          try {
            const isValid = await authService.validateToken();
            if (isValid) {
              setUser(savedUser);
              setIsAuthenticated(true);
              authManager.setAuth(token, savedUser);
            } else {
              authManager.clearAuth();
              setUser(null);
              setIsAuthenticated(false);
            }
          } catch (validationError) {
            console.log('Token validation failed, clearing auth:', validationError);
            authManager.clearAuth();
            setUser(null);
            setIsAuthenticated(false);
          }
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Auth initialization error:', error);
        authManager.clearAuth();
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, [authManager]);

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);
      
      const { accessToken, user: userData } = response.data;

      if (accessToken && userData) {
        authManager.setAuth(accessToken, userData);
        setUser(userData);
        setIsAuthenticated(true);
        return { success: true };
      } else {
        setIsAuthenticated(false);
        return {
          success: false,
          error: 'Invalid response from server'
        };
      }
    } catch (error) {
      console.error('Login error in context:', error);
      console.error('Error details:', {
        message: error.message,
        response: error.response,
        status: error.response?.status,
        data: error.response?.data
      });
      
      setUser(null);
      setIsAuthenticated(false);
      
      // Add a small delay to ensure error message can be displayed
      await new Promise(resolve => setTimeout(resolve, 100));
      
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
      setIsAuthenticated(true);

      return { success: true };
    } catch (error) {
      setIsAuthenticated(false);
      return {
        success: false,
        error: error.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    authManager.clearAuth();
    setUser(null);
    setIsAuthenticated(false);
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
    isAuthenticated,
    loading,
    authManager
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Export at the bottom to avoid Fast Refresh issues
export { AuthContext, AuthProvider };