import { PackageOpen } from 'lucide-react'

export const EmptyState = ({ title, description }: { title: string; description: string }) => (
  <div className="glass rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
    <PackageOpen className="mx-auto h-10 w-10 text-slate-400" />
    <h3 className="mt-3 text-lg font-semibold">{title}</h3>
    <p className="mt-1 text-sm text-slate-500">{description}</p>
  </div>
)
