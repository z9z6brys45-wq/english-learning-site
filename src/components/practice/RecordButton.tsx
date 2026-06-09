import { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, Square, Play, RotateCcw } from 'lucide-react';
import { transcribeSpeech, isTranscriptionSupported } from '../../utils/transcribe';

interface RecordButtonProps {
  targetText?: string;
  compact?: boolean;
  onTranscription?: (text: string) => void;
}

export function RecordButton({ targetText, compact = false, onTranscription }: RecordButtonProps) {
  const [state, setState] = useState<'idle' | 'recording' | 'review'>('idle');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [liveText, setLiveText] = useState('');
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const reviewAudio = useRef<HTMLAudioElement | null>(null);
  const transcriber = useRef<ReturnType<typeof transcribeSpeech> | null>(null);

  const canTranscribe = isTranscriptionSupported();

  const startRecording = useCallback(async () => {
    try {
      setLiveText('');
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Audio recording
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorder.current = recorder;
      chunks.current = [];
      recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.current.push(e.data); };
      recorder.onstop = () => {
        const blob = new Blob(chunks.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        setState('review');
        stream.getTracks().forEach(t => t.stop());
      };

      // Transcription
      if (canTranscribe) {
        const t = transcribeSpeech('en-US');
        transcriber.current = t;
        t.onInterim((text) => setLiveText(text));
        t.start();
      }

      recorder.start();
      setState('recording');
    } catch {
      alert('Microphone access denied. Please allow microphone access in your browser settings.');
    }
  }, [canTranscribe]);

  const stopRecording = useCallback(async () => {
    mediaRecorder.current?.stop();
    if (transcriber.current) {
      const final = await transcriber.current.stop();
      setLiveText(final);
      onTranscription?.(final);
    }
  }, [onTranscription]);

  const playReview = useCallback(() => {
    if (!audioUrl) return;
    if (!reviewAudio.current) reviewAudio.current = new Audio();
    reviewAudio.current.src = audioUrl;
    reviewAudio.current.play();
  }, [audioUrl]);

  const reset = useCallback(() => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setLiveText('');
    setState('idle');
  }, [audioUrl]);

  // Cleanup
  useEffect(() => () => { if (audioUrl) URL.revokeObjectURL(audioUrl); }, []);

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {state === 'idle' && (
          <button onClick={startRecording} className="p-2 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 transition-colors" title="Record yourself">
            <Mic size={16} />
          </button>
        )}
        {state === 'recording' && (
          <button onClick={stopRecording} className="p-2 rounded-lg bg-red-500 text-white animate-glow" title="Stop recording">
            <Square size={16} />
          </button>
        )}
        {state === 'review' && (
          <>
            <button onClick={playReview} className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/5 transition-colors" title="Play your recording">
              <Play size={16} />
            </button>
            <button onClick={reset} className="p-2 rounded-lg text-text-muted hover:text-text-dark transition-colors" title="Re-record">
              <RotateCcw size={14} />
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Hint text */}
      {targetText ? (
        <>
          <p className="text-sm text-text-muted text-center">Read this aloud:</p>
          <p className="text-lg font-serif text-text-dark text-center italic">"{targetText}"</p>
        </>
      ) : (
        <p className="text-sm text-text-muted text-center">Record your answer in English</p>
      )}

      {/* Live transcription while recording */}
      {state === 'recording' && liveText && (
        <div className="w-full max-w-md p-3 bg-accent/5 rounded-xl border border-accent/10 animate-fade-in-up">
          <p className="text-xs text-text-muted mb-1">You're saying:</p>
          <p className="text-sm text-text-dark italic">{liveText || 'Listening...'}</p>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-3">
        {state === 'idle' && (
          <button
            onClick={startRecording}
            className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-gradient-to-r from-red-400 to-red-500 text-white font-semibold shadow-lg hover:shadow-red-500/30 transition-all"
          >
            <Mic size={22} />
            Start Recording
          </button>
        )}

        {state === 'recording' && (
          <button
            onClick={stopRecording}
            className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-red-500 text-white font-semibold animate-glow"
          >
            <span className="w-3 h-3 rounded-full bg-white animate-pulse" />
            Recording... Tap to Stop
          </button>
        )}

        {state === 'review' && (
          <>
            <button
              onClick={playReview}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-dark transition-colors shadow-md"
            >
              <Play size={20} />
              Listen to Yourself
            </button>
            <button
              onClick={reset}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border border-gray-200 text-text-muted hover:text-red-500 hover:border-red-200 transition-colors"
            >
              <RotateCcw size={18} />
              Re-record
            </button>
          </>
        )}
      </div>
    </div>
  );
}
