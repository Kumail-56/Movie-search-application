import { Flame } from 'lucide-react';
import { CategoryPage } from './CategoryPage';

export function TrendingPage() {
  return (
    <CategoryPage
      category="trending"
      title="Trending Movies"
      subtitle="What everyone's watching this week"
      icon={Flame}
    />
  );
}
