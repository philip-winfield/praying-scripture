import Link from 'next/link'
import { PostCard } from '@/components/post-card'
import { Button } from '@/components/ui/button'
import { getBookGroups, getLatestPosts } from '@/lib/posts'
import { site } from '@/lib/site'

export default function HomePage() {
  const latest = getLatestPosts(3)
  const books = getBookGroups()

  return (
    <>
      <section className="border-b bg-card">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-14 text-center sm:px-6 md:py-24">
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Read &middot; Pray &middot; Reflect
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-balance text-foreground md:text-6xl">
            {site.name}
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">{site.tagline}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" render={<Link href="/prayers" />} nativeButton={false}>
              Browse prayers
            </Button>
            <Button size="lg" variant="outline" render={<Link href="/contact" />} nativeButton={false}>
              Get in touch
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="font-serif text-3xl font-semibold text-foreground">Latest</h2>
          <Link href="/prayers?view=latest" className="text-sm font-medium text-primary hover:underline">
            View all
          </Link>
        </div>
        {latest.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {latest.map((post) => (
              <PostCard key={`${post.bookSlug}/${post.slug}`} post={post} />
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No posts yet.</p>
        )}
      </section>

      {books.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 pb-16 sm:px-6">
          <h2 className="mb-4 font-serif text-2xl font-semibold text-foreground">Explore by book</h2>
          <ul className="flex flex-wrap gap-2">
            {books.map((book) => (
              <li key={book.slug}>
                <Link
                  href={`/prayers#${book.slug}`}
                  className="flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium text-primary hover:bg-accent"
                >
                  {book.name}
                  <span className="text-xs text-muted-foreground">{book.posts.length}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
