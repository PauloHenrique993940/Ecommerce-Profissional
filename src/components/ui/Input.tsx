import type { InputHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export const Input = ({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) => (
  <input
    className={cn(
      'w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-300/40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50',
      className,
    )}
    {...props}
  />
)
