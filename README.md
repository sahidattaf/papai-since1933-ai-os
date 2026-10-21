<p align="center">
  <img src="docs/assets/banner.svg" alt="Papai Since 1933 — Restaurant AI OS" width="100%" />
</p>

# Papai Since 1933 — Restaurant AI OS

A website and restaurant operating system that helps Papai, serving Curaçao since 1933, take reservations, plan content, recruit staff and manage reviews.

**Live demo:** [papai-since1933-ai-os.vercel.app](https://papai-since1933-ai-os.vercel.app/)

> **Status:** Demo / pre-launch. Restaurant details in `data/papai-info.json` are placeholders until Papai confirms them. Nothing in this demo is connected to Papai's live operations.

---

## Features

| Module | Route | What it does |
| --- | --- | --- |
| Legacy homepage | `/` | Tells Papai's story since 1933, with a WhatsApp reservation button, photo gallery and contact details |
| WhatsApp reservations | `/reservations` | WhatsApp-ready reservation intake with a staff confirmation workflow |
| Staff dashboard | `/dashboard` | Overview of reservations, content, team intake, reviews and manager reporting |
| Content planner | `/content` | Daily specials, Instagram posts, reel ideas and a weekly content rhythm |
| Team intake | `/hiring` | Candidate pipeline for Papai restaurant roles |
| Review management | `/reviews` | Review requests, private feedback and weekly reputation reporting |
| Owner settings | `/settings` | Restaurant profile, integrations and automation settings |

All modules work without any external service. Data is saved in the browser (`localStorage`) unless Supabase is configured.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) + React
- TypeScript
- Plain CSS design tokens (`app/globals.css`) with Tailwind CSS available
- [Supabase](https://supabase.com/) (optional persistence, schema in `supabase/`)
- WhatsApp click-to-chat links (`lib/whatsapp.ts`), ready for the WhatsApp Business API
- Deployed on [Vercel](https://vercel.com/)

## Project structure

```text
app/          Pages (homepage, dashboard, reservations, content, hiring, reviews, settings)
components/   UI components for each module
data/         JSON data: restaurant info (placeholders), content calendar, hiring roles, FAQ
lib/          WhatsApp links, Supabase client, localStorage/Supabase persistence
supabase/     Database schema and seed data
docs/         Workflow, deployment and client documentation
scripts/      Data validation (npm run test)
```

## Setup

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/sahidattaf/papai-since1933-ai-os.git
cd papai-since1933-ai-os
npm install
cp .env.example .env.local   # optional; no keys are needed for local use
npm run dev                  # http://localhost:3000
```

Other commands:

```bash
npm run test    # validate the JSON files in data/
npm run build   # production build
npm start       # serve the production build
```

### Restaurant details

Edit `data/papai-info.json` to update the name, address, phone/WhatsApp number, hours and menu highlights shown on the homepage. Replace every `(to be confirmed)` value, and the demo phone number, with details confirmed by Papai before launch.

### Optional: Supabase

The app runs fully without Supabase. To enable shared persistence, create a Supabase project, run the schema in `supabase/`, and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

When these are missing, `lib/persistence.ts` falls back to `localStorage` automatically.

## Deployment

The project deploys to Vercel. Every push to `main` triggers a production build when the GitHub integration is connected. Manual deploy:

```bash
npm i -g vercel
vercel --prod
```

Full guide: [docs/deployment.md](docs/deployment.md)

## Demo

- Homepage: <https://papai-since1933-ai-os.vercel.app/>
- Staff dashboard: <https://papai-since1933-ai-os.vercel.app/dashboard>

---

Built by **GPT Innovation by Attaf** for Papai Since 1933.
