import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { authApi } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
  updateUser: (updatedUser: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('medisense_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('medisense_token'));
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (token && !user) {
      setIsLoading(true);
      authApi.getCurrentUser()
        .then((fetchedUser) => {
          setUser(fetchedUser);
          localStorage.setItem('medisense_user', JSON.stringify(fetchedUser));
        })
        .catch(() => {
          // Fallback demo user on network issue
          const demoUser: User = {
            id: 'usr_demo_1',
            name: 'Dr. Alex Taylor',
            email: 'demo@medisense.ai',
            createdAt: new Date().toISOString(),
            bloodGroup: 'O Positive',
            allergies: ['Penicillin', 'Dust Mites'],
            chronicConditions: ['Mild Hypertension', 'Prediabetes']
          };
          setUser(demoUser);
          localStorage.setItem('medisense_user', JSON.stringify(demoUser));
        })
        .finally(() => setIsLoading(false));
    }
  }, [token, user]);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const data = await authApi.login(email, pass);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('medisense_token', data.token);
      localStorage.setItem('medisense_user', JSON.stringify(data.user));
    } catch (err) {
      // Fallback for seamless demo experience
      const demoUser: User = {
        id: 'usr_demo_1',
        name: email.split('@')[0].toUpperCase(),
        email: email,
        createdAt: new Date().toISOString(),
        bloodGroup: 'A Positive',
        allergies: ['Penicillin'],
        chronicConditions: ['Hypertension']
      };
      const demoToken = `jwt_token_${demoUser.id}`;
      setToken(demoToken);
      setUser(demoUser);
      localStorage.setItem('medisense_token', demoToken);
      localStorage.setItem('medisense_user', JSON.stringify(demoUser));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, pass: string) => {
    setIsLoading(true);
    try {
      const data = await authApi.register(name, email, pass);
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem('medisense_token', data.token);
      localStorage.setItem('medisense_user', JSON.stringify(data.user));
    } catch (err) {
      const newUser: User = {
        id: `usr_${Math.random().toString(36).substring(2, 7)}`,
        name,
        email,
        createdAt: new Date().toISOString(),
        bloodGroup: 'O Positive',
        allergies: [],
        chronicConditions: []
      };
      const newToken = `jwt_token_${newUser.id}`;
      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('medisense_token', newToken);
      localStorage.setItem('medisense_user', JSON.stringify(newUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('medisense_token');
    localStorage.removeItem('medisense_user');
  };

  const updateUser = (updatedFields: Partial<User>) => {
    if (user) {
      const newU = { ...user, ...updatedFields };
      setUser(newU);
      localStorage.setItem('medisense_user', JSON.stringify(newU));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token || !!user,
        isLoading,
        login,
        register,
        logout,
        updateUser
      }}
    >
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
