# OKE OGUN LEARN

**Prepare Better. Understand Deeper. Achieve More.**

A production-ready educational platform for SS1–SS3 students and exam candidates preparing for WAEC, NECO and JAMB.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — brand palette (navy `#0B1F4D`, blue `#1769AA`, teal `#08A6A6`, gold `#F59E0B`), Inter (body) + Manrope (headings)
- **Prisma ORM** — PostgreSQL in production (Supabase), SQLite for local preview
- **Auth** — bcrypt password hashing + signed JWT session cookies (httpOnly), server-side role re-verification on every privileged operation
- **KaTeX** for mathematical expressions, **Lucide** icons

## Feature map (Phase 1 — delivered)

| Area | Status |
| --- | --- |
| Public website (home, about, courses, course detail, contact, FAQ, privacy, terms) | Done |
| Registration with full profile + unique registration ID (`OGL-2027-0001` format) | Done |
| Bank-transfer payment workflow (reference, bank details, WhatsApp receipt deep link) | Done |
| Admin payment verification (approve/reject with reasons, audit logged, notifications) | Done |
| Course entitlements enforced per course (combined package grants both) | Done |
| Student dashboard (profile, courses, expiry countdown, payment status, announcements) | Done |
| Admin console (overview stats, students, payments, courses, settings, sessions, audit) | Done |
| Free CBT practice engine (12 subjects, timed modes, flag-for-review, server-side marking, guest daily limit 10) | Done |
| Memory Box (search, filters, flashcard reveal, bookmarks) | Done |
| JAMB coming-soon page with waitlist | Done |
| Super Admin one-time secure setup (no hardcoded credentials) | Done |

Phase 2 (LMS, live classes, instructor dashboard) and Phase 3 (full question-bank import, 12,000-question tuned bank) are live. Phase 4 (certificates + analytics) is live: auto-issued PDF certificates with public verification at /verify, student performance analytics (subject bars, score trend, topic strengths/weaknesses, WAEC grade distribution) and instructor course analytics.

## Quick start (local)

```bash
npm install
cp .env.example .env          # set DATABASE_URL + AUTH_SECRET + SETUP_TOKEN
npm run db:push               # create tables
npm run db:seed               # courses, settings, subjects, questions, memory box
npx tsx scripts/create-admin.ts "First" "Last" email@domain.com "+2348000000000"
npm run dev
```

Or use the one-time web setup at `/setup-admin` with the `SETUP_TOKEN` value from `.env`.

> **Never commit `.env`.** Passwords are never stored in plain text — the admin script prints a generated password once.

## Repository layout

```
prisma/schema.prisma       # full data model
prisma/seed.ts             # courses, settings, 12 subjects, practice bank, memory box
supabase/migrations/       # production PostgreSQL migration + RLS policies
src/lib/                   # db, auth, entitlements, settings, audit, rate-limit
src/app/(public)/          # marketing site + free CBT + memory box + JAMB
src/app/dashboard/         # student portal
src/app/admin/             # admin console (server-side role enforced)
src/app/api/cbt/           # question delivery + marking APIs
src/app/actions/           # server actions (auth, admin, student, waitlist)
src/middleware.ts          # edge route protection
scripts/create-admin.ts    # staff account tooling
```

## Security model

- Every admin mutation calls `requireRole([...])` which re-reads the user's role from the database — JWT claims alone never grant access.
- Course content checks go through `hasActiveEntitlement(userId, courseSlug)` server-side; entitlements are enforced per course.
- Payment activation only happens through the admin approve action — never automatically from screenshots.
- Guest CBT answers are never sent to the client; marking happens on the server.
- Audit log records every administrative action (actor, action, entity, timestamp).
- Rate limiting on register/login/waitlist/CBT endpoints (in-memory; see DEPLOYMENT.md for multi-instance notes).

See `DEPLOYMENT.md` for Supabase + Vercel deployment.


## Feature map (Phase 4 — delivered)

| Area | Status |
| --- | --- |
| Certificates auto-issued at 80% real lesson completion (configurable) | Done |
| Dependency-free PDF certificate generator (branded, landscape A4) | Done |
| Public certificate verification page /verify/<code> | Done |
| Admin certificate registry with search + PDF access | Done |
| Student performance analytics (/dashboard/analytics) | Done |
| Instructor course analytics (/instructor/analytics) | Done |
| Difficulty mix tuned to WAEC/NECO pyramid: 25% EASY / 50% MEDIUM / 25% HARD per subject | Done |
| JAMB: still COMING SOON — not activated (as directed) | Done |
