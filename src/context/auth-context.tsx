"use client";

import type { User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

interface AuthContextType {
  user: User | null;
  signIn: () => void;
  signOut: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  image: 'https://picsum.photos/seed/user/100/100',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('eduplanner-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('eduplanner-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = () => {
    setLoading(true);
    setUser(MOCK_USER);
    localStorage.setItem('eduplanner-user', JSON.stringify(MOCK_USER));
    router.push('/dashboard');
    setLoading(false);
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('eduplanner-user');
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
