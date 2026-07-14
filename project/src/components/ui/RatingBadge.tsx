import { Star } from 'lucide-react';
import { formatRating } from '../../utils/format';

export function RatingBadge({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const isHigh = rating >= 7.5;
  const isMid = rating >= 5.5;
  const color = isHigh ? 'text-emerald-400' : isMid ? 'text-amber-400' : 'text-red-400';
  const bg = isHigh
    ? 'bg-emerald-500/10 border-emerald-500/30'
    : isMid
      ? 'bg-amber-500/10 border-amber-500/30'
      : 'bg-red-500/10 border-red-500/30';

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold ${bg} ${color}`}>
      <Star className={size === 'sm' ? 'w-3 h-3 fill-current' : 'w-4 h-4 fill-current'} />
      {formatRating(rating)}
    </span>
  );
}
