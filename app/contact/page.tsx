import type { Metadata } from 'next'
import { FacebookIcon } from '@/components/facebook-icon'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Send us a message or a prayer request.',
}

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1fr_1.4fr] md:py-16">
      <div className="flex flex-col gap-4">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Contact</h1>
        <p className="leading-relaxed text-muted-foreground">
          Have a question, a prayer request or a word of encouragement? Send a message and we will get back to you.
        </p>
        <a
          href={site.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-2 self-start rounded-md border bg-card px-4 py-2.5 text-sm font-medium text-primary hover:bg-accent"
        >
          <FacebookIcon className="size-4" />
          Find us on Facebook
        </a>
      </div>
      {/* TODO: Re-enable the contact form after connecting a static-host-compatible form service. */}
      <p className="rounded-xl border bg-card p-6 text-muted-foreground">
        The contact form is temporarily unavailable. Please contact us on Facebook.
      </p>
    </div>
  )
}
