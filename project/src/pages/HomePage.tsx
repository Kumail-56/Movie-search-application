import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { tmdb } from '../services/tmdb';
import { useAsync } from '../hooks/useAsync';
import { Hero } from '../components/movie/Hero';
import { MovieRow } from '../components/movie/MovieRow';
import { HeroSkeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/States';
import { posterUrl, getYear } from '../utils/format';
import { useHistory } from '../context/HistoryContext';
import type { Movie } from '../types/movie';

export function HomePage() {
  const { history } = useHistory();
  const [trending, setTrending] = useState<Movie[]>([]);
  const [popular, setPopular] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);

  const {
    data: heroMovie,
    loading,
    error,
    reload,
  } = useAsync<Movie>(async () => {
    const [trend, pop, top, up] = await Promise.all([
      tmdb.getTrending('week'),
      tmdb.getPopular(),
      tmdb.getTopRated(),
      tmdb.getUpcoming(),
    ]);
    setTrending(trend.results);
    setPopular(pop.results);
    setTopRated(top.results);
    setUpcoming(up.results);
    return trend.results[0] || pop.results[0];
  }, []);

  useEffect(() => {
    document.title = 'CineVerse — Discover Movies';
  }, []);

  if (loading) return <HeroSkeleton />;
  if (error || !heroMovie)
    return <ErrorState message={error || 'Failed to load movies.'} onRetry={reload} />;

  return (
    <div className="space-y-12 md:space-y-16">
      <Hero movie={heroMovie} />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-16">
        {history.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="section-title flex items-center gap-2">
                <Clock className="w-6 h-6 text-primary-400" />
                Recently Viewed
              </h2>
            </div>
            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
              {history.slice(0, 10).map((m) => (
                <Link key={m.id} to={`/movie/${m.id}`} className="group relative w-[140px] shrink-0">
                  <div className="glass-card overflow-hidden transition-all group-hover:border-primary-500/40">
                    <div className="aspect-[2/3] overflow-hidden">
                      {m.poster_path ? (
                        <img
                          src={posterUrl(m.poster_path, 'w342')}
                          alt={m.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-ink-800 text-ink-600 text-xs">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-semibold text-white line-clamp-1 group-hover:text-primary-300 transition-colors">
                        {m.title}
                      </p>
                      <p className="text-[11px] text-ink-500">{getYear(m.release_date)}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.section>
        )}

        <MovieRow title="Trending This Week" movies={trending} viewAllLink="/trending" />
        <MovieRow title="Popular Movies" movies={popular} viewAllLink="/popular" />
        <MovieRow title="Top Rated" movies={topRated} viewAllLink="/top-rated" />
        <MovieRow title="Upcoming Releases" movies={upcoming} viewAllLink="/upcoming" />

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass-card p-8 md:p-12 text-center"
        >
          <div className="absolute inset-0 bg-hero-glow opacity-50" />
          <div className="relative space-y-4">
            <h2 className="font-display text-2xl md:text-4xl font-bold text-white">
              Ready to find your next <span className="gradient-text">favorite film?</span>
            </h2>
            <p className="text-ink-400 max-w-xl mx-auto">
              Search through millions of movies, filter by genre and rating, and build your personal
              watchlist.
            </p>
            <Link
              to="/search"
              className="gradient-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
            >
              Start Searching
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
