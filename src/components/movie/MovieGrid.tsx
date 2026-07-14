import { motion } from 'framer-motion';
import { MovieCard } from './MovieCard';
import type { Movie } from '../../types/movie';

interface MovieGridProps {
  movies: Movie[];
  genres?: Record<number, string>;
  emptyMessage?: string;
}

export function MovieGrid({ movies, genres, emptyMessage = 'No movies found.' }: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-ink-400 text-lg font-medium">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.03 } },
      }}
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6"
    >
      {movies.map((movie, i) => (
        <MovieCard key={movie.id} movie={movie} index={i} genres={genres} />
      ))}
    </motion.div>
  );
}
