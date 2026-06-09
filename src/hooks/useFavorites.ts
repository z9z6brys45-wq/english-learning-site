import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export interface FavoriteItem {
  text: string;
  ipa: string;
  zh: string;
  topicId: string;
  topicTitle: string;
}

export function useFavorites() {
  const [favorites, setFavorites] = useLocalStorage<FavoriteItem[]>('speakup-favorites', []);

  const addFavorite = useCallback((item: FavoriteItem) => {
    setFavorites(prev => {
      if (prev.some(f => f.text === item.text)) return prev;
      return [...prev, item];
    });
  }, [setFavorites]);

  const removeFavorite = useCallback((text: string) => {
    setFavorites(prev => prev.filter(f => f.text !== text));
  }, [setFavorites]);

  const isFavorite = useCallback((text: string) => {
    return favorites.some(f => f.text === text);
  }, [favorites]);

  const toggleFavorite = useCallback((item: FavoriteItem) => {
    if (isFavorite(item.text)) {
      removeFavorite(item.text);
    } else {
      addFavorite(item);
    }
  }, [isFavorite, removeFavorite, addFavorite]);

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite };
}
