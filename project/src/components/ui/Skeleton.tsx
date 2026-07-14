export function MovieCardSkeleton() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="skeleton aspect-[2/3] w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="flex gap-2">
          <div className="skeleton h-3 w-16 rounded" />
          <div className="skeleton h-3 w-12 rounded" />
        </div>
      </div>
    </div>
  );
}

export function MovieGridSkeleton({ count = 12 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <MovieCardSkeleton key={i} />
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
      <div className="skeleton absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 space-y-4">
        <div className="skeleton h-10 w-2/3 rounded-lg" />
        <div className="skeleton h-5 w-1/3 rounded" />
        <div className="skeleton h-20 w-full max-w-2xl rounded" />
        <div className="flex gap-3">
          <div className="skeleton h-12 w-36 rounded-xl" />
          <div className="skeleton h-12 w-36 rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export function DetailsSkeleton() {
  return (
    <div className="space-y-8">
      <div className="skeleton h-[50vh] w-full rounded-3xl" />
      <div className="grid md:grid-cols-[300px_1fr] gap-8">
        <div className="skeleton aspect-[2/3] rounded-2xl" />
        <div className="space-y-4">
          <div className="skeleton h-10 w-3/4 rounded-lg" />
          <div className="skeleton h-5 w-1/2 rounded" />
          <div className="skeleton h-32 w-full rounded" />
          <div className="flex gap-3">
            <div className="skeleton h-10 w-28 rounded-xl" />
            <div className="skeleton h-10 w-28 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
