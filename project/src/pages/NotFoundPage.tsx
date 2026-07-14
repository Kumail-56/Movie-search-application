import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Search, Film } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center space-y-6 max-w-md"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 border border-primary-500/30"
        >
          <Film className="w-12 h-12 text-primary-400" />
        </motion.div>

        <div className="space-y-2">
          <h1 className="font-display text-7xl md:text-8xl font-bold gradient-text">404</h1>
          <h2 className="text-xl font-semibold text-white">Page Not Found</h2>
          <p className="text-ink-400 text-sm">
            The page you're looking for seems to have been cut from the final edit. Let's get you back
            to the main feature.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          <Link
            to="/"
            className="gradient-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            to="/search"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold glass hover:bg-white/10 text-white transition-colors"
          >
            <Search className="w-4 h-4" />
            Search Movies
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
