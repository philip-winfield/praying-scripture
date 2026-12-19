import fs from 'node:fs'
import path from 'node:path'
import { cache } from 'react'
import { bookDisplayName, bookOrder } from './bible'
export { formatDate } from './format-date'

const CONTENT_DIR = path.join(process.cwd(), 'content', 'prayers')
const EXTENSIONS = ['.md', '.txt']

export type Post = {
  slug: string
  bookSlug: string
  book: string
  title: string
  date: string | null
  chapter: number | null
  startingVerse: number | null
  reference: string
  description: string[]
  prayerTitle: string | null
  prayer: string[]
  reflection: string[]
  excerpt: string
}

export type BookGroup = {
  slug: string
  name: string
  posts: Post[]
}

type Meta = { title?: string; date?: string; verses?: string }

function readSection(dir: string, name: string) {
  for (const ext of EXTENSIONS) {
    const file = path.join(dir, `${name}${ext}`)
    if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8')
  }
  return null
}

function stripLabel(text: string, label: string) {
  return text.replace(new RegExp(`^\\s*${label}\\s*:?\\s*\\n`, 'i'), '')
}

function toParagraphs(text: string) {
  return text
    .replace(/\r\n/g, '\n')
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/^#+\s*/, '').trim())
    .filter(Boolean)
}

function readMeta(dir: string): Meta {
  const file = path.join(dir, 'meta.json')
  if (!fs.existsSync(file)) return {}
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch {
    return {}
  }
}

function loadPost(bookSlug: string, slug: string): Post | null {
  const dir = path.join(CONTENT_DIR, bookSlug, slug)
  const descriptionRaw = readSection(dir, 'description')
  const prayerRaw = readSection(dir, 'prayer')
  const reflectionRaw = readSection(dir, 'reflection')
  if (!descriptionRaw || !prayerRaw || !reflectionRaw) return null

  const meta = readMeta(dir)
  const description = toParagraphs(stripLabel(descriptionRaw, 'description'))
  const prayer = toParagraphs(stripLabel(prayerRaw, 'prayer'))
  const reflection = toParagraphs(stripLabel(reflectionRaw, 'reflection'))

  const title = meta.title ?? description.shift() ?? slug
  const prayerTitle = prayer.length > 1 && prayer[0].length < 90 && !prayer[0].includes('\n')
    ? (prayer.shift() as string)
    : null

  const firstParagraph = description[0] ?? ''
  const excerpt = firstParagraph.length > 180
    ? `${firstParagraph.slice(0, 177).trimEnd()}...`
    : firstParagraph

  const book = bookDisplayName(bookSlug)
  const verses = typeof meta.verses === 'string' ? meta.verses.trim() : ''
  const chapter = verses.match(/^(\d{1,3})/)?.[1]
  const startingVerse = verses.match(/^\d{1,3}:(\d{1,3})/)?.[1]

  return {
    slug,
    bookSlug,
    book,
    title,
    date: meta.date ?? null,
    chapter: chapter ? Number(chapter) : null,
    startingVerse: startingVerse ? Number(startingVerse) : null,
    reference: verses ? `${book} ${verses}` : book,
    description,
    prayerTitle,
    prayer,
    reflection,
    excerpt,
  }
}

function listDirs(dir: string) {
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => entry.name)
}

const byDateDesc = (a: Post, b: Post) => (b.date ?? '').localeCompare(a.date ?? '')

export const getAllPosts = cache((): Post[] => {
  return listDirs(CONTENT_DIR)
    .flatMap((bookSlug) =>
      listDirs(path.join(CONTENT_DIR, bookSlug)).map((slug) => loadPost(bookSlug, slug)),
    )
    .filter((post): post is Post => post !== null)
    .sort(byDateDesc)
})

export function getBookGroups(): BookGroup[] {
  const groups = new Map<string, BookGroup>()
  for (const post of getAllPosts()) {
    const group = groups.get(post.bookSlug) ?? { slug: post.bookSlug, name: post.book, posts: [] }
    group.posts.push(post)
    groups.set(post.bookSlug, group)
  }
  return [...groups.values()].sort((a, b) => bookOrder(a.slug) - bookOrder(b.slug))
}

export function getBookGroup(bookSlug: string) {
  return getBookGroups().find((group) => group.slug === bookSlug) ?? null
}

export function getLatestPosts(limit?: number) {
  const posts = getAllPosts()
  return limit ? posts.slice(0, limit) : posts
}

export function getPost(bookSlug: string, slug: string) {
  return getAllPosts().find((post) => post.bookSlug === bookSlug && post.slug === slug) ?? null
}
