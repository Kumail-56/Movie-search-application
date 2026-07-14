import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  Star,
  Calendar,
  Clock,
  Globe,
  DollarSign,
  TrendingUp,
  Play,
  ExternalLink,
  Building2,
  Clapperboard,
  User,
} from 'lucide-react';
import { tmdb } from '../services/tmdb';
import { useAsync } from '../hooks/useAsync';
import { useFavorites } from '../context/FavoritesContext';
import { useHistory } from '../context/HistoryContext';
import {
  backdropUrl,
  posterUrl,
  profileUrl,
  logoUrl,
  formatRuntime,
  formatCurrency,
  getYear,
  formatRating,
  getLanguageName,
} from '../utils/format';
import { DetailsSkeleton } from '../components/ui/Skeleton';
import { ErrorState } from '../components/ui/States';
import { MovieRow } from '../components/movie/MovieRow';
import { GenreBadge } from '../components/ui/GenreBadge';
import type { MovieDetails } from '../types/movie';

export function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const movieId = Number(id);
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addViewed } = useHistory();
  const [trailerOpen, setTrailerOpen] = useState(false);

  const { data: movie, loading, error, reload } = useAsync<MovieDetails>(async () => {
    return tmdb.getMovieDetails(movieId);
  }, [movieId]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [movieId]);

  useEffect(() => {
    if (movie) {
      document.title = `${movie.title} — CineVerse`;
      addViewed({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
        viewed_at: Date.now(),
      });
    }
    return () => {
      document.title = 'CineVerse — Discover Movies';
    };
  }, [movie, addViewed]);

  if (loading)
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <DetailsSkeleton />
      </div>
    );
  if (error || !movie)
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <ErrorState message={error || 'Movie not found.'} onRetry={reload} />
      </div>
    );

  const fav = isFavorite(movie.id);
  const director = movie.credits?.crew.find((c) => c.job === 'Director');
  const trailer =
    movie.videos?.results.find(
      (v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official
    ) || movie.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer');
  const cast = movie.credits?.cast.slice(0, 12) || [];
  const similar = movie.similar?.results.filter((m) => m.poster_path).slice(0, 20) || [];
  const recommendations =
    movie.recommendations?.results.filter((m) => m.poster_path).slice(0, 20) || [];

  return (
    <div className="space-y-12 pb-12">
      <div className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
        {movie.backdrop_path && (
          <img
            src={backdropUrl(movie.backdrop_path, 'w1280')}
            alt={movie.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/80 to-ink-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950/80 to-transparent" />

        <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-end pb-6">
          <button
            onClick={() => window.history.back()}
            className="absolute top-4 left-4 sm:left-6 lg:left-8 inline-flex items-center gap-2 px-3 py-2 rounded-lg glass hover:bg-white/10 transition-colors text-sm text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] -mt-32 md:-mt-40 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto md:mx-0 w-full max-w-[280px] md:max-w-none"
          >
            <div className="glass-card overflow-hidden shadow-soft">
              {movie.poster_path ? (
                <img
                  src={posterUrl(movie.poster_path, 'w500')}
                  alt={movie.title}
                  className="w-full aspect-[2/3] object-cover"
                />
              ) : (
                <div className="aspect-[2/3] bg-ink-800" />
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-5"
          >
            <div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight text-balance">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-primary-300 italic mt-2 text-sm md:text-base">"{movie.tagline}"</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1 text-sm font-semibold text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                {formatRating(movie.vote_average)}
                <span className="text-amber-500/70 font-normal">/ 10</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-300">
                <Calendar className="w-4 h-4 text-primary-400" />
                {getYear(movie.release_date)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-300">
                <Clock className="w-4 h-4 text-primary-400" />
                {formatRuntime(movie.runtime)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-ink-300">
                <Globe className="w-4 h-4 text-primary-400" />
                {getLanguageName(movie.original_language)}
              </span>
              <span className="text-sm text-ink-500">{movie.vote_count?.toLocaleString()} votes</span>
            </div>

            {movie.genres && movie.genres.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <GenreBadge key={g.id} name={g.name} />
                ))}
              </div>
            )}

            <div>
              <h3 className="text-sm font-semibold text-ink-400 uppercase tracking-wider mb-2">
                Overview
              </h3>
              <p className="text-ink-200 leading-relaxed">
                {movie.overview || 'No overview available.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {trailer && (
                <button
                  onClick={() => setTrailerOpen(true)}
                  className="gradient-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Watch Trailer
                </button>
              )}
              <button
                onClick={() =>
                  toggleFavorite({
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    release_date: movie.release_date,
                    vote_average: movie.vote_average,
                    added_at: Date.now(),
                  })
                }
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  fav
                    ? 'bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30'
                    : 'glass hover:bg-white/10 text-white'
                }`}
              >
                <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
                {fav ? 'In Favorites' : 'Add to Favorites'}
              </button>
              {movie.imdb_id && (
                <a
                  href={`https://www.imdb.com/title/${movie.imdb_id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass hover:bg-white/10 text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  IMDb
                </a>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <StatCard icon={DollarSign} label="Budget" value={formatCurrency(movie.budget)} />
              <StatCard icon={TrendingUp} label="Revenue" value={formatCurrency(movie.revenue)} />
              <StatCard icon={Clapperboard} label="Status" value={movie.status || '—'} />
              <StatCard icon={User} label="Director" value={director?.name || '—'} />
            </div>
          </motion.div>
        </div>

        {cast.length > 0 && (
          <section className="mt-12">
            <h2 className="section-title mb-5">Top Cast</h2>
            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
              {cast.map((member) => (
                <div key={member.id} className="w-[120px] shrink-0 text-center group">
                  <div className="aspect-square overflow-hidden rounded-2xl glass-card mb-2">
                    {member.profile_path ? (
                      <img
                        src={profileUrl(member.profile_path, 'w185')}
                        alt={member.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-ink-800">
                        <User className="w-8 h-8 text-ink-600" />
                      </div>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-white line-clamp-2">{member.name}</p>
                  <p className="text-[11px] text-ink-500 line-clamp-1 mt-0.5">{member.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {movie.production_companies && movie.production_companies.length > 0 && (
          <section className="mt-12">
            <h2 className="section-title mb-5 flex items-center gap-2">
              <Building2 className="w-6 h-6 text-primary-400" />
              Production
            </h2>
            <div className="flex flex-wrap gap-4">
              {movie.production_companies
                .filter((c) => c.logo_path)
                .slice(0, 8)
                .map((company) => (
                  <div
                    key={company.id}
                    className="glass-card px-5 py-4 flex items-center gap-3 min-w-[180px]"
                  >
                    <img
                      src={logoUrl(company.logo_path, 'w92')}
                      alt={company.name}
                      className="h-8 w-auto object-contain brightness-0 invert opacity-80"
                    />
                    <div>
                      <p className="text-sm font-medium text-white">{company.name}</p>
                      {company.origin_country && (
                        <p className="text-xs text-ink-500">{company.origin_country}</p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {similar.length > 0 && (
          <div className="mt-12">
            <MovieRow title="Similar Movies" movies={similar} />
          </div>
        )}
        {recommendations.length > 0 && (
          <div className="mt-12">
            <MovieRow title="Recommended for You" movies={recommendations} />
          </div>
        )}
      </div>

      <AnimatePresence>
        {trailerOpen && trailer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTrailerOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1`}
                title={trailer.name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
              <button
                onClick={() => setTrailerOpen(false)}
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="glass-card p-3">
      <div className="flex items-center gap-1.5 text-xs text-ink-500 mb-1">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </div>
      <p className="text-sm font-semibold text-white truncate">{value}</p>
    </div>
  );
}
