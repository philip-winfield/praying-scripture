import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { getBookGroup, getBookGroups } from '@/lib/posts'

type Params = { params: Promise<{ book: string }> }

export function generateStaticParams() {
  return getBookGroups().map((group) => ({ book: group.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { book } = await params
  const group = getBookGroup(book)
  if (!group) return {}
  return {
    title: `${group.name} prayers`,
    description: `All prayers and reflections drawn from ${group.name}.`,
  }
}

export default async function BookPage({ params }: Params) {
  const { book } = await params
  const group = getBookGroup(book)
  if (!group) notFound()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      <Link
        href={`/prayers#${group.slug}`}
        className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        All prayers
      </Link>

      <header className="mb-10 flex flex-col gap-2 border-b-2 border-primary pb-4">
        <h1 className="font-serif text-4xl font-semibold text-primary">{group.name}</h1>
        <p className="text-muted-foreground">
          {group.posts.length} {group.posts.length === 1 ? 'prayer' : 'prayers'}, newest first
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {group.posts.map((post) => (
          <PostCard key={post.slug} post={post} showBook={false} />
        ))}
      </div>
    </div>
  )
}
