export function AssetDetailsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-muted h-9 w-24 animate-pulse rounded-md" />
      <div className="bg-muted h-44 animate-pulse rounded-3xl" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-muted h-20 animate-pulse rounded-2xl" />
        ))}
      </div>
      <div className="bg-muted h-40 animate-pulse rounded-2xl" />
      <div className="bg-muted h-48 animate-pulse rounded-2xl" />
    </div>
  )
}