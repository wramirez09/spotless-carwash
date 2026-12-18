# Spotless Car Wash

Marketing site for Spotless Car Wash (Madison St & Roosevelt Rd locations), with
a small admin area for the owner. Built with Next.js 15, Sanity, Stripe,
Supabase and Tailwind, and deployed on Vercel.

> **Wash tokens are no longer sold on the site** (removed December 2026).
> `/buy-tokens` and everything under it redirect home (see `next.config.mjs`).
> The Stripe webhook and billing portal remain so that existing token orders and
> subscriptions keep working.

## Screenshots

Captured from the live site,
[spotlessautowash.com](https://spotlessautowash.com).

### Home
![Home page, desktop](docs/screenshots/home-desktop.png)

### Home on mobile
<img src="docs/screenshots/home-mobile.png" alt="Home page, mobile" width="320">

### Location page (Madison St)
![Madison St location page](docs/screenshots/location-madison.png)

### FAQ
![FAQ page](docs/screenshots/faq.png)

## Stack

- **Next.js 15** (App Router) + React 18, TypeScript
- **Sanity** CMS: content for every page section, embedded Studio at `/studio`
  with draft preview / visual editing
- **Stripe**: wash-package pricing, the webhook for existing orders and
  subscriptions, and the customer billing portal
- **Supabase**: customer, order and promotions-signup storage, plus magic-link
  auth for the admin area
- **Resend**: owner notification emails
- **Google Places API**: live Google reviews and rating in the testimonials
- **Tailwind CSS** + styled-components
- **Vitest** for unit tests, **Playwright** for e2e tests

## Getting started

Requires Node and Yarn 1 (`yarn@1.22.22`).

```bash
yarn install
cp .env.example .env.local   # then fill in the values (see below)
yarn dev
```

Visit http://localhost:3000. The Studio is at http://localhost:3000/studio.

### Environment

`.env.example` lists the variables with a comment for each. A few behave in
ways worth knowing:

- **Stripe and server-side Supabase use a `DEV_` / `PROD_` pair.**
  `lib/stripeEnv.ts` picks `PROD_*` only when `VERCEL_ENV === 'production'`;
  local dev and Vercel Preview use `DEV_*`, so test activity never touches
  live data. An empty value counts as unset.
- **Admin auth needs plain `NEXT_PUBLIC_` Supabase vars.** Set
  `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or the
  legacy `NEXT_PUBLIC_SUPABASE_ANON_KEY`) per Vercel environment. A prefixed
  name would not be inlined into the client bundle.
- **`ADMIN_EMAILS`** is a comma- or space-separated allowlist for `/admin`.
  Unset means nobody can sign in (fails closed).
- **`UNDER_CONSTRUCTION=true`** sends every public page to
  `/under-construction`. API routes, `/studio` and `/admin` stay reachable.
- **`PROMOTIONS_SIGNUP_ENABLED=true`** shows the promotions email signup on
  the home page.
- **`GOOGLE_PLACES_API_KEY`**, **`GOOGLE_PLACE_ID_MADISON`** and
  **`GOOGLE_PLACE_ID_ROOSEVELT`** power live reviews.
- **`RESEND_API_KEY`** unset means the webhook still returns 200 but sends no
  email. Outside production, notifications go to
  `DEV_OWNER_NOTIFICATION_EMAIL`.

Secrets belong only in `.env.local` (gitignored) and in Vercel, never in
`.env.example`.

## Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Run the Next.js dev server |
| `yarn build` | Production build |
| `yarn build:verify` | Production build into `.next-verify`, safe to run while `yarn dev` is up |
| `yarn start` | Run the production build |
| `yarn lint` / `yarn lint:fix` | ESLint |
| `yarn test` | Vitest unit tests |
| `yarn test:watch` | Vitest in watch mode |
| `yarn test:coverage` | Unit tests with coverage thresholds |
| `yarn test:e2e` | Playwright e2e tests (starts its own dev server on port 3209) |
| `yarn test:e2e:ui` | Playwright UI mode |
| `yarn test:e2e:install` | Install the Playwright Chromium browser |
| `yarn seed` | Seed the Sanity dataset (reads `.env.local`) |

## Testing and git hooks

Husky runs the checks, so a commit or push can fail on them:

- **pre-commit:** `tsc --noEmit`, then `yarn test:coverage`. Coverage is
  collected from `lib/**` (the business logic) with thresholds of 80%
  statements / branches / lines and 85% functions (`vitest.config.ts`). Pages
  and components are covered by the e2e suite instead.
- **pre-push:** only for pushes to `main` or `dev`: unit tests, Playwright
  e2e, then `yarn build`. Pushes to feature branches skip it.

## Site map

**Public**

- `/`: home (hero, washes, how it works, bays, locations, testimonials,
  promotions signup)
- `/locations/madison-st`, `/locations/roosevelt-rd`
- `/faq`, `/privacy`, `/terms`
- `/under-construction`: maintenance page (see `UNDER_CONSTRUCTION`)
- `/seo-audit`, `/marketing-audit`, `/competitor-report`: client-facing
  reports, with content in Sanity

**Admin** (Supabase magic-link sign-in, gated by `ADMIN_EMAILS` in `middleware.ts`)

- `/admin/signups`: promotions signups, stats, CSV export, invite another admin
- `/admin/fulfillments`: subscription shipping queue, CSV export
- `/admin/pricing`: wash-package prices, sales and bundle discounts, synced to
  Stripe

**API**

- `/api/stripe-webhook`: Stripe `checkout.session.completed`; persists to
  Supabase and emails the owner
- `/api/billing-portal`: Stripe customer portal for existing subscribers
- `/api/subscribe`: promotions email signup
- `/api/revalidate`: Sanity publish webhook. Refreshes cached pages and syncs
  wash-package prices to Stripe.
- `/api/draft`, `/api/disable-draft`: Sanity draft-mode preview

## Content and pricing

- Page content is edited in Sanity (`/studio`). Schemas live in
  `sanity/schemas/`, and `.sanity-snapshot/` holds a JSON export of the
  dataset.
- **Wash packages in Sanity are the source of truth for prices.** Publishing a
  change fires `/api/revalidate`, which updates Stripe to match
  (`lib/washPricing.ts`). `/admin/pricing` has a manual "Sync" if a run is
  interrupted.
- Sale windows (for example Labor Day) are defined in `lib/salesSchedule.ts`
  and use America/Chicago time.

## Structure

- `app/`: routes (public pages, admin, API, Studio)
- `src/components/`: page sections, shared UI, and JSON-LD SEO schema
  components (`src/components/seo/`)
- `src/data/`: static location, wash, FAQ and report data
- `lib/`: business logic: pricing, Stripe, Supabase, email, auth, reviews
  (unit-tested)
- `sanity/`: schemas, desk structure and Studio components
- `supabase/migrations/`: database schema
- `scripts/`: seeding, image optimisation, location photo upload
- `documents/`: audits, brand voice, runbooks and proposals (not served)
- `e2e/`: Playwright tests
- `public/images/`: site imagery
- `docs/screenshots/`: README screenshots

## Deployment

The site deploys on Vercel (`vercel.json`). Production uses the `PROD_*`
variables; Preview and Development use `DEV_*`. After changing an environment
variable in Vercel, redeploy so the change takes effect.
