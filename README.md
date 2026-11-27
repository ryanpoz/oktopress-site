# OKtoPress website

Astro static site for www.oktopress.com. Vercel runs `npm run build` on every push to `main`; no local Node needed.

## How to add a guide
1. Copy `src/content/guides/_example-guide.md` to `src/content/guides/your-slug.md` (the file name becomes `/guides/your-slug`; it can't be a tag name like `art-and-dpi`).
2. Fill in the front matter: `type`, `tag`, `title`, `summary`, `pubDate`, `directAnswer`, `relatedTools`, optional `faqs` and `sources`, and `cover` (`src` = a 1200×675 `.webp` in `public/images/guides/covers/` with a `-640.webp` and a `.jpg` beside it, plus `alt`). The cover shows on guide cards, as the guide hero, and as its og:image and Article image.
3. Set `draft: false` (drafts are hidden on the live site). Tag pages at `/guides/{tag}` become indexable once they have a published guide.
4. Put graphics in `public/images/guides/`.
5. Run `npm run build` and `npm test`, then commit. Vercel publishes on push to `main`.

`/blog`, `/blog/*` and `/blog/tag/*` redirect permanently (308) to `/guides` in `vercel.json`.

## Notes
- Brand colours and fonts live in CSS variables at the top of `src/styles/global.css`.
- Spelling: "color" in titles, headings, URLs and body text; "colour" only as an FAQ question variant.
- Waitlist form posts to `https://app.oktopress.com/api/waitlist` (needs CORS on the checker for www.oktopress.com and oktopress.com).
