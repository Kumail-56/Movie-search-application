import { Link } from 'react-router-dom';
import { Film, Github, Twitter, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2 space-y-3">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500">
                <Film className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold gradient-text">CineVerse</span>
            </Link>
            <p className="text-sm text-ink-400 max-w-md">
              Discover, search, and explore the world of cinema. Powered by The Movie Database (TMDB),
              built with React, TypeScript, and a love for film.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Explore</h4>
            <ul className="space-y-2 text-sm text-ink-400">
              <li><Link to="/trending" className="hover:text-primary-300 transition-colors">Trending</Link></li>
              <li><Link to="/popular" className="hover:text-primary-300 transition-colors">Popular</Link></li>
              <li><Link to="/top-rated" className="hover:text-primary-300 transition-colors">Top Rated</Link></li>
              <li><Link to="/upcoming" className="hover:text-primary-300 transition-colors">Upcoming</Link></li>
              <li><Link to="/favorites" className="hover:text-primary-300 transition-colors">Favorites</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg glass hover:bg-white/10 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg glass hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-ink-500">
          <p>© {new Date().getFullYear()} CineVerse. For educational purposes only.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" /> using TMDB API
          </p>
        </div>
      </div>
    </footer>
  );
}
