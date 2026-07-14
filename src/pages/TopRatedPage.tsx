import { Star } from 'lucide-react';
import { CategoryPage } from './CategoryPage';

export function TopRatedPage() {
  return (
    <CategoryPage
      category="top_rated"
      title="Top Rated Movies"
      subtitle="The highest-rated films of all time"
      icon={Star}
    />
  );
}
