import { TrendingUp } from 'lucide-react';
import { CategoryPage } from './CategoryPage';

export function PopularPage() {
  return (
    <CategoryPage
      category="popular"
      title="Popular Movies"
      subtitle="The most-watched films right now"
      icon={TrendingUp}
    />
  );
}
