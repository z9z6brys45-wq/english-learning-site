import { useState, useCallback, useRef } from 'react';
import { speak, stopSpeech } from '../utils/speech';

export function useSpeech() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentText, setCurrentText] = useState<string | null>(null);
  const rateRef = useRef(0.85);

  const play = useCallback(async (text: string, _rate?: number) => {
    stopSpeech();
    setIsPlaying(true);
    setCurrentText(text);
    await speak(text);
    setIsPlaying(false);
    setCurrentText(null);
  }, []);

  const stop = useCallback(() => {
    stopSpeech();
    setIsPlaying(false);
    setCurrentText(null);
  }, []);

  const setRate = useCallback((rate: number) => {
    rateRef.current = rate;
  }, []);

  return { isPlaying, currentText, play, stop, setRate, rate: rateRef.current };
}
