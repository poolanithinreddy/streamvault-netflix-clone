export function CardSkeleton() {
  return <div className="aspect-[2/3] w-full animate-pulse rounded-md bg-white/10" />
}

export function RowSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
      {Array.from({ length: count }).map((_, index) => <CardSkeleton key={index} />)}
    </div>
  )
}
