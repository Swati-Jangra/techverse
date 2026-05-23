# TechVerse

TechVerse is a full Next.js website for technology news, reviews, buying guides, software coverage, tutorials, comparisons, deals, YouTube content, and community discussion.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Included API routes

- `GET /api/home`
- `GET /api/navigation`
- `GET /api/featured`
- `GET /api/articles`
- `GET /api/articles/[slug]`
- `GET /api/sections`
- `GET /api/sections/[slug]`
- `GET /api/reviews`
- `GET /api/search?q=...`
- `GET /api/youtube`
- `GET /api/community`
- `GET /api/deals`

## Content source

All starter content lives in `/lib/content.ts`, so you can quickly replace the mock data with your own CMS or database later.
