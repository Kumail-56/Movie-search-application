import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { posterUrl, getYear } from '../../utils/format';
import { RatingBadge } from '../ui/RatingBadge';
import type { Movie } from '../../types/movie';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  viewAllLink?: string;
}

export function MovieRow({ title, movies, viewAllLink }: MovieRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  if (movies.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="section-title">{title}</h2>
        <div className="flex items-center gap-2">
          {viewAllLink && (
            <Link
              to={viewAllLink}
              className="text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
            >
              View all
            </Link>
          )}
          <div className="hidden md:flex gap-1">
            <button
              onClick={() => scroll('left')}
              className="flex h-8 w-8 items-center justify-center rounded-full glass hover:bg-white/10 transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="flex h-8 w-8 items-center justify-center rounded-full glass hover:bg-white/10 transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pb-2">
        {movies.map((movie, i) => (
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.03, 0.3) }}
            className="group relative w-[150px] shrink-0 sm:w-[170px]"
          >
            <Link to={`/movie/${movie.id}`} className="block">
              <div className="glass-card overflow-hidden transition-all duration-300 group-hover:border-primary-500/40 group-hover:shadow-glow">
                <div className="relative aspect-[2/3] overflow-hidden">
                  {movie.poster_path ? (
                    <img
                      src={posterUrl(movie.poster_path, 'w342')}
                      alt={movie.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-ink-800 text-ink-600 text-xs">
                      No image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute top-2 left-2">
                    <RatingBadge rating={movie.vote_average} />
                  </div>
                </div>
                <div className="p-2.5">
                  <h3 className="text-xs font-semibold text-white line-clamp-1 group-hover:text-primary-300 transition-colors">
                    {movie.title}
                  </h3>
                  <p className="text-[11px] text-ink-400 mt-0.5">{getYear(movie.release_date)}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
