# Adding a new prayer

Each prayer lives in its own folder, inside a folder named after the book of the Bible:

```
content/prayers/<book>/<post-name>/
  description.md   (first line is the title)
  prayer.md        (first short line is the prayer heading)
  reflection.md    (scripture references like "Micah 6:9-16" become links)
  meta.json        { "date": "2024-06-10", "verses": "6:9-16" }
```

- `verses` is the chapter and verses the post is based on. It is shown next to the book name, e.g. "Micah 6:9-16". Leave it out to show only the book.
- Keep a source prayer's "Based on ..." footer as the final paragraph in `prayer.md`; the same reference can also be stored in `meta.json`.

- Book folders use lowercase with dashes, e.g. `micah`, `psalms`, `1-john`, `song-of-solomon`.
- `.txt` files work as well as `.md`.
- Leave a blank line between paragraphs. Single line breaks are kept (useful for prayers).
- The 3 most recent posts (by `date`) appear in the Latest section on the Home page.
