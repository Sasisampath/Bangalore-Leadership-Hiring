# Jazz Updates | Bangalore Leadership Hiring (Edition 01)

Mobile-first, static Next.js site that lists six curated senior leadership roles in Bangalore for the Instagram reel audience (comment **LINK** → DM → this page → employer listing). It is a curated directory, not a job portal: no sign-up, no forms, no backend.

Stack matches the JazzHQ reference repos: Next.js 16 (static export), React 19, TypeScript, local Inter font. No Tailwind, icon library or other runtime dependencies.

## Run

```sh
npm install
npm run dev          # http://localhost:3000
npm run check        # validate data, lint, typecheck, tests, production build
npm run validate:links   # live HTTP check of every application URL → docs/LINK_VALIDATION.md
```

Node 20.9+ (`.nvmrc` = 20).

## Deploy to Vercel

1. Import the GitHub repo in Vercel. The framework is detected as Next.js (also pinned in `vercel.json`); no environment variables are required.
2. Build command `npm run build`, output is the static export in `out/`.
3. Optional env vars:
   - `NEXT_PUBLIC_SITE_URL`: canonical origin once a domain is attached.
   - `NEXT_PUBLIC_ALLOW_INDEXING=true`: **the site is `noindex,nofollow` by default** (like the reference sites). Set this only when the page is approved for search.

Security headers and long-lived caching for `/assets/*` are set in `vercel.json`.

## Data and future editions

Hiring data lives apart from the UI in `src/data/editions/*.json` (types in `src/data/types.ts`). Each role has company, designation, experience, location, category, function, description, `applicationUrl`, `sourceUrl`, `postedOn`, `verifiedOn` and `status` (`open` / `closed` / `needs-review`). Recruiter-posted roles set `employerType: "recruiter"` plus a `recruiterNote`, and the card says so.

To add an edition (e.g. Chennai): add a new JSON file, append it in `src/data/editions/index.ts`, then run `npm run validate:data`. Do not overwrite old editions. The page renders the newest one. A role whose status is not `open` shows a visible "needs review" flag and `validate:data` warns about it.

Source of the current dataset: the reel project's approved `companies.json` (18 Dec 2026), re-verified live on 19 Dec 2026. See `docs/VERIFICATION.md`.

## Structure

```
src/app            layout, page, global CSS, icons, Inter
src/components     header, hero, directory (filters), card, JazzClub, disclaimer, footer
src/data           edition JSON, types, site constants (JazzClub URL, disclaimer, social)
scripts            validate-data, validate-links, data tests
docs               VERIFICATION.md, LINK_VALIDATION.md, UNRESOLVED.md
```

The JazzHQ reference repositories were treated as read-only.
