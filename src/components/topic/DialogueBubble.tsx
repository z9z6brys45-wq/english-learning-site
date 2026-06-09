import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { Dialogue } from '../../types';
import { useSpeech } from '../../hooks/useSpeech';

interface DialogueBubbleProps {
  dialogue: Dialogue;
}

export function DialogueBubble({ dialogue }: DialogueBubbleProps) {
  const { play, isPlaying, currentText } = useSpeech();
  const [expanded, setExpanded] = useState(false);

  const playDialogue = async () => {
    for (const line of dialogue.lines) {
      await play(line.en, 0.8);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-semibold text-text-dark">{dialogue.title.en}</h4>
          <p className="text-xs text-text-muted">{dialogue.title.zh}</p>
        </div>
        <button
          onClick={playDialogue}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            isPlaying
              ? 'bg-accent/10 text-accent'
              : 'bg-gray-50 text-text-muted hover:bg-accent/5 hover:text-accent'
          }`}
        >
          <Volume2 size={14} />
          Play All
        </button>
      </div>

      {/* Dialogue lines */}
      <div className="space-y-3">
        {dialogue.lines.map((line, i) => {
          const isA = line.speaker === 'A';
          return (
            <div key={i} className={`flex ${isA ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-[80%] ${isA ? '' : 'order-1'}`}>
                {/* Speaker label */}
                <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                  isA ? 'text-primary' : 'text-accent'
                }`}>
                  {isA ? 'Speaker A' : 'Speaker B'}
                </span>
                {/* Bubble */}
                <div
                  className={`mt-1 px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    isA
                      ? 'bg-primary/5 text-text-dark rounded-tl-sm'
                      : 'bg-accent/5 text-text-dark rounded-tr-sm'
                  }`}
                >
                  <p>{line.en}</p>
                  <p className="text-xs text-text-muted mt-1">{line.zh}</p>
                  {expanded && (
                    <p className="text-xs font-mono text-accent mt-1">/{line.ipa}/</p>
                  )}
                </div>
                {/* Play single line */}
                <button
                  onClick={() => play(line.en, 0.8)}
                  className={`mt-1 text-xs flex items-center gap-1 transition-colors ${
                    isPlaying && currentText === line.en
                      ? 'text-primary'
                      : 'text-text-muted hover:text-accent'
                  }`}
                >
                  <Volume2 size={12} />
                  Listen
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Toggle IPA */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="mt-4 text-xs text-accent hover:text-accent-dark font-medium transition-colors"
      >
        {expanded ? 'Hide IPA' : 'Show IPA for all lines'}
      </button>
    </div>
  );
}
