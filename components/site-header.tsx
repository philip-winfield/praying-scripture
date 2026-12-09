'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { FacebookIcon } from './facebook-icon'

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-semibold text-primary">
            {site.name}
          </Link>
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-9 items-center justify-center rounded-full text-primary hover:bg-accent sm:hidden"
          >
            <FacebookIcon className="size-5" />
            <span className="sr-only">Visit our Facebook page</span>
          </a>
        </div>
        <nav aria-label="Main" className="flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex-1 rounded-md px-4 py-2 text-center text-sm font-medium transition-colors sm:flex-none',
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-accent hover:text-accent-foreground',
                )}
              >
                {link.label}
              </Link>
            )
          })}
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 hidden size-9 items-center justify-center rounded-full text-primary hover:bg-accent sm:flex"
          >
            <FacebookIcon className="size-5" />
            <span className="sr-only">Visit our Facebook page</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
