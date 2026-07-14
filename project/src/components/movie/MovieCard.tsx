import { memo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Star, Calendar, Clock, Globe, Film } from 'lucide-react';
import {
  posterUrl,
  getYear,
  formatRuntime,
  getLanguageName,
  formatRating,
} from '../../utils/format';
import { useFavorites } from '../../context/FavoritesContext';
import type { Movie } from '../../types/movie';
import { RatingBadge } from '../ui/RatingBadge';

interface MovieCardProps {
  movie: Movie;
  index?: number;
  genres?: Record<number, string>;
}

function MovieCardBase({ movie, index = 0, genres }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(movie.id);

  const handleFav = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite({
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      added_at: Date.now(),
    });
  };

  const genreNames = movie.genres
    ? movie.genres.map((g) => g.name)
    : ((movie.genre_ids || []).map((id) => genres?.[id]).filter(Boolean) as string[]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.4), ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group relative"
    >
      <Link to={`/movie/${movie.id}`} className="block">
        <div className="glass-card overflow-hidden transition-all duration-300 group-hover:border-primary-500/40 group-hover:shadow-glow">
          <div className="relative aspect-[2/3] overflow-hidden">
            {movie.poster_path ? (
              <img
                src={posterUrl(movie.poster_path, 'w342')}
                srcSet={`${posterUrl(movie.poster_path, 'w185')} 185w, ${posterUrl(movie.poster_path, 'w342')} 342w, ${posterUrl(movie.poster_path, 'w500')} 500w`}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                alt={movie.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-ink-800">
                <Film className="w-10 h-10 text-ink-600" />
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80" />

            <button
              onClick={handleFav}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              className={`absolute top-2.5 right-2.5 z-10 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
                fav
                  ? 'bg-red-500/90 text-white shadow-lg shadow-red-500/30'
                  : 'bg-black/40 text-white/70 hover:bg-black/60 hover:text-red-400'
              }`}
            >
              <Heart className={`w-4 h-4 ${fav ? 'fill-current' : ''}`} />
            </button>

            <div className="absolute top-2.5 left-2.5">
              <RatingBadge rating={movie.vote_average} />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
              <div className="flex flex-wrap gap-1.5">
                {genreNames.slice(0, 2).map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-white/20 bg-black/40 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-3 space-y-2">
            <h3 className="font-semibold text-white text-sm leading-snug line-clamp-2 group-hover:text-primary-300 transition-colors">
              {movie.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-400">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {getYear(movie.release_date)}
              </span>
              {movie.runtime ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {formatRuntime(movie.runtime)}
                </span>
              ) : null}
              {movie.original_language ? (
                <span className="inline-flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  {getLanguageName(movie.original_language)}
                </span>
              ) : null}
            </div>
            <div className="flex items-center gap-1 text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-amber-400">{formatRating(movie.vote_average)}</span>
              <span className="text-ink-500">· {movie.vote_count?.toLocaleString() ?? 0} votes</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export const MovieCard = memo(MovieCardBase);
