import { createContext, useContext, useEffect, useState } from 'react';
import authService from '../services/authService';
import React from 'react';
const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const currentUser = authService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
    }
    setLoading(false);
  }, []);

  const signUp = async (fullName, email, password) => {
    try {
      const data = await authService.register(fullName, email, password);
      setUser(data.user);
      return { error: null };
    } catch (error) {
      return {
        error: error.response?.data?.error || 'Failed to sign up',
      };
    }
  };

  const signIn = async (email, password) => {
    try {
      const data = await authService.login(email, password);
      setUser(data.user);
      return { error: null };
    } catch (error) {
      return {
        error: error.response?.data?.error || 'Failed to sign in',
      };
    }
  };

  const signOut = async () => {
    authService.logout();
    setUser(null);
  };

  const updateUser = (userData) => {
    setUser(userData);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signUp,
        signIn,
        signOut,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};