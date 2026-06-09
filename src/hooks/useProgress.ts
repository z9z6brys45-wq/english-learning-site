import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export interface ProgressData {
  completedTopics: string[];
  practicedSentences: Record<string, boolean>; // keyed by sentence text
  streak: number;
  lastPracticeDate: string;
  totalPracticed: number;
}

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<ProgressData>('speakup-progress', {
    completedTopics: [],
    practicedSentences: {},
    streak: 0,
    lastPracticeDate: '',
    totalPracticed: 0,
  });

  const markTopicCompleted = useCallback((topicId: string) => {
    setProgress(prev => {
      if (prev.completedTopics.includes(topicId)) return prev;
      return { ...prev, completedTopics: [...prev.completedTopics, topicId] };
    });
  }, [setProgress]);

  const markSentencePracticed = useCallback((sentenceText: string) => {
    setProgress(prev => {
      if (prev.practicedSentences[sentenceText]) return prev;
      const today = new Date().toISOString().slice(0, 10);
      const isConsecutive = prev.lastPracticeDate === today
        || prev.lastPracticeDate === new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      return {
        ...prev,
        practicedSentences: { ...prev.practicedSentences, [sentenceText]: true },
        totalPracticed: prev.totalPracticed + 1,
        streak: isConsecutive ? prev.streak + 1 : 1,
        lastPracticeDate: today,
      };
    });
  }, [setProgress]);

  const topicProgress = useCallback((topicId: string): number => {
    const completed = progress.completedTopics.includes(topicId) ? 1 : 0;
    return completed * 100;
  }, [progress]);

  return { progress, markTopicCompleted, markSentencePracticed, topicProgress };
}
