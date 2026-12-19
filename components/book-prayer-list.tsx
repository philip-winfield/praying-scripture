'use client'

import { useState } from 'react'
import { PostCard } from '@/components/post-card'
import type { Post } from '@/lib/posts'
import { cn } from '@/lib/utils'

type SortOrder = 'chapter' | 'latest'

export function BookPrayerList({ posts }: { posts: Post[] }) {
  const [sortOrder, setSortOrder] = useState<SortOrder>('chapter')
  const sortedPosts = [...posts].sort((a, b) => {
    if (sortOrder === 'latest') return (b.date ?? '').localeCompare(a.date ?? '')
    if (a.chapter === null) return b.chapter === null ? 0 : 1
    if (b.chapter === null) return -1
    const chapterOrder = a.chapter - b.chapter
    if (chapterOrder !== 0) return chapterOrder
    return (a.startingVerse ?? 0) - (b.startingVerse ?? 0)
  })

  return (
    <>
      <nav aria-label="Sort prayers" className="mb-8 border-b-2 border-primary pb-4">
        <ul className="inline-flex rounded-full border bg-card p-1">
          {([
            { value: 'chapter', label: 'Chapter' },
            { value: 'latest', label: 'Latest' },
          ] as const).map((option) => {
            const isActive = option.value === sortOrder
            return (
              <li key={option.value}>
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSortOrder(option.value)}
                  className={cn(
                    'block rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                    isActive ? 'bg-primary text-primary-foreground' : 'text-primary hover:bg-accent',
                  )}
                >
                  {option.label}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <section
        aria-label={sortOrder === 'chapter' ? 'Prayers by chapter' : 'Latest prayers'}
        className="grid gap-6 md:grid-cols-2"
      >
        {sortedPosts.map((post) => (
          <PostCard key={post.slug} post={post} showBook={false} />
        ))}
      </section>
    </>
  )
}
