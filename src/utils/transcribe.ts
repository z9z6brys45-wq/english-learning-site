/**
 * Speech-to-text using Web Speech API (free, built into Chrome/Edge).
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

export function isTranscriptionSupported(): boolean {
  return !!SpeechRecognition;
}

export function transcribeSpeech(lang: string = 'en-US'): {
  start: () => void;
  stop: () => Promise<string>;
  onInterim: (cb: (text: string) => void) => void;
} {
  const recognition = new SpeechRecognition();
  recognition.lang = lang;
  recognition.interimResults = true;
  recognition.continuous = true;
  recognition.maxAlternatives = 1;

  let interimCb: ((text: string) => void) | null = null;
  let finalText = '';

  recognition.onresult = (event: Event) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const e = event as any;
    let interim = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const result = e.results[i];
      if (result.isFinal) {
        finalText += result[0].transcript + ' ';
      } else {
        interim += result[0].transcript;
      }
    }
    interimCb?.(finalText + interim);
  };

  return {
    start: () => {
      finalText = '';
      recognition.start();
    },
    stop: () => new Promise<string>((resolve) => {
      recognition.onend = () => resolve(finalText.trim());
      recognition.stop();
    }),
    onInterim: (cb: (text: string) => void) => {
      interimCb = cb;
    },
  };
}
