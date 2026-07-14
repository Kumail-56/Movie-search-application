import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { tmdb } from '../services/tmdb';
import { useGenres } from '../hooks/useGenres';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { MovieGrid } from '../components/movie/MovieGrid';
import { MovieGridSkeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/States';
import { Spinner } from '../components/ui/Spinner';
import type { Movie, MovieCategory, PaginatedResponse } from '../types/movie';

interface CategoryPageProps {
  category: MovieCategory;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const FETCHERS: Record<
  MovieCategory,
  (page: number) => Promise<PaginatedResponse<Movie>>
> = {
  trending: (p) => tmdb.getTrending('week', p),
  popular: (p) => tmdb.getPopular(p),
  top_rated: (p) => tmdb.getTopRated(p),
  upcoming: (p) => tmdb.getUpcoming(p),
};

export function CategoryPage({ category, title, subtitle, icon: Icon }: CategoryPageProps) {
  const { genreMap } = useGenres();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = useCallback(
    async (p: number, append: boolean) => {
      try {
        if (append) setLoadingMore(true);
        else setLoading(true);
        setError(null);
        const res = await FETCHERS[category](p);
        setMovies((prev) => (append ? [...prev, ...res.results] : res.results));
        setTotalPages(res.total_pages);
        setPage(p);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load movies.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [category]
  );

  useEffect(() => {
    fetchPage(1, false);
  }, [fetchPage]);

  useEffect(() => {
    document.title = `${title} — CineVerse`;
  }, [title]);

  const loadMore = useCallback(() => {
    if (loadingMore || page >= totalPages) return;
    fetchPage(page + 1, true);
  }, [fetchPage, page, totalPages, loadingMore]);

  const sentinelRef = useInfiniteScroll(loadMore, !loading && !error && page < totalPages);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30">
            <Icon className="w-6 h-6 text-primary-400" />
          </div>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">{title}</h1>
            <p className="text-ink-400 text-sm">{subtitle}</p>
          </div>
        </div>
      </motion.div>

      {loading && <MovieGridSkeleton count={12} />}
      {error && !loading && <ErrorState message={error} onRetry={() => fetchPage(1, false)} />}
      {!loading && !error && (
        <>
          <MovieGrid movies={movies} genres={genreMap} emptyMessage="No movies in this category." />
          {loadingMore && (
            <div className="flex justify-center py-8">
              <Spinner size={36} />
            </div>
          )}
          <div ref={sentinelRef} className="h-4" />
        </>
      )}
    </div>
  );
}
