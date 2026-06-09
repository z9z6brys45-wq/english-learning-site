import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { signUp as apiSignUp, signIn as apiSignIn, signOut as apiSignOut, getCurrentUser, onAuthChange, type AuthUser } from '../lib/supabase';

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getCurrentUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    return onAuthChange((next) => setUser(next));
  }, []);

  const signUp = useCallback(async (email: string, password: string) => {
    setLoading(true);
    const result = await apiSignUp(email, password);
    setLoading(false);
    if (!result.error) setUser(null); // Wait for email confirmation
    return result;
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    setLoading(true);
    const result = await apiSignIn(email, password);
    setLoading(false);
    if (!result.error) setUser(getCurrentUser());
    return result;
  }, []);

  const signOut = useCallback(async () => {
    await apiSignOut();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, signUp, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
