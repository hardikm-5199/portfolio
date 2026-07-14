# hardikm.com

Minimal personal site for Hardik Modi. Built with [Astro](https://astro.build).

## Develop

```bash
npm install
npm run dev
```

## Edit content

All homepage copy lives in one file:

- [`src/data/site.ts`](src/data/site.ts) — name, bio, email, socials, projects

Set `email` (e.g. `hello@hardikm.com`) to show an Email link on the homepage.

## Writing (when ready)

1. Add a Markdown or MDX file under `src/content/blog/`:

```md
---
title: "Hello"
description: "First post"
pubDate: 2026-07-14
draft: false
---

Your writing here.
```

2. A **Writing** section appears on the homepage automatically (drafts stay hidden).
3. Posts are available at `/blog` and `/blog/your-slug`.

## Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel + hardikm.com

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com): **Add New Project** → import the repo → Deploy (framework: Astro is auto-detected).
3. Project → **Settings → Domains** → add `hardikm.com` and `www.hardikm.com`.
4. At your domain registrar, point DNS as Vercel shows (typically):

| Type  | Name | Value              |
| ----- | ---- | ------------------ |
| A     | `@`  | `76.76.21.21`      |
| CNAME | `www`| `cname.vercel-dns.com` |

(Use the exact records Vercel displays for your project; they can change.)

5. Wait for DNS/SSL to propagate, then open [https://hardikm.com](https://hardikm.com).
