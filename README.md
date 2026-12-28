# BuildSoftTech

Parent website of **BuildSoftTech** — Research · Publication · Training · Technology.
Sister site of [IJEPA](https://ijepa.vercel.app/) (International Journal of Engineering Practices and Applications), which BuildSoftTech publishes. Both sites share the same design language; this one uses an orange/beige palette, IJEPA uses blue/white.

## Stack

- Next.js 14 (App Router) + React 18 — frontend only for now; API routes can be added later for the backend
- Tailwind CSS 4 (`src/app/globals.css`) with the design from the Lovable project github.com/adityapatil-air/research-hub-next: warm paper background, navy ink, saffron accent, Fraunces headings over Work Sans. Shared page blocks live in `src/components/ui.jsx`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in .next/
npm start        # serve the production build
```

Deploy to Vercel as a Next.js project (auto-detected, no extra config).

## Admin panel

Sign-in is Supabase Auth for everyone (`/login`, `/register`). The admin is any profile with `role = 'admin'`; `/admin` and `/admin/*` require that role. From `/admin` the client edits the internship fee / duration / mode / next batch, the course list, the SCI/Scopus research-topic table, package fees and contact details, and (in progress on `dev`) manages courses, recordings, resources, internships, weekly reviews and certificates. See `docs/PLATFORM_PLAN.md`.

Setup:

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Copy `.env.example` to `.env.local` and fill `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`.
3. Register on the site, then run `update public.profiles set role = 'admin' where email = '<your email>';`.
4. Site settings are stored in the `site_settings` table (falls back to `.data/settings.json` locally when Supabase is not configured). Saving uses the signed-in admin's own access, not the service key.

Public pages are cached and refreshed when an admin saves (tags `settings` and `batches`), or after five minutes if the database was edited directly. Do not read cookies or `searchParams` in the root layout or public pages: that turns the cache off.

API: `GET /api/settings` (public), `PATCH /api/settings` (admin, `{ changes: { section: value } }`), `POST /auth/signout`.

## Testing against Supabase

```bash
npm run test:seed          # test admin + test student + [TEST] courses, internship, reviews, certificate
npm run test:permissions   # 43 checks of who can see and change what (visitor, student, admin)
npm run test:cleanup       # removes all [TEST] data and both test users
```

Test logins are written to `.data/test-accounts.json` (gitignored). `test:permissions` also writes `.data/test-cookies.json` with session cookies for page tests; delete it when done.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/data/site.js` | Contact details, IJEPA links, WhatsApp number, global disclaimer |
| `src/data/content.js` | All page copy from the client brief (services, packages, FAQs, lists) |
| `src/components/` | Header, Footer, Icon set, hero visual, shared building blocks, `admin/` dashboard |
| `src/data/defaults.js` | Default values for everything editable from `/admin` |
| `src/lib/` | Settings store (file or Supabase) and admin auth |
| `src/views/` | One file per route (`Audiences.jsx` and `Policies.jsx` hold several) |

## Photos

`public/images/` holds free Unsplash photos; sources are in `docs/PHOTO_CREDITS.md`. Course cards pick a photo from the course title (`coursePhoto` in `src/data/content.js`).

## Editable lists

Lectures, projects, journals, conferences, patents, certificates, chapter calls and books are described once in `src/components/admin/lists.js` and share one editor. Form fields live in `src/data/forms.js`. Run `supabase/005_enquiry_lead_status.sql` once to enable the Follow-up and Converted lead stages.

## Before launch

- Confirm the email address and WhatsApp number in `src/data/site.js`.
- Replace the placeholder research titles / fees in `COLLAB_TOPICS` and `PACKAGES` (`src/data/content.js`).
- Review the drafted Privacy, Terms and Refund policy texts in `src/views/Policies.jsx`.
- Set the three Supabase variables in the Vercel project settings before going live.
