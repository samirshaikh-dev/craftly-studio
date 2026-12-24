export default function AdminInquiriesLoading() {
  return (
    <div
      className="space-y-6"
      role="status"
      aria-busy="true"
      aria-label="Loading inquiries"
    >
      {/* Header skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-outline/70 rounded-lg animate-pulse motion-reduce:animate-none" />
          <div className="h-4 w-72 max-w-full bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="h-9 w-24 bg-outline/60 rounded-xl animate-pulse motion-reduce:animate-none" />
      </div>

      {/* Filters + search skeleton */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-surface border border-outline rounded-2xl p-4">
        <div className="flex flex-wrap items-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-7 w-20 bg-outline/60 rounded-xl animate-pulse motion-reduce:animate-none"
            />
          ))}
        </div>
        <div className="h-9 w-60 max-w-full bg-outline/50 rounded-xl animate-pulse motion-reduce:animate-none" />
      </div>

      {/* Table skeleton */}
      <div className="bg-surface border border-outline rounded-2xl overflow-hidden shadow-sm">
        <div className="border-b border-outline bg-white/50 px-6 py-4 flex items-center justify-between gap-4">
          <div className="h-3.5 w-32 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-24 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden md:block" />
          <div className="h-3.5 w-28 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden lg:block" />
          <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="divide-y divide-outline">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="h-4 w-44 max-w-[60%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                <div className="h-3 w-52 max-w-[75%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="h-6 w-24 bg-outline/60 rounded-lg animate-pulse motion-reduce:animate-none shrink-0" />
              <div className="h-7 w-16 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none shrink-0" />
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading inquiries…</span>
    </div>
  );
}
