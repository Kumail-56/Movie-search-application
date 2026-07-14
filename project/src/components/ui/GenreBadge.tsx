export function GenreBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-primary-500/30 bg-primary-500/10 px-2.5 py-0.5 text-xs font-medium text-primary-300">
      {name}
    </span>
  );
}
