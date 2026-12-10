import { BookOpen } from 'lucide-react'
import { esvWebUrl, SCRIPTURE_REFERENCE } from '@/lib/bible'

export function ScriptureText({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let lastIndex = 0

  for (const match of text.matchAll(SCRIPTURE_REFERENCE)) {
    const reference = match[0]
    const index = match.index ?? 0
    parts.push(text.slice(lastIndex, index))
    parts.push(
      <a
        key={`${reference}-${index}`}
        href={esvWebUrl(reference)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 font-semibold text-inherit underline decoration-current/40 underline-offset-4 hover:decoration-current"
      >
        <BookOpen className="size-4" aria-hidden="true" />
        {reference}
      </a>,
    )
    lastIndex = index + reference.length
  }
  parts.push(text.slice(lastIndex))

  // TODO: Restore in-page scripture lookups once the API route has a static-host-compatible backend.
  return <p className="whitespace-pre-line leading-relaxed">{parts}</p>
}
