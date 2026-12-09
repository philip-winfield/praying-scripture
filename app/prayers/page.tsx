import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PostCard } from '@/components/post-card'
import { getBookGroups, getLatestPosts } from '@/lib/posts'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Prayers',
  description: 'All prayers and reflections, grouped by book of the Bible.',
}

const views = [
  { value: 'book', label: 'By book', href: '/prayers' },
  { value: 'latest', label: 'Latest', href: '/prayers?view=latest' },
] as const

export default async function PrayersPage({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams
  const activeView = view === 'latest' ? 'latest' : 'book'

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      <header className="mb-8 flex flex-col gap-3">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Prayers</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Each meditation offers a description, a prayer and a short reflection, grouped by the book of the Bible it draws from.
        </p>
      </header>

      <nav aria-label="Sort prayers" className="mb-8">
        <ul className="inline-flex rounded-full border bg-card p-1">
          {views.map((option) => {
            const isActive = option.value === activeView
            return (
              <li key={option.value}>
                <Link
                  href={option.href}
                  scroll={false}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'block rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-accent',
                  )}
                >
                  {option.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {activeView === 'latest' ? <LatestView /> : <ByBookView />}
    </div>
  )
}

function LatestView() {
  const posts = getLatestPosts()

  if (posts.length === 0) return <p className="text-muted-foreground">No prayers have been added yet.</p>

  return (
    <section aria-label="Latest prayers" className="grid gap-6 md:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={`${post.bookSlug}/${post.slug}`} post={post} />
      ))}
    </section>
  )
}

function ByBookView() {
  const books = getBookGroups()

  if (books.length === 0) return <p className="text-muted-foreground">No prayers have been added yet.</p>

  return (
    <>
      {books.length > 1 && (
        <nav aria-label="Books" className="mb-10">
          <ul className="flex flex-wrap gap-2">
            {books.map((book) => (
              <li key={book.slug}>
                <a
                  href={`#${book.slug}`}
                  className="block whitespace-nowrap rounded-full border bg-card px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:bg-accent"
                >
                  {book.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="flex flex-col gap-14">
        {books.map((book) => (
          <section key={book.slug} id={book.slug} aria-labelledby={`${book.slug}-heading`} className="scroll-mt-36 sm:scroll-mt-24">
            <div className="mb-5 flex items-baseline gap-3 border-b-2 border-primary pb-2">
              <h2 id={`${book.slug}-heading`} className="font-serif text-2xl font-semibold text-primary">
                {book.name}
              </h2>
              <span className="text-sm text-muted-foreground">
                {book.posts.length} {book.posts.length === 1 ? 'prayer' : 'prayers'}
              </span>
              <Link
                href={`/prayers/${book.slug}`}
                className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                View all<span className="sr-only"> {book.name} prayers</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {book.posts.slice(0, site.postsPerBook).map((post) => (
                <PostCard key={post.slug} post={post} showBook={false} />
              ))}
            </div>
            {book.posts.length > site.postsPerBook && (
              <div className="mt-6 flex justify-center">
                <Link
                  href={`/prayers/${book.slug}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                  View all {book.posts.length} {book.name} prayers
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
