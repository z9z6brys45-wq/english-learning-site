/**
 * Lightweight Supabase client using direct REST + GoTrue API calls.
 * Avoids the @supabase/supabase-js bundling issue with Vite 8 / Rolldown.
 */

const SUPABASE_URL = 'https://otxkkvvjleaphxbyqrzg.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im90eGtrdnZqbGVhcGh4YnlxcnpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5ODcwNzksImV4cCI6MjA5NjU2MzA3OX0.vfbhzDT_LDxk8gw9noL-lxtc-6b6zaSctbr9-FbrhSY';

// ── Auth (GoTrue) ────────────────────────────────────────

export interface AuthUser {
  id: string;
  email: string;
}

let currentSession: { access_token: string; user: AuthUser } | null = null;

function loadSession() {
  try {
    const raw = localStorage.getItem('supabase-session');
    if (raw) currentSession = JSON.parse(raw);
  } catch { currentSession = null; }
}
loadSession();

function saveSession() {
  if (currentSession) localStorage.setItem('supabase-session', JSON.stringify(currentSession));
  else localStorage.removeItem('supabase-session');
}

function authHeaders(): Record<string, string> {
  return {
    apikey: ANON_KEY,
    Authorization: currentSession ? `Bearer ${currentSession.access_token}` : `Bearer ${ANON_KEY}`,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  };
}

export async function signUp(email: string, password: string): Promise<{ error?: string }> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: 'POST',
    headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({ msg: 'Unknown error' }));
    return { error: (e as { msg?: string }).msg || 'Sign up failed' };
  }
  return {};
}

export async function signIn(email: string, password: string): Promise<{ error?: string }> {
  const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: 'POST',
    headers: { apikey: ANON_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({ error_description: 'Sign in failed' }));
    return { error: (e as { error_description?: string }).error_description || 'Sign in failed' };
  }
  const data = (await res.json()) as { access_token: string; user: { id: string; email: string } };
  currentSession = { access_token: data.access_token, user: { id: data.user.id, email: data.user.email } };
  saveSession();
  return {};
}

export async function signOut() {
  if (currentSession?.access_token) {
    await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: 'POST',
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${currentSession.access_token}` },
    }).catch(() => {});
  }
  currentSession = null;
  saveSession();
}

export function getCurrentUser(): AuthUser | null {
  return currentSession?.user ?? null;
}

export function getCurrentSession() {
  return currentSession;
}

export function onAuthChange(cb: (user: AuthUser | null) => void): () => void {
  // Poll for session changes (since we don't have real-time)
  const interval = setInterval(() => {
    const prev = currentSession?.user ?? null;
    loadSession();
    const next = currentSession?.user ?? null;
    if (prev?.id !== next?.id) cb(next);
  }, 1000);
  return () => clearInterval(interval);
}

// ── Data (REST) ──────────────────────────────────────────

export async function query<T>(table: string, params: Record<string, string> = {}): Promise<T[]> {
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${qs}`, { headers: authHeaders() });
  return (await res.json()) as T[];
}

export async function insert<T>(table: string, rows: T[]): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(rows),
  });
}

export async function upsert<T>(table: string, rows: T[], onConflict: string): Promise<void> {
  await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { ...authHeaders(), Prefer: `resolution=merge-duplicates,return=minimal` },
    body: JSON.stringify(rows),
  });
}

export async function del(table: string, params: Record<string, string>): Promise<void> {
  const qs = new URLSearchParams(params).toString();
  await fetch(`${SUPABASE_URL}/rest/v1/${table}?${qs}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
}
