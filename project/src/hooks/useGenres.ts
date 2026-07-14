import { useEffect, useState } from 'react';
import { tmdb } from '../services/tmdb';
import type { Genre } from '../types/movie';

export function useGenres() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [genreMap, setGenreMap] = useState<Record<number, string>>({});

  useEffect(() => {
    let active = true;
    tmdb
      .getGenres()
      .then((data) => {
        if (!active) return;
        setGenres(data);
        const map: Record<number, string> = {};
        data.forEach((g) => (map[g.id] = g.name));
        setGenreMap(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return { genres, genreMap };
}
