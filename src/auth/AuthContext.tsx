import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Session, Role } from './types';

type AuthContextType = {
  session: Session | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: Record<string, { password: string; role: Role }> = {
  'admin@example.com': { password: 'Admin123!', role: 'admin' },
  'user@example.com':  { password: 'User123!',  role: 'user'  },
};

export const AuthProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem('session');
    if (raw) setSession(JSON.parse(raw));
  }, []);

  const login = async (email: string, password: string) => {
    // mock delay
    await new Promise(res => setTimeout(res, 400));
    const found = DEMO_USERS[email];
    if (!found || found.password !== password) return false;
    const sess: Session = { email, role: found.role, token: crypto.randomUUID() };
    setSession(sess);
    localStorage.setItem('session', JSON.stringify(sess));
    return true;
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem('session');
  };

  return (
    <AuthContext.Provider value={{ session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
