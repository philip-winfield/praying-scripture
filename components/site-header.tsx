'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { navLinks, site } from '@/lib/site'
import { cn } from '@/lib/utils'
import { FacebookIcon } from './facebook-icon'

function SiteWordmark() {
  return (
    <svg
      aria-hidden="true"
      className="h-12 w-[180px]"
      viewBox="0 0 300 80"
      xmlns="http://www.w3.org/2000/svg"
    >
      <text
        x="6"
        y="62"
        fill="#1c2f57"
        fontFamily="var(--font-lora)"
        fontSize="62"
        fontWeight="500"
        letterSpacing="-5"
      >
        PS
      </text>
      <path d="M88 17v46" fill="none" stroke="#b89554" strokeLinecap="round" strokeWidth="2" />
      <text
        x="104"
        y="37"
        fill="#1c2f57"
        fontFamily="var(--font-lora)"
        fontSize="21"
        fontWeight="600"
        letterSpacing="0.4"
      >
        Praying
      </text>
      <text
        x="104"
        y="61"
        fill="#1c2f57"
        fontFamily="var(--font-lora)"
        fontSize="21"
        fontWeight="600"
        letterSpacing="0.4"
      >
        Scripture
      </text>
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-40 border-b bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={site.name} className="flex items-center">
            <SiteWordmark />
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
