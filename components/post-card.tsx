import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { formatDate } from '@/lib/format-date'
import type { Post } from '@/lib/posts'

export function PostCard({ post, showBook = true }: { post: Post; showBook?: boolean }) {
  const date = formatDate(post.date)
  return (
    <article className="group relative flex h-full flex-col gap-3 rounded-xl border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <span className="text-primary">{post.reference}</span>
        {date && <span aria-hidden="true">&middot;</span>}
        {date && <time dateTime={post.date ?? undefined}>{date}</time>}
      </div>
      <h3 className="font-serif text-xl font-semibold leading-snug text-pretty text-foreground">
        <Link href={`/prayers/${post.bookSlug}/${post.slug}`} className="after:absolute after:inset-0">
          {post.title}
        </Link>
      </h3>
      <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
      <span className="flex items-center gap-1 text-sm font-medium text-primary">
        Read and pray
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </article>
  )
}
