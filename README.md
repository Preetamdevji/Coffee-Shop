# Roasted & Co — Specialty Coffee Shop

Sample/concept website built as a portfolio piece for a fictional independent cafe.
Built with Next.js 16, TypeScript, Tailwind v4.

## Features

- 4-page static site (Home, Menu, About, Contact)
- Static export, deployed on Vercel
- Mobile-first responsive design
- JSON-LD structured data for local business SEO

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.4 | App Router, static export |
| React | 19.2.4 | UI rendering |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Utility-first styling |
| Framer Motion | ^12 | Page animations |
| next-sitemap | ^4.2.3 | sitemap.xml + robots.txt generation |
| lucide-react | ^0.474 | Icon set |

---

## Development

```bash
npm install
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000).

---

## Building for Production

```bash
npm run build
```

Outputs a fully static site to `/out` — no Node.js server required.

**Route list:**
```
/           Home
/menu       Menu (espresso, food, beans)
/about      Our Story
/contact    Visit Us
```

---

## Environment Variables

| Variable | Description |
|---|---|
| `SITE_URL` | Live domain, no trailing slash — e.g. `https://roasted-and-co-cafe.vercel.app` |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the contact form |

Copy `.env.example` → `.env.local` and fill in values before building.

---

## Content

All copy lives in `/content/site-content.ts`. No component contains hardcoded text.

---

## Deployment

### Vercel (recommended)

1. Push repo to GitHub.
2. Import in [vercel.com](https://vercel.com).
3. Add `SITE_URL` and `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` as environment variables.
4. Deploy.

---

## License

All Rights Reserved.
