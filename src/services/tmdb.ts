import axios from 'axios';
import type {
  Movie,
  MovieDetails,
  PaginatedResponse,
  Genre,
  SortOption,
} from '../types/movie';

const BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

if (!API_KEY) {
  console.warn(
    'VITE_TMDB_API_KEY is not set. Create a .env file with your TMDB API key. Get one at https://www.themoviedb.org/settings/api'
  );
}

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

client.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error?.response?.data?.status_message ||
      error?.message ||
      'An unexpected error occurred while fetching data.';
    return Promise.reject(new Error(message));
  }
);

export const tmdb = {
  async getTrending(timeWindow: 'day' | 'week' = 'week', page = 1): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get(`/trending/movie/${timeWindow}`, { params: { page } });
    return data;
  },

  async getPopular(page = 1): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get('/movie/popular', { params: { page } });
    return data;
  },

  async getTopRated(page = 1): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get('/movie/top_rated', { params: { page } });
    return data;
  },

  async getUpcoming(page = 1): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get('/movie/upcoming', { params: { page } });
    return data;
  },

  async getMovieDetails(id: number): Promise<MovieDetails> {
    const { data } = await client.get(`/movie/${id}`, {
      params: { append_to_response: 'credits,videos,similar,recommendations' },
    });
    return data;
  },

  async searchMovies(query: string, page = 1): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get('/search/movie', {
      params: { query, page, include_adult: false },
    });
    return data;
  },

  async getGenres(): Promise<Genre[]> {
    const { data } = await client.get('/genre/movie/list');
    return data.genres;
  },

  async discoverMovies(params: {
    page?: number;
    sort_by?: SortOption;
    with_genres?: string;
    'vote_average.gte'?: number;
    primary_release_year?: number;
  }): Promise<PaginatedResponse<Movie>> {
    const { data } = await client.get('/discover/movie', { params });
    return data;
  },
};
