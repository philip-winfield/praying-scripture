import Link from 'next/link'
import { cn } from '@/lib/utils'

const views = [
  { value: 'book', label: 'By book', href: '/prayers' },
  { value: 'latest', label: 'Latest', href: '/prayers/latest' },
] as const

export function PrayersViewTabs({ activeView }: { activeView: 'book' | 'latest' }) {
  return (
    <nav aria-label="Sort prayers" className="mb-8">
      <ul className="inline-flex rounded-full border bg-card p-1">
        {views.map((option) => {
          const isActive = option.value === activeView
          return (
            <li key={option.value}>
              <Link
                href={option.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'block rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-accent',
                )}
              >
                {option.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
