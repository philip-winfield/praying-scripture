'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { BookOpen, ExternalLink, X } from 'lucide-react'
import { esvWebUrl, SCRIPTURE_REFERENCE } from '@/lib/bible'

type PassageResponse = { reference: string; text: string } | { error: string }

const fetcher = async (url: string): Promise<PassageResponse> => {
  const res = await fetch(url)
  return res.json()
}

function Passage({ reference, onClose }: { reference: string; onClose: () => void }) {
  const { data, isLoading } = useSWR(
    `/api/scripture?q=${encodeURIComponent(reference)}`,
    fetcher,
    { revalidateOnFocus: false },
  )

  return (
    <aside
      aria-label={`Scripture: ${reference}`}
      className="my-4 rounded-lg border-l-4 border-primary bg-accent/60 p-4 not-italic"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className="font-serif font-semibold text-primary">{reference} (ESV)</p>
        <button
          type="button"
          onClick={onClose}
          className="flex size-8 items-center justify-center rounded-full text-primary hover:bg-card"
        >
          <X className="size-4" aria-hidden="true" />
          <span className="sr-only">Close passage</span>
        </button>
      </div>
      {isLoading && <p className="text-sm text-muted-foreground">Loading passage...</p>}
      {data && 'text' in data && (
        <p className="whitespace-pre-line font-serif leading-relaxed text-foreground">{data.text}</p>
      )}
      {data && 'error' in data && (
        <p className="text-sm text-muted-foreground">
          The passage could not be loaded here. You can read it on ESV.org instead.
        </p>
      )}
      <a
        href={esvWebUrl(reference)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4"
      >
        Open on ESV.org
        <ExternalLink className="size-3.5" aria-hidden="true" />
      </a>
    </aside>
  )
}

export function ScriptureText({ text }: { text: string }) {
  const [open, setOpen] = useState<string | null>(null)
  const parts: React.ReactNode[] = []
  let lastIndex = 0

  for (const match of text.matchAll(SCRIPTURE_REFERENCE)) {
    const reference = match[0]
    const index = match.index ?? 0
    parts.push(text.slice(lastIndex, index))
    parts.push(
      <button
        key={`${reference}-${index}`}
        type="button"
        onClick={() => setOpen(open === reference ? null : reference)}
        aria-expanded={open === reference}
        className="inline-flex items-center gap-1 font-semibold text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
      >
        <BookOpen className="size-4" aria-hidden="true" />
        {reference}
      </button>,
    )
    lastIndex = index + reference.length
  }
  parts.push(text.slice(lastIndex))

  return (
    <>
      <p className="whitespace-pre-line leading-relaxed">{parts}</p>
      {open && <Passage reference={open} onClose={() => setOpen(null)} />}
    </>
  )
}
