'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type FormStatus = 'idle' | 'success' | 'error'

const formEndpoint =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT ??
  'https://formspree.io/f/mbgyyaaa'

const fieldClass =
  'w-full rounded-md border border-input bg-card px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)

  if (status === 'success') {
    return (
      <div role="status" className="rounded-xl border bg-card p-6 text-center">
        <p className="font-serif text-xl font-semibold text-primary">Message sent</p>
        <p className="mt-2 text-muted-foreground">{message}</p>
      </div>
    )
  }

  return (
    <form
      action={formEndpoint}
      method="POST"
      onSubmit={async (event) => {
        event.preventDefault()
        setPending(true)
        setStatus('idle')

        try {
          const response = await fetch(formEndpoint, {
            method: 'POST',
            body: new FormData(event.currentTarget),
            headers: { Accept: 'application/json' },
          })

          if (!response.ok) {
            throw new Error('Submission failed')
          }

          setStatus('success')
          setMessage('Thank you. Your message has been sent.')
        } catch {
          setStatus('error')
          setMessage('Something went wrong sending your message. Please try again.')
        } finally {
          setPending(false)
        }
      }}
      className="flex flex-col gap-5 rounded-xl border bg-card p-6 shadow-sm md:p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-sm font-medium text-foreground">Name</label>
        <input id="name" name="name" required maxLength={100} autoComplete="name" className={fieldClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={fieldClass} />
      </div>
      <div className="flex flex-col gap-2">
        <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
        <textarea id="message" name="message" required minLength={5} maxLength={5000} rows={6} className={cn(fieldClass, 'resize-y')} />
      </div>
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {status === 'error' && (
        <p role="alert" className="text-sm text-destructive">{message}</p>
      )}
      <Button type="submit" size="lg" disabled={pending} className="self-start">
        {pending ? 'Sending...' : 'Send message'}
      </Button>
    </form>
  )
}
