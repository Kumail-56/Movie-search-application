import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Heart, Flame, TrendingUp, Star, Calendar, Home, Menu, X, Clock,
} from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { tmdb } from '../../services/tmdb';
import { posterUrl, getYear } from '../../utils/format';
import { getSearchHistory, addSearchTerm, removeSearchTerm } from '../../utils/storage';
import { useDebounce } from '../../hooks/useDebounce';
import type { Movie } from '../../types/movie';

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/trending', label: 'Trending', icon: Flame },
  { to: '/popular', label: 'Popular', icon: TrendingUp },
  { to: '/top-rated', label: 'Top Rated', icon: Star },
  { to: '/upcoming', label: 'Upcoming', icon: Calendar },
];

export function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { count } = useFavorites();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Movie[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    setSearchHistory(getSearchHistory());
  }, []);

  useEffect(() => {
    const q = debouncedQuery.trim();
    if (q.length < 2) {
      setSuggestions([]);
      setLoadingSuggestions(false);
      return;
    }
    setLoadingSuggestions(true);
    let active = true;
    tmdb
      .searchMovies(q, 1)
      .then((res) => {
        if (active) setSuggestions(res.results.slice(0, 6));
      })
      .catch(() => {
        if (active) setSuggestions([]);
      })
      .finally(() => {
        if (active) setLoadingSuggestions(false);
      });
    return () => {
      active = false;
    };
  }, [debouncedQuery]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
        setShowHistory(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const submitSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    addSearchTerm(trimmed);
    setSearchHistory(getSearchHistory());
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
    setQuery('');
  };

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitSearch(query);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-glow">
              <FilmIcon />
            </div>
            <span className="font-display text-xl font-bold gradient-text hidden sm:block">CineVerse</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active ? 'text-white' : 'text-ink-400 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-lg bg-white/10 border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div ref={searchRef} className="relative">
              <form onSubmit={onSearchSubmit} className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-500 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                    setShowHistory(!e.target.value);
                  }}
                  onFocus={() => {
                    setSearchOpen(true);
                    if (!query) setShowHistory(true);
                  }}
                  placeholder="Search movies..."
                  className="w-40 sm:w-64 pl-9 pr-3 py-2 text-sm rounded-xl glass border border-white/10 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all text-white placeholder:text-ink-500"
                />
              </form>

              <AnimatePresence>
                {searchOpen &&
                  (suggestions.length > 0 ||
                    loadingSuggestions ||
                    (showHistory && searchHistory.length > 0)) && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full mt-2 w-full sm:w-96 right-0 glass-card p-2 shadow-soft overflow-hidden"
                    >
                      {showHistory && !query && searchHistory.length > 0 && (
                        <div className="mb-2">
                          <p className="px-2 py-1 text-xs font-semibold text-ink-500 uppercase tracking-wider flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Recent searches
                          </p>
                          {searchHistory.map((term) => (
                            <div key={term} className="flex items-center group">
                              <button
                                onClick={() => submitSearch(term)}
                                className="flex-1 text-left px-2 py-1.5 text-sm text-ink-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                              >
                                {term}
                              </button>
                              <button
                                onClick={() => {
                                  removeSearchTerm(term);
                                  setSearchHistory(getSearchHistory());
                                }}
                                className="opacity-0 group-hover:opacity-100 p-1 text-ink-500 hover:text-red-400 transition-all"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      {loadingSuggestions && (
                        <div className="px-3 py-4 text-center text-sm text-ink-500">Searching...</div>
                      )}

                      {!loadingSuggestions && suggestions.length > 0 && (
                        <div className="space-y-1">
                          {suggestions.map((movie) => (
                            <Link
                              key={movie.id}
                              to={`/movie/${movie.id}`}
                              onClick={() => setSearchOpen(false)}
                              className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors group"
                            >
                              {movie.poster_path ? (
                                <img
                                  src={posterUrl(movie.poster_path, 'w92')}
                                  alt={movie.title}
                                  className="w-10 h-14 object-cover rounded-md shrink-0"
                                />
                              ) : (
                                <div className="w-10 h-14 bg-ink-800 rounded-md shrink-0" />
                              )}
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-white truncate group-hover:text-primary-300 transition-colors">
                                  {movie.title}
                                </p>
                                <p className="text-xs text-ink-500">{getYear(movie.release_date)}</p>
                              </div>
                            </Link>
                          ))}
                          <button
                            onClick={() => submitSearch(query)}
                            className="w-full text-center py-2 text-sm font-medium text-primary-400 hover:text-primary-300 border-t border-white/5 mt-1"
                          >
                            See all results for "{query}"
                          </button>
                        </div>
                      )}
                    </motion.div>
                  )}
              </AnimatePresence>
            </div>

            <Link
              to="/favorites"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl glass hover:bg-white/10 transition-colors"
              aria-label="Favorites"
            >
              <Heart className="w-4 h-4 text-white" />
              {count > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-xl glass hover:bg-white/10 transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-3 space-y-1">
                {NAV_LINKS.map((link) => {
                  const active = location.pathname === link.to;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                        active
                          ? 'bg-white/10 text-white'
                          : 'text-ink-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}

function FilmIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
      <path d="M4 4h16a1 1 0 011 1v14a1 1 0 01-1 1H4a1 1 0 01-1-1V5a1 1 0 011-1zm2 2v3h3V6H6zm5 0v3h3V6h-3zm5 0v3h2V6h-2zM6 10v3h3v-3H6zm5 0v3h3v-3h-3zm5 0v3h2v-3h-2zM6 15v3h3v-3H6zm5 0v3h3v-3h-3zm5 0v3h2v-3h-2z" />
    </svg>
  );
}
