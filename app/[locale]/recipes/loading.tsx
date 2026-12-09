export default function Loading() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="aspect-[3/2] animate-pulse bg-line/60" />
          <div className="space-y-2 p-4">
            <div className="h-5 w-2/3 animate-pulse rounded bg-line/60" />
            <div className="h-4 w-1/3 animate-pulse rounded bg-line/60" />
          </div>
        </div>
      ))}
    </div>
  );
}
