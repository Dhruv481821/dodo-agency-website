# Agency website (configurable)

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4, with a Supabase (Postgres) database for project inquiries.
Deployed on Vercel. Brand name and contact details are configured with environment variables only.

## What is real and what is not
- **Inquiry form → saved in a Supabase database.** The visitor is redirected to `/thank-you` only after the API confirms the save
  (and the browser could store a short-lived success flag). If the database fails, is unconfigured, or rate limits you, an error is shown
  instead. Visiting `/thank-you` directly never claims an inquiry was sent.
- **WhatsApp** → "Continue on WhatsApp" opens a `wa.me` link with a draft message. It does **not** save anything and nothing is sent until you press Send in WhatsApp.
- **Email** → a plain `mailto:` link. No server-side email is sent (possible later enhancement).
- **Work** shows the studio's own projects with real screenshots (captured from local builds) inside CSS device frames. Each screenshot has a provenance caption. There are no clients, testimonials, prices or statistics. Source links appear only for verified repositories (`src/config/projects.ts`).
- **"Request a call"** opens WhatsApp with a prefilled message. There is no call-booking system.
- No analytics or tracking.

## Routes and design
| Route | Purpose |
|---|---|
| `/` | Home: hero, selected work, studio, how it works, FAQ |
| `/work` | The three projects in full |
| `/contact` | Inquiry form + WhatsApp / call request / email |
| `/thank-you` | Shown after a confirmed save (`noindex`, not in the sitemap) |
| `/privacy`, `/terms` | Summary cards plus the full text |
| 404 | Minimal robot + "404" page, outside the site layout (no header or footer) |

Light theme: tokens live in `src/app/globals.css` (`@theme`). Font: Inter, bundled in `src/app/fonts` (no third-party requests).
Pages are in the `(site)` route group so the 404 page can render without the header and footer.

## Local setup (Windows, beginner friendly)
1. Install Node.js LTS from https://nodejs.org (accept defaults). Open **PowerShell** in this folder.
2. `npm install`
3. Copy the example env file: `Copy-Item .env.example .env.local`, then edit `.env.local` in any editor.
4. `npm run dev` and open http://localhost:3000

## Environment variables
| Variable | Public? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_NAME` | yes | Agency name shown everywhere |
| `NEXT_PUBLIC_SITE_TAGLINE` | yes | Short description (optional) |
| `NEXT_PUBLIC_OWNER_NAME` | yes | Optional. Shown as "run by …" on the home and legal pages; hidden when empty |
| `NEXT_PUBLIC_SITE_URL` | yes | Final site URL, for SEO/share metadata |
| `NEXT_PUBLIC_CONTACT_EMAIL` | yes | Shows the email link when set |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | yes | Digits with country code; shows WhatsApp buttons when set |
| `NEXT_PUBLIC_SOCIAL_*` | yes | Optional https links (LinkedIn, GitHub, Instagram, X) |
| `SUPABASE_URL` | **no** | Supabase project URL |
| `SUPABASE_SECRET_KEY` | **no** | Supabase secret key, server only. Never share or commit it |
| `INQUIRY_HASH_SALT` | **no** | Random string (16+ chars) used to hash IPs for rate limiting |

Variables starting with `NEXT_PUBLIC_` are visible to every visitor. The three private ones are only read on the server.
Changing a `NEXT_PUBLIC_` value on Vercel requires a **redeploy** to take effect.

## Database setup (Supabase)
1. Create a free account and a new project at https://supabase.com (save the database password).
2. Open **SQL Editor** → **New query**, paste the contents of `supabase/migrations/0001_create_inquiries.sql`, click **Run**.
3. Open **Project Settings → API Keys**. Copy the project URL and the **secret** key into `.env.local` / Vercel.
4. Security model: Row Level Security is on with **no public policies**, and `anon`/`authenticated` privileges are revoked. Visitors
   cannot read, list or write the table directly. Only the server (secret key) writes inquiries.
5. View leads safely: Supabase dashboard → **Table Editor → inquiries** (requires your login).

## Deploy to Vercel
1. Push this folder to a GitHub repository (never commit `.env.local`; `.gitignore` already excludes it).
2. https://vercel.com → **Add New… → Project** → import the repository → framework is detected as Next.js.
3. Add every variable from the table above under **Environment Variables**, then **Deploy**.
4. Open the live site, submit a real test inquiry, and confirm the row appears in Supabase **Table Editor**.

## Scripts
`npm run dev` · `npm run build` · `npm run lint` · `npm run typecheck` · `npm test`

## Notes and limits
- Rate limit: 5 accepted inquiries per hashed IP per hour (stored in the database, so it survives serverless restarts).
- Honeypot field + same-origin check + 16 KB body cap + server-side validation (same Zod schema as the browser).
- Edit labels for project types, budgets and timelines in `src/config/inquiry-options.ts`.
- Privacy and Terms pages are plain-language drafts, not legal advice. Have them reviewed before relying on them.
