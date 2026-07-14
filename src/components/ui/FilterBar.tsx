import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Genre, SortOption } from '../../types/movie';

interface FilterBarProps {
  genres: Genre[];
  selectedGenres: number[];
  onGenreToggle: (id: number) => void;
  minRating: number;
  onRatingChange: (v: number) => void;
  year: string;
  onYearChange: (v: string) => void;
  sort: SortOption;
  onSortChange: (v: SortOption) => void;
  onClear: () => void;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popularity.desc', label: 'Popularity' },
  { value: 'vote_average.desc', label: 'Rating' },
  { value: 'primary_release_date.desc', label: 'Release Date' },
];

const YEARS = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i);

export function FilterBar({
  genres,
  selectedGenres,
  onGenreToggle,
  minRating,
  onRatingChange,
  year,
  onYearChange,
  sort,
  onSortChange,
  onClear,
}: FilterBarProps) {
  const hasFilters =
    selectedGenres.length > 0 || minRating > 0 || year !== '' || sort !== 'popularity.desc';

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-4 md:p-5 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
          <SlidersHorizontal className="w-4 h-4 text-primary-400" />
          Filters & Sort
        </h3>
        {hasFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-xs text-ink-400 hover:text-red-400 transition-colors"
          >
            <X className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label className="block text-xs font-medium text-ink-400 mb-1.5">Sort by</label>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full rounded-lg bg-ink-800/60 border border-white/10 px-3 py-2 text-sm text-white focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-ink-900">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-400 mb-1.5">
            Min Rating: <span className="text-amber-400 font-semibold">{minRating.toFixed(1)}</span>
          </label>
          <input
            type="range"
            min={0}
            max={9}
            step={0.5}
            value={minRating}
            onChange={(e) => onRatingChange(parseFloat(e.target.value))}
            className="w-full accent-primary-500 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-ink-400 mb-1.5">Release Year</label>
          <select
            value={year}
            onChange={(e) => onYearChange(e.target.value)}
            className="w-full rounded-lg bg-ink-800/60 border border-white/10 px-3 py-2 text-sm text-white focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          >
            <option value="" className="bg-ink-900">Any year</option>
            {YEARS.map((y) => (
              <option key={y} value={y.toString()} className="bg-ink-900">
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-ink-400 mb-2">Genres</label>
        <div className="flex flex-wrap gap-2">
          {genres.map((genre) => {
            const active = selectedGenres.includes(genre.id);
            return (
              <button
                key={genre.id}
                onClick={() => onGenreToggle(genre.id)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-glow'
                    : 'bg-white/5 text-ink-300 border border-white/10 hover:bg-white/10 hover:text-white'
                }`}
              >
                {genre.name}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
