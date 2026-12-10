import type { Metadata } from 'next'
import { PostCard } from '@/components/post-card'
import { PrayersViewTabs } from '@/components/prayers-view-tabs'
import { getLatestPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Latest prayers',
  description: 'The latest prayers and reflections.',
}

export default function LatestPrayersPage() {
  const posts = getLatestPosts()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-16">
      <header className="mb-8 flex flex-col gap-3">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Prayers</h1>
        <p className="max-w-2xl leading-relaxed text-muted-foreground">
          Each meditation offers a description, a prayer and a short reflection, grouped by the book of the Bible it draws from.
        </p>
      </header>

      <PrayersViewTabs activeView="latest" />

      {posts.length > 0 ? (
        <section aria-label="Latest prayers" className="grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={`${post.bookSlug}/${post.slug}`} post={post} />
          ))}
        </section>
      ) : (
        <p className="text-muted-foreground">No prayers have been added yet.</p>
      )}
    </div>
  )
}
