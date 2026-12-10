// TODO: Restore this API route when the site has a server runtime.
import { NextResponse, type NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim()
  if (!query || query.length > 60) {
    return NextResponse.json({ error: 'Invalid reference' }, { status: 400 })
  }

  const apiKey = process.env.ESV_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'ESV API key not configured' }, { status: 503 })
  }

  const params = new URLSearchParams({
    q: query,
    'include-headings': 'false',
    'include-footnotes': 'false',
    'include-short-copyright': 'false',
    'include-passage-references': 'false',
  })

  const res = await fetch(`https://api.esv.org/v3/passage/text/?${params}`, {
    headers: { Authorization: `Token ${apiKey}` },
    next: { revalidate: 60 * 60 * 24 * 30 },
  })

  if (!res.ok) {
    return NextResponse.json({ error: 'Passage not found' }, { status: 502 })
  }

  const data = (await res.json()) as { canonical?: string; passages?: string[] }
  const text = data.passages?.[0]?.trim()
  if (!text) {
    return NextResponse.json({ error: 'Passage not found' }, { status: 404 })
  }

  return NextResponse.json({ reference: data.canonical ?? query, text })
}
