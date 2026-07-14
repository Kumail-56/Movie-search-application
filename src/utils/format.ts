const IMAGE_BASE = import.meta.env.VITE_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p';

export function posterUrl(
  path: string | null,
  size: 'w92' | 'w154' | 'w185' | 'w342' | 'w500' | 'w780' | 'original' = 'w500'
): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function backdropUrl(
  path: string | null,
  size: 'w300' | 'w780' | 'w1280' | 'original' = 'w1280'
): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function profileUrl(
  path: string | null,
  size: 'w45' | 'w185' | 'h632' | 'original' = 'w185'
): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function logoUrl(
  path: string | null,
  size: 'w45' | 'w92' | 'w154' | 'w185' | 'w300' | 'w500' = 'w300'
): string {
  if (!path) return '';
  return `${IMAGE_BASE}/${size}${path}`;
}

export function getYear(dateString?: string): string {
  if (!dateString) return '—';
  return new Date(dateString).getFullYear().toString();
}

export function formatRuntime(minutes?: number): string {
  if (!minutes) return '—';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function formatCurrency(amount?: number): string {
  if (!amount || amount === 0) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatRating(rating?: number): string {
  if (!rating) return '0.0';
  return rating.toFixed(1);
}

export function getLanguageName(code?: string): string {
  if (!code) return '—';
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' }).of(code) || code.toUpperCase();
  } catch {
    return code.toUpperCase();
  }
}
