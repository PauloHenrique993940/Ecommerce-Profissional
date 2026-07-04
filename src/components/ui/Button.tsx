import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => (
  <button
    className={cn(
      'rounded-lg px-4 py-2 text-sm font-semibold transition-all disabled:cursor-not-allowed disabled:opacity-50',
      variant === 'primary' && 'bg-[#ffd814] text-slate-950 hover:bg-[#f7ca00]',
      variant === 'secondary' &&
        'border border-slate-300 bg-white text-slate-900 hover:bg-slate-100',
      variant === 'ghost' && 'text-slate-700 hover:bg-slate-100',
      className,
    )}
    {...props}
  />
)
