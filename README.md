# Wikan Priambudi — Portfolio Site

Personal portfolio website showcasing my work as an AI/ML Engineer, built with Next.js and TypeScript.

🔗 **Live:** [portfolio-site-inky-eta.vercel.app](https://portfolio-site-inky-eta.vercel.app)

## Features

- **About** — background, skills, and experience summary
- **Projects** — showcase of AI/ML and software engineering work
- **Blog** — writing on AI, machine learning, and engineering topics
- **Contact** — direct channels (email, GitHub, LinkedIn)
- **Dark mode** — light/dark theme toggle

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Deployed on [Vercel](https://vercel.com)

## Getting Started

Clone the repo and install dependencies:

```bash
git clone https://github.com/wikan1602/portfolio-site.git
cd portfolio-site
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser. The page auto-updates as you edit files in `app/`.

## Portfolio data (Neon + Drizzle)

Portfolio projects and case studies live in a Neon Postgres database (table `projects`), not in the source code. The site re-reads the database at most every 5 minutes.

One-time setup on a new machine:

1. Create `.env.local` (git-ignored) with `PORTFOLIO_POSTGRES_URL=...` (copy it from the Vercel project's Environment Variables or the Neon dashboard). Never commit it.
2. `npm install`
3. `npm run db:push` creates the table from `lib/db/schema.ts`.
4. `npm run db:seed` loads the initial projects from `scripts/seed-data.ts` (use `-- --dry-run` to preview).

`npm run db:add-projects` adds the newer projects and fills in missing dates (safe to re-run; use `-- --dry-run` first).

Day to day, run `npm run db:studio` and edit rows in the browser. A project with a filled `problem` gets a case study page at `/portfolio/<slug>`; otherwise its card links to `external_url`. Set `published` to false to hide a project. Projects are shown newest first by `project_date` (month precision, e.g. 2026-07-01); rows without a date come last, then `sort_order` breaks ties.

## Project Structure

```
portfolio-site/
├── app/            # Next.js App Router pages and layouts
├── components/     # Reusable UI components
├── public/         # Static assets
├── next.config.ts
└── package.json
```

## Deployment

This project is deployed on [Vercel](https://vercel.com), connected to the `main` branch for automatic deployments on push.