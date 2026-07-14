import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import {
  getFavorites,
  toggleFavorite as toggleFav,
  isFavorite as checkFav,
  type FavoriteItem,
} from '../utils/storage';

interface FavoritesContextValue {
  favorites: FavoriteItem[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: FavoriteItem) => void;
  count: number;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => getFavorites());

  useEffect(() => {
    const handler = () => setFavorites(getFavorites());
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);

  const toggleFavorite = useCallback((movie: FavoriteItem) => {
    toggleFav(movie);
    setFavorites(getFavorites());
  }, []);

  const isFavorite = useCallback((id: number) => checkFav(id), []);

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, count: favorites.length }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
