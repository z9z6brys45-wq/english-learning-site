import { Link } from 'react-router-dom';
import { Heart, Volume2, Trash2, BookOpen } from 'lucide-react';
import { useFavoritesContext } from '../context/FavoritesContext';
import { useSpeech } from '../hooks/useSpeech';
import { Button } from '../components/ui/Button';

export function Favorites() {
  const { favorites, removeFavorite } = useFavoritesContext();
  const { play, isPlaying, currentText } = useSpeech();

  if (favorites.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">💝</div>
        <h1 className="text-3xl font-bold text-text-dark mb-3">No Favorites Yet</h1>
        <p className="text-text-muted mb-8">
          As you explore topics, tap the heart icon to save sentences you want to focus on.
        </p>
        <Link to="/topics">
          <Button size="lg" icon={<BookOpen size={20} />}>
            Browse Topics
          </Button>
        </Link>
      </div>
    );
  }

  // Group by topic
  const grouped = favorites.reduce<Record<string, typeof favorites>>((acc, item) => {
    if (!acc[item.topicTitle]) acc[item.topicTitle] = [];
    acc[item.topicTitle].push(item);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-dark mb-1">My Favorites</h1>
          <p className="text-text-muted">{favorites.length} saved sentences</p>
        </div>
        <Heart size={24} className="text-primary" fill="currentColor" />
      </div>

      <div className="space-y-8">
        {Object.entries(grouped).map(([topicTitle, items]) => (
          <section key={topicTitle}>
            <h3 className="font-semibold text-text-dark text-sm mb-3 px-1">{topicTitle}</h3>
            <div className="space-y-2">
              {items.map((item, i) => (
                <div
                  key={i}
                  className={`group flex items-start gap-4 p-4 rounded-xl border transition-colors ${
                    isPlaying && currentText === item.text
                      ? 'bg-accent/5 border-accent/20'
                      : 'bg-white border-gray-100 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-text-dark font-medium text-[15px] leading-relaxed">
                      {item.text}
                    </p>
                    <p className="text-sm text-text-muted mt-1">{item.zh}</p>
                    <p className="text-xs font-mono text-accent mt-1">/{item.ipa}/</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => play(item.text, 0.8)}
                      className={`p-2 rounded-lg transition-colors ${
                        isPlaying && currentText === item.text
                          ? 'text-primary bg-primary/5'
                          : 'text-text-muted hover:text-primary hover:bg-primary/5'
                      }`}
                      aria-label="Listen"
                    >
                      <Volume2 size={18} />
                    </button>
                    <button
                      onClick={() => removeFavorite(item.text)}
                      className="p-2 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 transition-colors"
                      aria-label="Remove from favorites"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
