import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Star, Calendar, Info } from 'lucide-react';
import { backdropUrl, getYear, formatRating } from '../../utils/format';
import type { Movie } from '../../types/movie';

export function Hero({ movie }: { movie: Movie }) {
  return (
    <section className="relative h-[70vh] min-h-[480px] w-full overflow-hidden">
      {movie.backdrop_path && (
        <img
          src={backdropUrl(movie.backdrop_path, 'w1280')}
          alt={movie.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/90 via-ink-950/40 to-transparent" />

      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-end pb-12 md:pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-2xl space-y-4"
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-500/20 border border-primary-500/40 px-3 py-1 text-xs font-semibold text-primary-300">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 px-3 py-1 text-xs font-semibold text-amber-300">
              <Star className="w-3 h-3 fill-current" />
              {formatRating(movie.vote_average)}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-white tracking-tight text-balance">
            {movie.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-ink-300">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {getYear(movie.release_date)}
            </span>
            <span className="text-ink-600">•</span>
            <span>{movie.vote_count?.toLocaleString()} votes</span>
          </div>

          <p className="text-ink-300 text-base md:text-lg leading-relaxed line-clamp-3 max-w-xl">
            {movie.overview || 'No description available.'}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to={`/movie/${movie.id}`}
              className="gradient-btn inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm"
            >
              <Play className="w-4 h-4 fill-current" />
              View Details
            </Link>
            <Link
              to="/trending"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass hover:bg-white/10 transition-colors text-white"
            >
              <Info className="w-4 h-4" />
              Browse Trending
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
