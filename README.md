# Portfolio - Senior Full Stack & Blockchain Engineer

A modern, production-ready portfolio website built with Next.js 15, TypeScript, Tailwind CSS, and shadcn/ui.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Deployment:** Vercel-ready

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/              # Next.js App Router pages & layouts
├── components/
│   ├── layout/       # Header, Footer, ThemeToggle
│   ├── sections/     # Page sections (Hero, About, etc.)
│   └── ui/           # shadcn/ui components
├── lib/              # Utilities & helpers
├── hooks/            # Custom React hooks
├── data/             # Portfolio content (easy to update)
├── types/            # TypeScript type definitions
├── assets/           # Static assets
└── styles/           # Global styles
```

## Customization

All portfolio content lives in `src/data/`:

- `profile.ts` — Personal info, bio, social links
- `skills.ts` — Skill categories and items
- `experience.ts` — Work history
- `projects.ts` — Project showcase
- `services.ts` — Services offered
- `testimonials.ts` — Client feedback

Update `src/lib/site-config.ts` for SEO metadata and site URL.

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |
| `npm run format`| Format with Prettier     |

## Deployment

Deploy to [Vercel](https://vercel.com) with one click or:

```bash
npm run build
```

Set `NEXT_PUBLIC_SITE_URL` in your environment variables for correct sitemap and OG URLs.

## License

MIT
