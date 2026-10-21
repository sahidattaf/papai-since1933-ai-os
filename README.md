<p align="center">
  <img src="docs/assets/banner.svg" alt="Papai since 1933 — AI OS" width="100%" />
</p>

# Papai since 1933 — AI OS

Digital operating system for Papai, a rooftop restaurant and bar in Curaçao since 1933. Includes reservation intake, content planner, and event schedule.

**Live demo:** [papai-since1933-ai-os.vercel.app](https://papai-since1933-ai-os.vercel.app)

---

## About Papai

| | |
| --- | --- |
| **Type** | Rooftop Restaurant & Bar |
| **Address** | Jan Noorduynweg 19-6, Willemstad, Curaçao |
| **Hours** | Wed–Thu 3:00 PM – 11:00 PM · Fri–Sat 3:00 PM – 12:00 AM · Sun 11:00 AM – 12:00 AM (Midnight) · Mon–Tue closed |
| **Reservations** | +599 9 527-2247 ([WhatsApp](https://wa.me/59995272247)) |
| **Instagram** | [@papaisince1933](https://www.instagram.com/papaisince1933/) |

### This week at Papai

| Day | Event | Hours | Music |
| --- | --- | --- | --- |
| Wednesday | Pasta Élevé — any pasta dish XCG 35, including a free glass of wine | 3:00 PM – 11:00 PM | Jazz |
| Thursday | Papai's Pork Prime — spareribs & fries XCG 30, with a free soft drink | 3:00 PM – 11:00 PM | R&B |
| Friday | Happy Hour Burger Experience — burger XCG 25; cocktails XCG 15 (6–7 PM) | 3:00 PM – 12:00 AM | Salsa night |
| Saturday | Cheers & Bites Saturday — wine XCG 9 or beer XCG 6 (Happy Hour 5–7 PM) | 3:00 PM – 12:00 AM | Live DJ |
| Sunday | Sòpi Papai — fresh soup with lemon, pepper and bread; cocktails XCG 15 (6–7 PM) | 11:00 AM – 12:00 AM (Midnight) | Live DJ |

Source: Papai's "Weekly Cap" post on Instagram. Prices are in XCG.

All restaurant details live in [`data/papai-info.json`](data/papai-info.json). Edit that file and every page updates.

### Menu status

| | Status |
| --- | --- |
| **Source** | Papai's Instagram (@papaisince1933): "MENU October 9" story boards and the "Weekly Cap" post |
| **Dishes and prices** | Transcribed as printed (72 items). Board prices have no currency symbol and are shown in XCG |
| **Not included** | Classic cocktail and wine rows that were hidden in the screenshots |
| **Weekly specials** | Wednesday to Sunday, from the Weekly Cap post |

Update the `menu` block in `data/papai-info.json` when Papai posts a new menu.

## Features

| Module | Route | What it does |
| --- | --- | --- |
| Homepage | `/` | Rooftop hero, Reserve via WhatsApp button, "This Week at Papai" event schedule, gallery and contact footer |
| Reservations | `/reservations` | Reservation intake form; each saved request can be sent to Papai's WhatsApp line with the details pre-filled |
| Menu | `/menu` | Papai's weekly specials, kitchen, bites, cocktails and drinks with prices in XCG, taken from Papai's Instagram |
| Dashboard | `/dashboard` | Restaurant profile, this week's events and module status |
| Content planner | `/content` | One card per weekly event with caption drafts and Draft / Scheduled / Published status |
| Team intake | `/hiring` | Candidate pipeline for restaurant roles |
| Reviews | `/reviews` | Review capture and follow-up prompts; Instagram connection coming soon |
| Settings | `/settings` | Restaurant profile and integration status |

All modules run without any external service. Data is saved in the browser (`localStorage`) unless Supabase is configured.

## Tech stack

- [Next.js](https://nextjs.org/) (App Router) and React
- TypeScript
- CSS design tokens in `app/globals.css` (Tailwind CSS is installed as a dev dependency)
- [Supabase](https://supabase.com/), optional, for shared persistence (schema in `supabase/`)
- WhatsApp click-to-chat links (`lib/whatsapp.ts`)
- Hosted on [Vercel](https://vercel.com/)

## Local setup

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

### Optional: Supabase

To enable shared persistence, create a Supabase project, run `supabase/schema.sql`, and set:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

Without these values, `lib/persistence.ts` falls back to `localStorage`.

## Deployment

Production deploys to Vercel from the `main` branch. Full guide: [docs/deployment.md](docs/deployment.md).

## Contact

**Coach Sahid Attaf** — GPT Innovation by Attaf
