export const site = {
  name: 'Praying Scripture',
  // tagline: 'Meditations and prayers drawn from the books of the Bible.',
  tagline: 'Praying for answers in our vibrant, complex and interconnected society.',
  description:
    'Praying for answers in our vibrant, complex and interconnected society.',
  // Replace with your Facebook page URL.
  facebookUrl: 'https://www.facebook.com/PrayingScriptureSA',
  mailchimpUrl:
    'https://prayingscripture.us16.list-manage.com/subscribe?u=422473ba841dfce681745fe9b&id=b84b4f33a4',
  // How many of the latest posts each book shows on the Prayers page before "View all".
  postsPerBook: 4,
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/prayers', label: 'Prayers' },
  { href: '/contact', label: 'Contact' },
] as const
