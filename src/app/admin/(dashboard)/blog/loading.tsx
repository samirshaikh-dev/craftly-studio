export default function AdminBlogLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading blog posts"
    >
      {/* Header skeleton */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
        <div className="h-8 w-44 bg-outline/70 rounded-lg animate-pulse motion-reduce:animate-none" />
        <div className="h-9 w-32 bg-outline/70 rounded-lg animate-pulse motion-reduce:animate-none" />
      </div>

      {/* Filter pills skeleton */}
      <div className="flex items-center gap-2 mb-6">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-9 w-24 bg-outline/60 rounded-lg animate-pulse motion-reduce:animate-none"
          />
        ))}
      </div>

      {/* Table skeleton */}
      <div className="bg-surface border border-outline rounded-2xl overflow-hidden">
        <div className="border-b border-outline px-6 py-4 flex items-center justify-between gap-4">
          <div className="h-3.5 w-24 bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
          <div className="h-3.5 w-20 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden md:block" />
          <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none hidden lg:block" />
          <div className="h-3.5 w-16 bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
        </div>
        <div className="divide-y divide-outline">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="px-6 py-4 flex items-center justify-between gap-4">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="h-4 w-56 max-w-[65%] bg-outline/70 rounded animate-pulse motion-reduce:animate-none" />
                <div className="h-3 w-72 max-w-[80%] bg-outline/50 rounded animate-pulse motion-reduce:animate-none" />
              </div>
              <div className="h-6 w-20 bg-outline/60 rounded-full animate-pulse motion-reduce:animate-none shrink-0" />
              <div className="flex items-center gap-2 shrink-0">
                <div className="h-9 w-9 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
                <div className="h-9 w-9 bg-outline/50 rounded-lg animate-pulse motion-reduce:animate-none" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading blog posts…</span>
    </div>
  );
}
