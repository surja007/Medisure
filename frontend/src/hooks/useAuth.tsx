import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { authAPI, User } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, name: string, role: 'donor' | 'ngo') => Promise<{ error: any }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing token and validate it
    const checkAuth = async () => {
      const token = localStorage.getItem('auth-token');
      if (token) {
        try {
          const userData = await authAPI.getProfile();
          setUser(userData);
        } catch (error) {
          localStorage.removeItem('auth-token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const { user: userData, token } = await authAPI.signIn(email, password);
      localStorage.setItem('auth-token', token);
      setUser(userData);
      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.message || 'Sign in failed' };
    }
  };

  const signUp = async (email: string, password: string, name: string, role: 'donor' | 'ngo') => {
    try {
      const { user: userData, token } = await authAPI.signUp(email, password, name, role);
      localStorage.setItem('auth-token', token);
      setUser(userData);
      return { error: null };
    } catch (error: any) {
      return { error: error.response?.data?.message || 'Sign up failed' };
    }
  };

  const signOut = async () => {
    try {
      await authAPI.signOut();
    } catch (error) {
      // Continue with logout even if API call fails
    }
    localStorage.removeItem('auth-token');
    setUser(null);
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}