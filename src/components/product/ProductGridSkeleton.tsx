import { Skeleton } from '@/components/ui/Skeleton'

export const ProductGridSkeleton = () => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {Array.from({ length: 8 }).map((_, index) => (
      <div key={index} className="rounded-2xl border border-slate-200 p-3 dark:border-slate-700">
        <Skeleton className="h-52" />
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-2 h-4 w-2/3" />
        <Skeleton className="mt-4 h-9 w-full" />
      </div>
    ))}
  </div>
)
