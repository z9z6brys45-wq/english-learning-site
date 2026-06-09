import { useState } from 'react';
import { Volume2, Heart } from 'lucide-react';
import type { Sentence } from '../../types';
import { useFavoritesContext } from '../../context/FavoritesContext';
import { useSpeech } from '../../hooks/useSpeech';
import { RecordButton } from '../practice/RecordButton';

interface SentenceItemProps {
  sentence: Sentence;
  topicId: string;
  topicTitle: string;
  index: number;
}

export function SentenceItem({ sentence, topicId, topicTitle, index }: SentenceItemProps) {
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const { play, isPlaying, currentText } = useSpeech();
  const [showIpa, setShowIpa] = useState(false);

  const fav = isFavorite(sentence.en);
  const isActive = isPlaying && currentText === sentence.en;

  return (
    <div className={`group flex gap-4 p-4 rounded-xl transition-all ${
      isActive ? 'bg-accent/5 border border-accent/20' : 'hover:bg-gray-50 border border-transparent'
    }`}>
      {/* Number */}
      <span className="text-xs font-mono text-text-muted pt-1 flex-shrink-0 w-6">
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-text-dark font-medium text-[15px] leading-relaxed mb-1">
          {sentence.en}
        </p>
        <p className="text-sm text-text-muted mb-1">{sentence.zh}</p>
        {showIpa && (
          <p className="text-xs font-mono text-accent animate-fade-in-up">
            /{sentence.ipa}/
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button
          onClick={() => setShowIpa(!showIpa)}
          className={`p-2 rounded-lg text-xs font-mono transition-colors ${
            showIpa ? 'bg-accent/10 text-accent' : 'text-text-muted hover:text-accent hover:bg-accent/5'
          }`}
          aria-label="Toggle IPA"
          title="Show IPA pronunciation"
        >
          IPA
        </button>
        <button
          onClick={() => play(sentence.en)}
          className={`p-2 rounded-lg transition-colors ${
            isActive
              ? 'bg-primary/10 text-primary'
              : 'text-text-muted hover:text-primary hover:bg-primary/5'
          }`}
          aria-label="Listen to pronunciation"
          title="Listen"
        >
          <Volume2 size={18} />
        </button>
        {/* Record & compare */}
        <RecordButton targetText={sentence.en} compact />
        <button
          onClick={() => toggleFavorite({ text: sentence.en, ipa: sentence.ipa, zh: sentence.zh, topicId, topicTitle })}
          className={`p-2 rounded-lg transition-colors ${
            fav ? 'text-primary' : 'text-text-muted hover:text-primary hover:bg-primary/5'
          }`}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          title={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={18} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Active indicator */}
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-full" />
      )}
    </div>
  );
}
