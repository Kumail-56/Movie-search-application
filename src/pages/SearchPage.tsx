import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search as SearchIcon, Film } from 'lucide-react';
import { tmdb } from '../services/tmdb';
import { useGenres } from '../hooks/useGenres';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { MovieGrid } from '../components/movie/MovieGrid';
import { MovieGridSkeleton } from '../components/ui/Skeleton';
import { ErrorState, EmptyState } from '../components/ui/States';
import { Spinner } from '../components/ui/Spinner';
import { FilterBar } from '../components/ui/FilterBar';
import { addSearchTerm } from '../utils/storage';
import type { Movie, SortOption } from '../types/movie';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { genres, genreMap } = useGenres();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [minRating, setMinRating] = useState(0);
  const [year, setYear] = useState('');
  const [sort, setSort] = useState<SortOption>('popularity.desc');

  const fetchMovies = useCallback(
    async (p: number, append: boolean) => {
      try {
        if (append) setLoadingMore(true);
        else setLoading(true);
        setError(null);

        let results: Movie[];
        let totalResults: number;
        let totalPages: number;

        if (query.trim()) {
          const res = await tmdb.searchMovies(query, p);
          let filtered = res.results;
          if (minRating > 0) filtered = filtered.filter((m) => m.vote_average >= minRating);
          if (year) filtered = filtered.filter((m) => m.release_date?.startsWith(year));
          if (selectedGenres.length > 0) {
            filtered = filtered.filter((m) =>
              selectedGenres.some((gid) => m.genre_ids?.includes(gid))
            );
          }
          if (sort === 'vote_average.desc') {
            filtered = [...filtered].sort((a, b) => b.vote_average - a.vote_average);
          } else if (sort === 'primary_release_date.desc') {
            filtered = [...filtered].sort((a, b) =>
              (b.release_date || '').localeCompare(a.release_date || '')
            );
          }
          results = filtered;
          totalResults = res.total_results;
          totalPages = res.total_pages;
        } else {
          const res = await tmdb.discoverMovies({
            page: p,
            sort_by: sort,
            with_genres: selectedGenres.length > 0 ? selectedGenres.join(',') : undefined,
            'vote_average.gte': minRating > 0 ? minRating : undefined,
            primary_release_year: year ? parseInt(year, 10) : undefined,
          });
          results = res.results;
          totalResults = res.total_results;
          totalPages = res.total_pages;
        }
        setMovies((prev) => (append ? [...prev, ...results] : results));
        setTotalResults(totalResults);
        setTotalPages(totalPages);
        setPage(p);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed.');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    [query, selectedGenres, minRating, year, sort]
  );

  useEffect(() => {
    if (query.trim()) addSearchTerm(query);
    fetchMovies(1, false);
  }, [fetchMovies, query]);

  useEffect(() => {
    document.title = query ? `Search: ${query} — CineVerse` : 'Discover — CineVerse';
  }, [query]);

  const loadMore = useCallback(() => {
    if (loadingMore || page >= totalPages) return;
    fetchMovies(page + 1, true);
  }, [fetchMovies, page, totalPages, loadingMore]);

  const sentinelRef = useInfiniteScroll(loadMore, !loading && !error && page < totalPages);

  const toggleGenre = (id: number) => {
    setSelectedGenres((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setMinRating(0);
    setYear('');
    setSort('popularity.desc');
  };

  const updateQuery = (q: string) => {
    if (q) setSearchParams({ q });
    else setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-2">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30">
            <SearchIcon className="w-6 h-6 text-primary-400" />
          </div>
          <div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-white">
              {query ? `Results for "${query}"` : 'Discover Movies'}
            </h1>
            <p className="text-ink-400 text-sm">
              {totalResults > 0
                ? `${totalResults.toLocaleString()} movies found`
                : 'Search and filter to explore'}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="relative">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
          placeholder="Search for movies by title..."
          className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass border border-white/10 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all text-white placeholder:text-ink-500 text-base"
        />
      </div>

      <FilterBar
        genres={genres}
        selectedGenres={selectedGenres}
        onGenreToggle={toggleGenre}
        minRating={minRating}
        onRatingChange={setMinRating}
        year={year}
        onYearChange={setYear}
        sort={sort}
        onSortChange={setSort}
        onClear={clearFilters}
      />

      {loading && <MovieGridSkeleton count={12} />}
      {error && !loading && <ErrorState message={error} onRetry={() => fetchMovies(1, false)} />}
      {!loading && !error && movies.length === 0 && (
        <EmptyState
          icon={<Film className="w-8 h-8" />}
          title={query ? 'No movies found' : 'Start your search'}
          message={
            query
              ? `No results for "${query}". Try a different search term or adjust your filters.`
              : 'Type a movie title above, or use the filters to discover movies by genre, rating, and year.'
          }
        />
      )}
      {!loading && !error && movies.length > 0 && (
        <>
          <MovieGrid movies={movies} genres={genreMap} />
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
