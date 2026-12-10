# Praying Scripture

Praying Scripture is website to host Mike Winfield's monthly newsletter.

## Built with

- [Next.js 16](https://nextjs.org/) and the App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/) with PostCSS
- [shadcn/ui](https://ui.shadcn.com/) components and [Base UI](https://base-ui.com/)
- [Lucide React](https://lucide.dev/) icons
- [Lora](https://fonts.google.com/specimen/Lora) and [Inter](https://fonts.google.com/specimen/Inter) fonts
- [Vercel Analytics](https://vercel.com/analytics)
- [pnpm](https://pnpm.io/) for package and dependency management

The site is configured for static export with Next.js, allowing it to be hosted on GitHub Pages or another static host.

## Features

- Latest-prayer landing page
- Prayers grouped by Bible book
- Individual prayer pages with metadata and scripture references
- Description, prayer, and reflection sections
- Responsive navigation and footer
- Static content generated from local Markdown and JSON files

## Project structure

```text
app/              Next.js routes and layouts
components/       Shared React components and UI primitives
content/prayers/  Prayer content grouped by Bible book
lib/              Content loaders and shared utilities
public/           Static images and icons
```

Prayer content is stored at:

```text
content/prayers/<book-slug>/<prayer-slug>/
```

Each prayer includes:

- `meta.json` - title, date, and verse metadata
- `description.md` - context and introduction
- `prayer.md` - the prayer
- `reflection.md` - the reflection

Example:

```text
content/prayers/psalms/the-lord-is-my-shepherd/
  meta.json
  description.md
  prayer.md
  reflection.md
```

## Getting started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open `http://localhost:3000`.

## Production build

Create a static export:

```bash
pnpm build
```

The generated static site is written to `out/`. Deploy the contents of that directory to GitHub Pages or another static web host.
