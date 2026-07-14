import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { MovieGrid } from '../components/movie/MovieGrid';
import { EmptyState } from '../components/ui/States';
import type { Movie } from '../types/movie';

export function FavoritesPage() {
  const { favorites } = useFavorites();
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'title' | 'year'>('recent');

  useEffect(() => {
    document.title = 'Favorites — CineVerse';
  }, []);

  const sorted = [...favorites].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.vote_average - a.vote_average;
      case 'title':
        return a.title.localeCompare(b.title);
      case 'year':
        return (b.release_date || '').localeCompare(a.release_date || '');
      default:
        return b.added_at - a.added_at;
    }
  });

  const movies: Movie[] = sorted.map((f) => ({
    id: f.id,
    title: f.title,
    overview: '',
    poster_path: f.poster_path,
    backdrop_path: null,
    release_date: f.release_date,
    vote_average: f.vote_average,
    vote_count: 0,
  }));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500/20 to-pink-500/20 border border-red-500/30">
            <Heart className="w-6 h-6 text-red-400 fill-current" />
          </div>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">Your Favorites</h1>
            <p className="text-ink-400 text-sm">
              {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} saved to your collection
            </p>
          </div>
        </div>
      </motion.div>

      {favorites.length === 0 ? (
        <EmptyState
          icon={<Heart className="w-8 h-8" />}
          title="No favorites yet"
          message="Browse movies and tap the heart icon to add them to your favorites. They'll be saved here for quick access."
        />
      ) : (
        <>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm text-ink-400">Sort by:</span>
            {(
              [
                { value: 'recent', label: 'Recently Added' },
                { value: 'rating', label: 'Rating' },
                { value: 'title', label: 'Title' },
                { value: 'year', label: 'Year' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSortBy(opt.value)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  sortBy === opt.value
                    ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white'
                    : 'bg-white/5 text-ink-300 border border-white/10 hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <MovieGrid movies={movies} emptyMessage="No favorites found." />
        </>
      )}
    </div>
  );
}
