import { lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import { HistoryProvider } from './context/HistoryContext';
import { Layout } from './components/layout/Layout';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const MovieDetailsPage = lazy(() =>
  import('./pages/MovieDetailsPage').then((m) => ({ default: m.MovieDetailsPage }))
);
const TrendingPage = lazy(() =>
  import('./pages/TrendingPage').then((m) => ({ default: m.TrendingPage }))
);
const PopularPage = lazy(() => import('./pages/PopularPage').then((m) => ({ default: m.PopularPage })));
const TopRatedPage = lazy(() =>
  import('./pages/TopRatedPage').then((m) => ({ default: m.TopRatedPage }))
);
const UpcomingPage = lazy(() =>
  import('./pages/UpcomingPage').then((m) => ({ default: m.UpcomingPage }))
);
const SearchPage = lazy(() => import('./pages/SearchPage').then((m) => ({ default: m.SearchPage })));
const FavoritesPage = lazy(() =>
  import('./pages/FavoritesPage').then((m) => ({ default: m.FavoritesPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function App() {
  return (
    <FavoritesProvider>
      <HistoryProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/movie/:id" element={<MovieDetailsPage />} />
              <Route path="/trending" element={<TrendingPage />} />
              <Route path="/popular" element={<PopularPage />} />
              <Route path="/top-rated" element={<TopRatedPage />} />
              <Route path="/upcoming" element={<UpcomingPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </HistoryProvider>
    </FavoritesProvider>
  );
}

export default App;
