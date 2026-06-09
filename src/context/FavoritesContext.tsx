import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { query, insert, del } from '../lib/supabase';

export interface FavoriteItem {
  text: string; ipa: string; zh: string; topicId: string; topicTitle: string;
}

interface FavoritesContextType {
  favorites: FavoriteItem[];
  addFavorite: (item: FavoriteItem) => Promise<void>;
  removeFavorite: (text: string) => Promise<void>;
  isFavorite: (text: string) => boolean;
  toggleFavorite: (item: FavoriteItem) => Promise<void>;
  loading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | null>(null);

function useFavoritesLocal() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    try { const raw = localStorage.getItem('speakup-favorites'); return raw ? JSON.parse(raw) as FavoriteItem[] : []; }
    catch { return []; }
  });
  useEffect(() => { localStorage.setItem('speakup-favorites', JSON.stringify(favorites)); }, [favorites]);

  const addFavorite = useCallback(async (item: FavoriteItem) => {
    setFavorites(prev => prev.some(f => f.text === item.text) ? prev : [...prev, item]);
  }, []);
  const removeFavorite = useCallback(async (text: string) => {
    setFavorites(prev => prev.filter(f => f.text !== text));
  }, []);
  const isFavorite = useCallback((text: string) => favorites.some(f => f.text === text), [favorites]);
  const toggleFavorite = useCallback(async (item: FavoriteItem) => {
    if (favorites.some(f => f.text === item.text)) await removeFavorite(item.text);
    else await addFavorite(item);
  }, [favorites, addFavorite, removeFavorite]);

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite, loading: false };
}

function useFavoritesRemote() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setFavorites([]); setLoading(false); return; }
    query<{ text: string; ipa: string; zh: string; topic_id: string; topic_title: string }>('favorites', { select: '*', user_id: `eq.${user.id}`, order: 'created_at.desc' })
      .then(data => {
        setFavorites(data.map(r => ({ text: r.text, ipa: r.ipa, zh: r.zh, topicId: r.topic_id, topicTitle: r.topic_title })));
        setLoading(false);
      });
  }, [user]);

  const addFavorite = useCallback(async (item: FavoriteItem) => {
    if (!user || favorites.some(f => f.text === item.text)) return;
    setFavorites(prev => [...prev, item]);
    await insert('favorites', [{ user_id: user.id, text: item.text, ipa: item.ipa, zh: item.zh, topic_id: item.topicId, topic_title: item.topicTitle }]);
  }, [user, favorites]);

  const removeFavorite = useCallback(async (text: string) => {
    if (!user) return;
    setFavorites(prev => prev.filter(f => f.text !== text));
    await del('favorites', { text: `eq.${text}`, user_id: `eq.${user.id}` });
  }, [user]);

  const isFavorite = useCallback((text: string) => favorites.some(f => f.text === text), [favorites]);
  const toggleFavorite = useCallback(async (item: FavoriteItem) => {
    if (favorites.some(f => f.text === item.text)) await removeFavorite(item.text);
    else await addFavorite(item);
  }, [favorites, addFavorite, removeFavorite]);

  return { favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite, loading };
}

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const local = useFavoritesLocal();
  const remote = useFavoritesRemote();
  return <FavoritesContext.Provider value={user ? remote : local}>{children}</FavoritesContext.Provider>;
}

export function useFavoritesContext(): FavoritesContextType {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavoritesContext must be used within FavoritesProvider');
  return ctx;
}
