import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { ScriptureText } from '@/components/scripture-text'
import { SharePrayerButton } from '@/components/share-prayer-button'
import { formatDate, getAllPosts, getPost } from '@/lib/posts'

type Params = { params: Promise<{ book: string; slug: string }> }

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ book: post.bookSlug, slug: post.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { book, slug } = await params
  const post = getPost(book, slug)
  if (!post) return {}
  return {
    title: post.reference,
    description: post.excerpt,
  }
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-primary">{children}</h2>
  )
}

function renderDescriptionText(text: string) {
  return text.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={index}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

export default async function PostPage({ params }: Params) {
  const { book, slug } = await params
  const post = getPost(book, slug)
  if (!post) notFound()

  const date = formatDate(post.date)
  const lastPrayerParagraph = post.prayer[post.prayer.length - 1]
  const prayerFooter = lastPrayerParagraph?.startsWith('Based on ') ? lastPrayerParagraph : null
  const prayerParagraphs = prayerFooter ? post.prayer.slice(0, -1) : post.prayer

  return (
    <article className="mx-auto max-w-2xl px-4 py-10 sm:px-6 md:py-16">
      <Link
        href={`/prayers/${post.bookSlug}`}
        className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {post.book}
      </Link>

      <header className="mb-10 flex flex-col gap-3">
        <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
          <span className="text-primary">{post.reference}</span>
          {date && (
            <>
              {' '}&middot; <time dateTime={post.date ?? undefined}>{date}</time>
            </>
          )}
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight text-balance text-foreground md:text-4xl">
          {post.title}
        </h1>
        <SharePrayerButton />
      </header>

      <section aria-label="Description" className="mb-12">
        <div className="flex flex-col gap-4 text-lg leading-relaxed text-foreground">
          {post.description.map((paragraph, i) => (
            <p key={i} className="whitespace-pre-line">{renderDescriptionText(paragraph)}</p>
          ))}
        </div>
      </section>

      <section aria-label="Prayer" className="mb-12 rounded-2xl border bg-card p-6 shadow-sm md:p-10">
        <SectionLabel>Prayer</SectionLabel>
        {post.prayerTitle && (
          <p className="mb-5 text-center font-serif text-2xl font-semibold text-primary">{post.prayerTitle}</p>
        )}
        <div className="flex flex-col gap-5 text-center font-serif text-lg italic leading-loose text-foreground">
          {prayerParagraphs.map((paragraph, i) => (
            <p key={i} className="whitespace-pre-line">{paragraph}</p>
          ))}
          {prayerFooter && <p className="text-right">{prayerFooter}</p>}
        </div>
      </section>

      <section aria-label="Reflection" className="rounded-2xl bg-primary p-6 text-primary-foreground md:p-10 [&_aside]:text-foreground [&_button]:text-primary-foreground [&_aside_button]:text-primary [&_aside_a]:text-primary">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
          Reflection
        </h2>
        <div className="flex flex-col gap-4 text-lg">
          {post.reflection.map((paragraph, i) => (
            <ScriptureText key={i} text={paragraph} />
          ))}
        </div>
      </section>
    </article>
  )
}
