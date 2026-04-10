import React, { useState, useEffect, createContext, useContext } from 'react';
import api from '../api/axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('fintrack_user');
    const storedToken = localStorage.getItem('fintrack_token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    const { token, access_token, user: userData } = response.data;
    const jwt = token || access_token;
    const firstName =
      userData?.full_name?.split(' ')[0] ||   
      userData?.first_name ||
      userData?.firstName ||
      userData?.name?.split(' ')[0] || '';
    const normalizedUser = { ...userData, firstName };
    localStorage.setItem('fintrack_token', jwt);
    localStorage.setItem('fintrack_user', JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    setIsAuthenticated(true);
    return normalizedUser;
  };

  const register = async (data) => {
    const response = await api.post('/api/auth/register', data);
    const { token, access_token, user: userData } = response.data;
    const jwt = token || access_token;
    if (jwt) {
      const firstName =
        userData?.first_name || userData?.firstName || userData?.name?.split(' ')[0] || '';
      const normalizedUser = { ...userData, firstName };
      localStorage.setItem('fintrack_token', jwt);
      localStorage.setItem('fintrack_user', JSON.stringify(normalizedUser));
      setUser(normalizedUser);
      setIsAuthenticated(true);
      return normalizedUser;
    }
    return response.data;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('fintrack_token');
    localStorage.removeItem('fintrack_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}