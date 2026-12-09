import Link from 'next/link'
import { navLinks, site } from '@/lib/site'
import { FacebookIcon } from './facebook-icon'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-start sm:justify-between sm:px-6">
        <div className="flex max-w-sm flex-col gap-2">
          <p className="font-serif text-lg font-semibold">{site.name}</p>
          <p className="text-sm leading-relaxed text-primary-foreground/75">{site.tagline}</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Footer" className="flex gap-5 text-sm">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm hover:underline"
          >
            <FacebookIcon className="size-4" />
            Follow us on Facebook
          </a>
          <p className="text-xs text-primary-foreground/60">
            Scripture quotations are from the ESV&reg; Bible.
          </p>
        </div>
      </div>
    </footer>
  )
}
