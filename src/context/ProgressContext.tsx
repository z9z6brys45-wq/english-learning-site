import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { query, upsert } from '../lib/supabase';

export interface ProgressData {
  completedTopics: string[];
  practicedSentences: Record<string, boolean>;
  streak: number;
  lastPracticeDate: string;
  totalPracticed: number;
}

interface ProgressContextType {
  progress: ProgressData;
  markTopicCompleted: (topicId: string) => void;
  markSentencePracticed: (text: string) => void;
}

const EMPTY: ProgressData = { completedTopics: [], practicedSentences: {}, streak: 0, lastPracticeDate: '', totalPracticed: 0 };

function useProgressLocal() {
  const [progress, setProgress] = useState<ProgressData>(() => {
    try { const raw = localStorage.getItem('speakup-progress'); return raw ? JSON.parse(raw) as ProgressData : { ...EMPTY }; }
    catch { return { ...EMPTY }; }
  });
  useEffect(() => { localStorage.setItem('speakup-progress', JSON.stringify(progress)); }, [progress]);

  const markTopicCompleted = useCallback((topicId: string) => {
    setProgress(prev => prev.completedTopics.includes(topicId) ? prev : { ...prev, completedTopics: [...prev.completedTopics, topicId] });
  }, []);
  const markSentencePracticed = useCallback((text: string) => {
    setProgress(prev => {
      if (prev.practicedSentences[text]) return prev;
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const consecutive = prev.lastPracticeDate === today || prev.lastPracticeDate === yesterday;
      return { ...prev, practicedSentences: { ...prev.practicedSentences, [text]: true }, totalPracticed: prev.totalPracticed + 1, streak: consecutive ? prev.streak + 1 : 1, lastPracticeDate: today };
    });
  }, []);
  return { progress, markTopicCompleted, markSentencePracticed };
}

function useProgressRemote() {
  const { user } = useAuth();
  const [progress, setProgress] = useState<ProgressData>({ ...EMPTY });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!user) { setProgress({ ...EMPTY }); setLoaded(true); return; }
    query<{ completed_topics: string[]; practiced_sentences: Record<string, boolean>; streak: number; last_practice_date: string; total_practiced: number }>(
      'progress', { select: '*', user_id: `eq.${user.id}`, limit: '1' }
    ).then(data => {
      if (data.length > 0) {
        const r = data[0];
        setProgress({ completedTopics: r.completed_topics || [], practicedSentences: r.practiced_sentences || {}, streak: r.streak || 0, lastPracticeDate: r.last_practice_date || '', totalPracticed: r.total_practiced || 0 });
      }
      setLoaded(true);
    });
  }, [user]);

  const sync = useCallback(async (p: ProgressData) => {
    if (!user) return;
    setProgress(p);
    await upsert('progress', [{ user_id: user.id, completed_topics: p.completedTopics, practiced_sentences: p.practicedSentences, streak: p.streak, total_practiced: p.totalPracticed, last_practice_date: p.lastPracticeDate, updated_at: new Date().toISOString() }], 'user_id');
  }, [user]);

  const markTopicCompleted = useCallback((topicId: string) => {
    if (!loaded) return;
    setProgress(prev => {
      if (prev.completedTopics.includes(topicId)) return prev;
      const next = { ...prev, completedTopics: [...prev.completedTopics, topicId] };
      sync(next);
      return next;
    });
  }, [loaded, sync]);

  const markSentencePracticed = useCallback((text: string) => {
    if (!loaded) return;
    setProgress(prev => {
      if (prev.practicedSentences[text]) return prev;
      const today = new Date().toISOString().slice(0, 10);
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const consecutive = prev.lastPracticeDate === today || prev.lastPracticeDate === yesterday;
      const next = { ...prev, practicedSentences: { ...prev.practicedSentences, [text]: true }, totalPracticed: prev.totalPracticed + 1, streak: consecutive ? prev.streak + 1 : 1, lastPracticeDate: today };
      sync(next);
      return next;
    });
  }, [loaded, sync]);

  return { progress, markTopicCompleted, markSentencePracticed };
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const local = useProgressLocal();
  const remote = useProgressRemote();
  return <ProgressContext.Provider value={user ? remote : local}>{children}</ProgressContext.Provider>;
}

export function useProgressContext(): ProgressContextType {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgressContext must be used within ProgressProvider');
  return ctx;
}
