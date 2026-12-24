export default function AdminDashboardLoading() {
  return (
    <div
      className="space-y-5"
      role="status"
      aria-busy="true"
      aria-label="Loading dashboard"
    >
      {/* Header skeleton */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="h-8 w-36 bg-outline/70 rounded-lg animate-pulse motion-reduce:animate-none" />
        <div className="h-9 w-36 bg-outline/70 rounded-lg animate-pulse motion-reduce:animate-none" />
      </div>

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="bg-surface border border-outline rounded-xl p-4"
          >
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="h-3.5 w-20 bg-outline/60 rounded animate-pulse motion-reduce:animate-none" />
              <div className="h-4 w-4 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
            </div>
            <div className="h-7 w-12 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
          </div>
        ))}
      </div>

      {/* Recent inquiries skeleton */}
      <div className="bg-surface border border-outline rounded-2xl overflow-hidden">
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b border-outline">
          <div className="h-5 w-36 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="divide-y divide-outline">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="px-4 sm:px-5 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-4"
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="h-3.5 w-40 max-w-[60%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                <div className="h-3 w-28 max-w-[45%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <div className="h-3 w-20 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
                <div className="h-5 w-16 bg-outline/60 rounded-full animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading dashboard…</span>
    </div>
  );
}
