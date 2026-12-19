'use client'

import { useState } from 'react'
import { Share2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function SharePrayerButton() {
  const [status, setStatus] = useState('')

  async function sharePrayer() {
    setStatus('')
    const shareData = { title: document.title, url: window.location.href }

    if (navigator.share) {
      try {
        await navigator.share(shareData)
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url)
      setStatus('Link copied')
    } catch {
      setStatus('Unable to share. Copy the page URL from your browser.')
    }
  }

  return (
    <div className="self-start">
      <Button type="button" variant="outline" size="lg" onClick={sharePrayer}>
        <Share2 aria-hidden="true" />
        Share
      </Button>
      {status && (
        <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
          {status}
        </p>
      )}
    </div>
  )
}
