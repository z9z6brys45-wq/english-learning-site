import { useState } from 'react';
import { Volume2, Check, X, Heart } from 'lucide-react';
import { useSpeech } from '../../hooks/useSpeech';
import { useFavoritesContext } from '../../context/FavoritesContext';

interface FlashcardProps {
  en: string;
  zh: string;
  ipa: string;
  topicId: string;
  topicTitle: string;
  onKnown: () => void;
  onUnknown: () => void;
}

export function Flashcard({ en, zh, ipa, topicId, topicTitle, onKnown, onUnknown }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);
  const { play } = useSpeech();
  const { toggleFavorite, isFavorite } = useFavoritesContext();
  const fav = isFavorite(en);

  const handleFlip = () => setFlipped(!flipped);

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Card */}
      <div
        className="perspective-1000 cursor-pointer mb-6"
        onClick={handleFlip}
      >
        <div
          className={`relative w-full min-h-[280px] transition-transform duration-500 transform-preserve-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-gray-100 shadow-lg flex flex-col items-center justify-center p-8">
            <p className="text-xs text-text-muted uppercase tracking-wider mb-6">Tap to reveal meaning</p>
            <p className="text-2xl md:text-3xl font-serif text-text-dark text-center leading-relaxed">
              {en}
            </p>
            <p className="text-sm font-mono text-accent mt-4">/{ipa}/</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-accent to-accent-dark rounded-3xl shadow-lg flex flex-col items-center justify-center p-8">
            <p className="text-2xl md:text-3xl font-semibold text-white text-center leading-relaxed">
              {zh}
            </p>
            <p className="text-sm text-white/70 mt-4">{en}</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={(e) => { e.stopPropagation(); play(en, 0.8); }}
          className="p-4 rounded-2xl bg-gray-100 text-text-dark hover:bg-accent/10 hover:text-accent transition-colors"
          aria-label="Listen"
        >
          <Volume2 size={22} />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onUnknown(); setFlipped(false); }}
          className="p-4 rounded-2xl bg-red-50 text-red-500 hover:bg-red-100 transition-colors flex items-center gap-2 px-6 font-medium"
        >
          <X size={22} />
          Still Learning
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); onKnown(); setFlipped(false); }}
          className="p-4 rounded-2xl bg-green-50 text-green-600 hover:bg-green-100 transition-colors flex items-center gap-2 px-6 font-medium"
        >
          <Check size={22} />
          Got It!
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite({ text: en, ipa, zh, topicId, topicTitle });
          }}
          className={`p-4 rounded-2xl transition-colors ${
            fav ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-text-muted hover:bg-primary/5 hover:text-primary'
          }`}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={22} fill={fav ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  );
}
