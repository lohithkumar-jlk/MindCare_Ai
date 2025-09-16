import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('mindcare_token');
    const userData = localStorage.getItem('mindcare_user');
    
    if (token && userData) {
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock login - in production, this would call your API
      const mockUser: User = {
        id: '1',
        email,
        name: email.split('@')[0],
        preferences: {
          theme: 'light',
          language: 'en',
          notifications: true,
          chatStyle: 'casual',
          voiceEnabled: false,
        },
        stats: {
          sessionsCompleted: 12,
          currentStreak: 5,
          longestStreak: 15,
          totalMinutes: 180,
          achievements: [],
        },
      };

      localStorage.setItem('mindcare_token', 'mock-jwt-token');
      localStorage.setItem('mindcare_user', JSON.stringify(mockUser));
      setUser(mockUser);
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setLoading(true);
    try {
      // Mock registration
      const newUser: User = {
        id: Date.now().toString(),
        email,
        name,
        preferences: {
          theme: 'light',
          language: 'en',
          notifications: true,
          chatStyle: 'casual',
          voiceEnabled: false,
        },
        stats: {
          sessionsCompleted: 0,
          currentStreak: 0,
          longestStreak: 0,
          totalMinutes: 0,
          achievements: [],
        },
      };

      localStorage.setItem('mindcare_token', 'mock-jwt-token');
      localStorage.setItem('mindcare_user', JSON.stringify(newUser));
      setUser(newUser);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('mindcare_token');
    localStorage.removeItem('mindcare_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};