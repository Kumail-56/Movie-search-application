import { Calendar } from 'lucide-react';
import { CategoryPage } from './CategoryPage';

export function UpcomingPage() {
  return (
    <CategoryPage
      category="upcoming"
      title="Upcoming Movies"
      subtitle="Films heading to theaters soon"
      icon={Calendar}
    />
  );
}
