const FAVORITES_KEY = 'cineverse:favorites';
const HISTORY_KEY = 'cineverse:history';
const SEARCH_HISTORY_KEY = 'cineverse:search-history';

export interface FavoriteItem {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  added_at: number;
}

export interface HistoryItem {
  id: number;
  title: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  viewed_at: number;
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable */
  }
}

/* Favorites */
export function getFavorites(): FavoriteItem[] {
  return read<FavoriteItem[]>(FAVORITES_KEY, []);
}

export function isFavorite(id: number): boolean {
  return getFavorites().some((m) => m.id === id);
}

export function toggleFavorite(movie: FavoriteItem): boolean {
  if (isFavorite(movie.id)) {
    write(FAVORITES_KEY, getFavorites().filter((m) => m.id !== movie.id));
    return false;
  }
  const favs = getFavorites();
  favs.unshift(movie);
  write(FAVORITES_KEY, favs);
  return true;
}

/* Recently viewed */
export function getHistory(): HistoryItem[] {
  return read<HistoryItem[]>(HISTORY_KEY, []);
}

export function addToHistory(movie: HistoryItem): void {
  let history = getHistory().filter((m) => m.id !== movie.id);
  history.unshift(movie);
  history = history.slice(0, 20);
  write(HISTORY_KEY, history);
}

/* Search history */
export function getSearchHistory(): string[] {
  return read<string[]>(SEARCH_HISTORY_KEY, []);
}

export function addSearchTerm(term: string): void {
  const trimmed = term.trim();
  if (!trimmed) return;
  let history = getSearchHistory().filter((t) => t.toLowerCase() !== trimmed.toLowerCase());
  history.unshift(trimmed);
  history = history.slice(0, 10);
  write(SEARCH_HISTORY_KEY, history);
}

export function removeSearchTerm(term: string): void {
  write(
    SEARCH_HISTORY_KEY,
    getSearchHistory().filter((t) => t !== term)
  );
}
