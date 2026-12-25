'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiFetch } from './api';

interface UserInfo {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
}

interface AuthContextType {
  user: UserInfo | null;
  loading: boolean;
  setSession: (token: string, user: UserInfo) => void;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshUser = async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('unibank_token') : null;
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const me = await apiFetch<UserInfo>('/auth/me', { token });
      setUser(me);
    } catch {
      localStorage.removeItem('unibank_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const setSession = (token: string, u: UserInfo) => {
    localStorage.setItem('unibank_token', token);
    setUser(u);
  };

  const logout = async () => {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    }
    localStorage.removeItem('unibank_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, setSession, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
