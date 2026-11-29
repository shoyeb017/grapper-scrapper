<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/grapper-logo-white.svg">
    <img src="public/brand/grapper-logo-green.svg" width="340" alt="Grapper">
  </picture>

  <h1>Business discovery, connected.</h1>
  <p>Discover businesses, enrich contact details, and organize your research into exportable lead packs.</p>

  <p>
    <a href="https://mygrapper.vercel.app"><strong>Open live demo &#8599;</strong></a>
    &nbsp;&middot;&nbsp; <a href="#screenshots">Screenshots</a>
    &nbsp;&middot;&nbsp; <a href="#local-setup">Run locally</a>
    &nbsp;&middot;&nbsp; <a href="#deploy-on-vercel">Deploy on Vercel</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-101813?logo=nextdotjs&logoColor=white" alt="Next.js 16">
    <img src="https://img.shields.io/badge/React-19-107C41?logo=react&logoColor=white" alt="React 19">
    <img src="https://img.shields.io/badge/TypeScript-6-185C37?logo=typescript&logoColor=white" alt="TypeScript 6">
    <img src="https://img.shields.io/badge/Playwright-Browser_Automation-107C41" alt="Playwright browser automation">
  </p>
</div>

---

## Overview

**Grapper** is a business discovery and research workspace. Search by keyword and location, collect available listing information, enrich business websites with contact details, and keep the results organized for review and export.

The project supports two ways to work:

- **Local full mode** runs the complete application, including Playwright discovery, live map sessions, enrichment, and editing.
- **Hosted demo mode** provides a lighter, read-only presentation of saved research on Vercel. Browser workloads remain local; small Google Places searches can be enabled for a private demo.

**Website:** [mygrapper.vercel.app](https://mygrapper.vercel.app)

[Features](#features) - [Workspace modes](#workspace-modes) - [Configuration](#configuration) - [Architecture](#architecture) - [Development](#development) - [Brand assets](#brand-assets)

## Screenshots

Screenshots show the current interface. Workspace examples use synthetic sample data from the browser review suite, not a production business database. The images below follow your GitHub light/dark preference where both versions are available.

### Landing page

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/landing-dark.png">
  <img src="docs/screenshots/landing-light.png" width="1200" alt="Grapper landing page with its green identity, workflow preview, and workspace entry buttons">
</picture>

### Workspace overview

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/workspace-dark.png">
  <img src="docs/screenshots/workspace-light.png" width="1200" alt="Grapper workspace overview with business totals, recent lead packs, and connection status, using sample data">
</picture>

<details>
  <summary><strong>More screens: business library, search, exports, and mobile settings</strong></summary>

### Business library and search builder

| Business library | New search |
| --- | --- |
| ![Dark business library with filters, selection, and a scrollable results table](docs/screenshots/businesses-dark.png) | ![Dark search builder with discovery and enrichment settings](docs/screenshots/search-dark.png) |

### Export preview

![Export dialog showing merge options, file formats, and a preview of selected packs](docs/screenshots/export-dialog.png)

### Mobile settings

<img src="docs/screenshots/settings-mobile.png" width="300" alt="Grapper mobile settings in dark mode with General, Connections, and Data management tabs">

</details>

## Features

| Area | What you can do |
| --- | --- |
| **Business discovery** | Search by business type, keyword, and location using Google Places, browser discovery, or automatic provider fallback. |
| **Live Map Scraper** | Control a real Playwright map session, read its result list, select listings, and collect them into a pack. Local full mode only. |
| **Website enrichment** | Crawl available business websites for email addresses, phone numbers, and social profiles. Local full mode only. |
| **Lead packs** | Review results per search, inspect provider attempts, enrich selected leads, and export packs individually or together. |
| **Business library** | Search and filter saved businesses, view details, edit contacts, set primary contact values, and manage social links. |
| **Saved searches** | Save keyword, location, provider, and enrichment preferences; send selected recipes into a sequential bulk search. |
| **Map explorer** | Explore saved businesses that have coordinates and open their profiles. |
| **Exports** | Download CSV or Excel, choose columns, export selections, and merge rows across selected packs. |
| **Workspace tools** | Review connection health and activity logs; manage appearance, connection guidance, and local data resets. |
| **Responsive design** | Use light or dark mode, mobile navigation, keyboard-accessible dialogs, contained tables, and reduced-motion support. |

Contact details depend on what the source provides. Listings without a website, email, or phone display explicit missing-data states. Some map cards provide aggregate ratings/review counts; there is no review-text collection workflow.

## Workspace modes

| Capability | Local full mode | Vercel demo |
| --- | --- | --- |
| Landing page and workspace overview | Available | Available |
| Browse businesses, packs, saved searches, maps, and logs | Available | Available with Supabase |
| CSV / Excel exports | Available | Available |
| Editing and saving search recipes | Available | Disabled by default; optional for a private demo |
| New searches | Google Places / browser / automatic | Optional Google Places only; **20 results maximum per request** |
| Live browser discovery and map sessions | Available | Disabled |
| Website enrichment and "find more" | Available | Disabled |
| Data reset | Available with confirmation | Disabled |
| Persistent storage | Supabase or local JSON | Supabase required |

Vercel selects demo mode automatically. Local development selects full mode unless `APP_RUNTIME_MODE=demo` is explicitly set. Switching modes requires restarting the development server or rebuilding the production application.

## Local setup

### Requirements

- **Node.js 22.18+**; Node.js 24 is recommended for the development and test commands.
- **npm** and Git.
- **Chromium**, installed through Playwright, for local browser features.
- A **Google Places API key** only if you want Google Places discovery.
- A **Supabase project** if you want shared storage or a hosted demo. It is optional for local JSON storage.

### 1. Clone and install

```bash
git clone https://github.com/shoyeb017/Google-Map-Scrapper.git
cd Google-Map-Scrapper
npm ci
```

The repository retains its original directory name; the application and package are branded **Grapper**.

### 2. Create your environment file

Copy [`.env.example`](.env.example) to `.env.local`.

```powershell
# Windows PowerShell
Copy-Item .env.example .env.local
```

```bash
# macOS / Linux
cp .env.example .env.local
```

For a local setup using JSON storage, leave the Supabase values empty. **Remove the example placeholder credentials** rather than leaving them populated:

```dotenv
APP_RUNTIME_MODE=full
APP_DEMO_ALLOW_WRITES=false

NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
GOOGLE_MAPS_API_KEY=
```

Local records are stored in the ignored `.data/` directory. To use Supabase instead, follow [Supabase setup](#supabase-setup).

### 3. Install the browser and start

```bash
npx playwright install chromium
npm run dev
```

Open **[localhost:3000](http://localhost:3000)** for the landing page, or **[localhost:3000/dashboard](http://localhost:3000/dashboard)** for the workspace overview.

Start a search at `/search`, or open `/map-search` for a live browser session. Results appear in `/jobs` as lead packs and in `/businesses` as the shared business library.

<details>
<summary><strong>Preview the hosted demo locally</strong></summary>

In PowerShell, before starting the server:

```powershell
$env:APP_RUNTIME_MODE = "demo"
npm run dev
```

For macOS / Linux:

```bash
APP_RUNTIME_MODE=demo npm run dev
```

Demo mode needs Supabase to display saved research. It does not import local `.data/` files.

Stop the server before returning to full mode. In PowerShell, remove the temporary override with `Remove-Item Env:APP_RUNTIME_MODE`; in a POSIX shell, use `unset APP_RUNTIME_MODE`. Make sure `.env.local` also selects full mode, then restart.

</details>

## Configuration

The main settings are listed below. See [`.env.example`](.env.example) for the additional provider and crawler options.

| Variable | Purpose |
| --- | --- |
| `APP_RUNTIME_MODE` | `full` for local operation; `demo` to preview hosted limits. Vercel always selects demo mode. |
| `APP_DEMO_ALLOW_WRITES` | Defaults to `false`. Set `true` only for a private demo where editing and small API searches are intended. |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL. Leave empty when using the local JSON store. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase credential. Never give it a `NEXT_PUBLIC_` prefix. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Optional public client key. The server can run with the URL and service-role key alone. Database policies still apply to public access. |
| `GOOGLE_MAPS_API_KEY` | Server-only key for Google Places API (New). API usage is subject to your provider configuration and billing. |
| `BROWSER_DISCOVERY_ENABLED` | Enables local browser discovery when set to `true`. Demo mode still blocks browser work. |
| `ENRICHMENT_RESPECT_ROBOTS` | Controls the crawler's robots handling. |
| `ENRICHMENT_REMOTE_FALLBACK` / `JINA_API_KEY` | Optional remote-reader fallback for websites that cannot be fetched normally. |

`NEXT_PUBLIC_APP_RUNTIME_MODE` and `NEXT_PUBLIC_DEMO_ALLOW_WRITES` are supplied by `next.config.ts`. Do not configure those derived values manually.

### Supabase setup

1. Create a Supabase project.
2. Set its URL and server-only service-role key in your environment.
3. Run these migrations **in order** using the Supabase SQL Editor or your database migration workflow:

| Order | Migration |
| --- | --- |
| 1 | [`001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) - business records, contacts, socials, and websites |
| 2 | [`002_jobs_exports_settings.sql`](supabase/migrations/002_jobs_exports_settings.sql) - jobs, saved searches, exports, and settings |
| 3 | [`003_indexes_rls.sql`](supabase/migrations/003_indexes_rls.sql) - indexes and development access policies |

4. Restart the local app, or redeploy after setting hosted credentials.
5. Populate an isolated demo database with the research you intend to display.

Local JSON records are **not automatically migrated** into Supabase. The two storage backends also have differences in duplicate matching and how shared leads are associated with packs.

## Deploy on Vercel

The project includes [`vercel.json`](vercel.json) and automatically builds the limited demo mode on Vercel.

### Project settings

| Setting | Value |
| --- | --- |
| Framework Preset | **Next.js** |
| Root Directory | Repository root, containing `package.json` |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | Leave the Next.js default; do not set `out` |
| Function settings | Enable **Fluid Compute** |

Add these environment variables to the deployment:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=your-project-url
SUPABASE_SERVICE_ROLE_KEY=your-server-only-key
APP_DEMO_ALLOW_WRITES=false
```

- Remove old build commands that install Chromium. The Vercel demo does not need browser binaries.
- Keep the public demo read-only and use an isolated database containing only information you intend to share.
- Redeploy after changing environment variables or mode settings; matching interface capabilities are set at build time.
- The public landing page is `/`; the workspace overview is `/dashboard`.

For a **private demo**, enabling `APP_DEMO_ALLOW_WRITES=true` and configuring `GOOGLE_MAPS_API_KEY` also enables editing and Google Places searches capped at 20 results per request. **That switch is not authentication.** It does not enable browser scraping, enrichment, or resets.

The API uses one catch-all Next.js entry point. Vercel determines the final deployment packaging. Demo builds replace Playwright with an unavailable-browser module, and demo health checks do not launch Chromium.

### Hosting the full application elsewhere

Full remote operation needs a persistent Node.js process, Chromium with its system dependencies, sufficient memory, and persistent storage. Build with `npm run build` and start with `npm start` in full mode. A live map session is held in server memory and is lost when that process restarts; there is no durable scraping worker or job queue.

## Architecture

| Layer | Technology |
| --- | --- |
| Application | Next.js App Router, React, TypeScript |
| Interface | Tailwind CSS, semantic theme tokens, Lucide icons |
| Discovery | Google Places API (New), Playwright, OpenStreetMap fallback |
| Website research | Cheerio, Playwright fallback, contact and social extraction |
| Storage | Supabase / PostgreSQL or local JSON files |
| Maps | Leaflet and React Leaflet |
| Exports | CSV and ExcelJS |
| Verification | Node.js tests, ESLint, TypeScript, Playwright browser reviews |

```mermaid
flowchart LR
    UI[Landing & workspace] --> API[API dispatcher]
    API --> Discovery[Business discovery]
    Discovery --> Normalize[Normalize & match duplicates]
    Normalize --> Store[(Supabase or local JSON)]
    API --> Enrich[Website enrichment - local]
    Enrich --> Store
    Store --> UI
    Store --> Export[CSV / Excel]
```

### Project structure

```text
app/
  page.tsx                   Public landing page
  dashboard/                 Workspace overview
  search/                    Keyword/location search and bulk discovery
  map-search/                Live browser map scraper
  businesses/                Business library and profiles
  jobs/                      Lead packs and pack details
  saved-searches/            Reusable search recipes
  map/                       Saved-location explorer
  exports/                   Export defaults and downloads
  settings/                  General, connections, and data settings
  providers/                 Provider health and setup
  logs/                      Activity log
  api/[...path]/route.ts     Shared API entry point
components/                  Shell, branding, controls, dialogs, and maps
lib/
  api-handlers/              API implementations behind the dispatcher
  providers/                 Google Places and browser discovery
  enrichment/               Website fetching and crawling
  contacts/                  Contact extraction
  social/                    Social profile detection
  store.ts                   Supabase and JSON storage
  runtime-mode.ts            Shared deployment capabilities
  brand.ts / logo.ts         Grapper identity and vector masters
public/brand/                Downloadable logos and application icons
supabase/migrations/         Database schema and policies
scripts/                     Brand generation and browser review tools
tests/                       Unit and workspace behavior checks
docs/screenshots/            GitHub README screenshots
```

### Main routes

| Route | Purpose |
| --- | --- |
| `/` | Public landing page |
| `/dashboard` | Workspace overview |
| `/search` | New search and sequential bulk searches |
| `/map-search` | Local live map browser |
| `/businesses` / `/businesses/[id]` | Business library and editable profiles |
| `/jobs` / `/jobs/[id]` | Lead packs, results, and exports |
| `/saved-searches` | Reusable search recipes |
| `/map` | Saved locations |
| `/exports` | Export columns and full-library downloads |
| `/providers` | Connection health |
| `/logs` | Activity history |
| `/settings` | Appearance, setup guidance, and data management |

Existing `/api/...` URLs are preserved by [`app/api/[...path]/route.ts`](app/api/%5B...path%5D/route.ts); their implementations live in [`lib/api-handlers/`](lib/api-handlers/).

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build using webpack |
| `npm start` | Serve the existing production build |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript independently of the build |
| `npm test` / `npm run test:unit` | Run unit and workspace behavior tests |
| `npm run test:ui` | Review workspace screens and interactions in a running local full-mode app |
| `npm run test:landing` | Review the landing page, themes, navigation, and motion behavior |
| `npm run brand:assets` | Regenerate the downloadable brand assets |

Run TypeScript checks explicitly: the current Next.js configuration skips its in-build type worker to keep build memory bounded.

### Browser reviews

Start a built local app on port 3100, then run the review commands from another terminal:

```bash
# Terminal 1: build full mode, then start the review server
npm run build
npm start -- --port 3100
```

```bash
# Terminal 2
npm run test:ui
npm run test:landing
```

Make sure `APP_RUNTIME_MODE` is `full` and no `VERCEL=1` override is set for the workspace review. The workspace review supports a different origin through `UI_BASE_URL`; the landing review uses port 3100.

The reviews cover six widths - 360, 390, 768, 1024, 1280, and 1536 pixels - in both themes. They exercise navigation, dialogs, focus restoration, theme controls, loading/error/empty states, and responsive containment. Browser-review data is mocked; the workspace suite blocks external requests and does not run real scraping or modify production records. Screenshots and reports are written to the ignored `artifacts/design-review/` directory.

## Security and operational notes

- **No sign-in or per-user ownership layer is implemented.** Read-only demo guards are not an authentication system.
- The supplied database migrations include permissive development policies. Configure appropriate access policies before exposing anonymous database access or sharing sensitive records.
- Keep `.env.local`, service-role credentials, and local `.data/` files out of Git. The repository includes ignore rules for them.
- In the read-only demo, export-column preferences are saved in the browser rather than changing shared database settings.
- Scraping and enrichment depend on source availability, page structure, provider quotas, and your machine's resources. Long jobs execute in the application process, so a restart can interrupt them.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Playwright reports a missing executable locally | Run `npx playwright install chromium` after installing or updating dependencies. |
| The hosted demo shows no saved data | Check Supabase credentials, apply the migrations, and populate the demo database. Local JSON files are not uploaded. |
| Scraping or editing is disabled on Vercel | This is expected in the public read-only demo. Use local full mode, or configure the documented private-demo options. |
| A live map session stops | The server may have restarted or the browser may have closed. Launch a new local session and check server logs. |
| A request runs out of memory | Reduce the workload and concurrent browser activity; use a host with enough resources for full-mode scraping. |
| Changes to environment settings do not appear | Restart development, or rebuild and redeploy production. |

## Brand assets

The Grapper identity uses a curved **G** symbol with spreadsheet-inspired greens and dedicated flat, black, and white variants.

| Color | Hex |
| --- | --- |
| Primary green | `#107C41` |
| Forest | `#185C37` |
| Accent | `#21A366` |
| Ink | `#10251B` |
| Paper | `#F5FAF6` |

- [Download the brand kit](public/brand/grapper-brand-kit.zip) - SVG, transparent PNG, favicon, and mobile icons.
- [View the brand proof sheet](public/brand/brand-preview.png).
- Vector masters: [`lib/logo.ts`](lib/logo.ts); shared artwork: [`components/brand-symbol.tsx`](components/brand-symbol.tsx).
- Workspace theme tokens: [`app/globals.css`](app/globals.css).

The interface also includes adaptive light/dark artwork, semantic feedback colors, keyboard focus states, customized green scrollbars, and continuous brand animations. Floating artwork, orbiting workspace accents, and moving card icons start automatically without animation controls. Animations respect the device's reduced-motion preference. Earlier browser preferences are migrated into the `grapper.*` storage namespace automatically.

## Contributing

Keep changes focused, preserve local and demo behavior, and avoid committing credentials or collected business data. Include screenshots for interface changes and run the relevant lint, type, test, and build checks before opening a pull request.

**License:** No license file is currently included in this repository.

---

<div align="center">
  <strong>Grapper</strong> - Discover. Enrich. Organize. Export.<br>
  <a href="https://mygrapper.vercel.app">mygrapper.vercel.app</a>
</div>
