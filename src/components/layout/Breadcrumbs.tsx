import { ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export const Breadcrumbs = () => {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  if (segments.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link to="/" className="hover:text-stone-950 dark:hover:text-amber-200">
            Home
          </Link>
        </li>
        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join('/')}`
          return (
            <li key={href} className="flex items-center gap-1">
              <ChevronRight className="h-3 w-3" />
              <Link to={href} className="capitalize hover:text-stone-950 dark:hover:text-amber-200">
                {segment.replace('-', ' ')}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
