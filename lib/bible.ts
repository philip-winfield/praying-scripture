export const BIBLE_BOOKS = [
  'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth',
  '1 Samuel', '2 Samuel', '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra',
  'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Solomon',
  'Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos',
  'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah',
  'Malachi', 'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians',
  '2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians',
  '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James',
  '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude', 'Revelation',
]

const slugify = (value: string) => value.toLowerCase().replace(/\s+/g, '-')

export function bookFromSlug(slug: string) {
  return BIBLE_BOOKS.find((book) => slugify(book) === slug.toLowerCase())
}

export function bookDisplayName(slug: string) {
  return (
    bookFromSlug(slug) ??
    slug
      .split('-')
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ')
  )
}

export function bookOrder(slug: string) {
  const book = bookFromSlug(slug)
  return book ? BIBLE_BOOKS.indexOf(book) : BIBLE_BOOKS.length
}

const bookPattern = [...BIBLE_BOOKS, 'Psalm', 'Song of Songs']
  .sort((a, b) => b.length - a.length)
  .map((book) => book.replace(/\s/g, '\\s'))
  .join('|')

/** Matches references like "Micah 6:9-16", "Psalm 23", "1 John 1:5-10". */
export const SCRIPTURE_REFERENCE = new RegExp(
  `\\b(?:${bookPattern})\\s\\d{1,3}(?::\\d{1,3}(?:[-–]\\d{1,3}(?::\\d{1,3})?)?)?(?:[-–]\\d{1,3})?`,
  'g',
)

export function esvWebUrl(reference: string) {
  return `https://www.esv.org/${encodeURIComponent(reference).replace(/%20/g, '+')}/`
}
