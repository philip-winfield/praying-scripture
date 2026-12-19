import type { Metadata } from 'next'
import { Mail } from 'lucide-react'
import { FacebookIcon } from '@/components/facebook-icon'
import { ContactForm } from '@/components/contact-form'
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
          Have a question, a prayer request or a word of encouragement? Send a message and I'll get back to you, or email{' '}
          <a
            href="mailto:mike@winfelds.co.za?subject=Praying%20Scripture"
            className="font-medium text-primary underline underline-offset-4 hover:text-primary/80"
          >
            mike@winfelds.co.za
          </a>
          .
          <br />
          <br />
          Mike Winfield
        </p>
        <a
          href={site.mailchimpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 w-56 items-center gap-2 rounded-md border bg-card px-4 text-sm font-medium text-primary hover:bg-accent"
        >
          <Mail className="size-4" aria-hidden="true" />
          Subscribe to Newsletter
        </a>
        <a
          href={site.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 w-56 items-center gap-2 rounded-md border bg-card px-4 text-sm font-medium text-primary hover:bg-accent"
        >
          <FacebookIcon className="size-4" />
          Find us on Facebook
        </a>
      </div>
      <ContactForm />
    </div>
  )
}
