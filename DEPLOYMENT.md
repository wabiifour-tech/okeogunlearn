# Deployment Guide — Oke Ogun Learn on Supabase + Vercel

This guide takes the application to production: GitHub source control at
`wabiifour-tech/okeogunlearn`, a Supabase PostgreSQL database and Vercel hosting.

## What you need

| Item | Where to get it | Used for |
| --- | --- | --- |
| Supabase project | https://supabase.com → New project | PostgreSQL database |
| Supabase database URL | Supabase → Project Settings → Database → Connection string (Transaction pooler, port 6543) | `DATABASE_URL` |
| GitHub repository | https://github.com/wabiifour-tech/okeogunlearn | Source control |
| Vercel account | https://vercel.com (sign in with GitHub) | Hosting |

## Step 1 — Push this code to GitHub

**Status: done.** `main` on `wabiifour-tech/okeogunlearn` carries the
production launch commit. The steps below are kept for reference only.

The working copy here is a ready git repository (branch `main`). Two ways to
get it into `wabiifour-tech/okeogunlearn`:

**Option A — git bundle (recommended).** Download
`okeogun-learn.bundle` (provided alongside this guide), then on your machine:

```bash
git clone okeogun-learn.bundle -b main okeogunlearn
cd okeogunlearn
git remote set-url origin https://github.com/wabiifour-tech/okeogunlearn.git
git push -u origin main --force
```

(`--force` replaces the older v4 draft that currently sits in the repo. If you
want to keep that history, omit `--force` and merge instead — but the current
repo content is an outdated draft and also has a committed `.env` you should
remove; see the security note below.)

**Option B — upload the zip.** Download `okeogun-learn-src.zip`, extract it,
then on github.com → your repo → *Add file → Upload everything* and commit
(keeps only files, not git history).

> **Security note:** the existing public repo contains a committed `.env`
> with a `DATABASE_URL`. After replacing the code, rotate that database
> password in its provider dashboard — it was publicly exposed.

`.gitignore` already excludes `.env*`, `*.db`, `node_modules`, `.next` and
`.vercel`. Never commit credentials or private keys.

## Step 2 — Create the Supabase project

1. Create a project (choose a region close to Nigeria, e.g. `eu-west-2` London
   or `eu-central-1`).
2. Save the database password securely.
3. Copy the **Transaction pooler** connection string. It looks like:
   ```
   postgresql://postgres.<project-ref>:<password>@aws-0-<region>.pooler.supabase.com:6543/postgres
   ```

## Step 3 — Create the database schema + seed (one paste, no tools)

In Supabase: **SQL Editor → New query** → paste the entire contents of
`supabase/migrations/okeogun-setup.sql` → **Run**. That single tested file
creates every table, index, the deny-by-default Row Level Security policies
and all seed data. No Node.js, no npm, no git needed.

(Schema-only alternative for developers: paste
`supabase/migrations/001_initial_schema.sql`, then run `npm run db:seed`
from a cloned repo with `DATABASE_URL` set.)

The seed creates the two paid courses at the current prices:
**Mathematics ₦3,000 · English Language ₦3,000 · Combined package ₦5,000**
(12 months access each; prices are editable later under `/admin/courses`).

## Step 4 — Deploy to Vercel

1. On https://vercel.com → **Add New → Project** → import
   `wabiifour-tech/okeogunlearn`.
2. Framework preset: **Next.js** (auto-detected). Build command and install
   need no changes — `postinstall` runs `prisma generate` automatically.
3. Add environment variables:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | your Supabase pooler connection string |
| `AUTH_SECRET` | `openssl rand -base64 32` output |
| `SETUP_TOKEN` | a long random string, used once at `/setup-admin` |

4. Deploy.

## Step 5 — Create the first Super Admin

Two supported options — no credentials are hardcoded anywhere:

- **Web setup (recommended):** visit `https://your-domain.vercel.app/setup-admin`,
  enter the `SETUP_TOKEN` and the owner details. The page disables itself after
  the first Super Admin exists.
- **CLI:** `npx tsx scripts/create-admin.ts "First" "Last" email@domain.com "+234..."`
  — prints a generated password once. Change it after first login.

Then log in at `/login` and you are redirected to `/admin`.

## Step 6 — Post-deployment configuration (admin UI, no code changes)

Open `/admin/settings` and confirm:

- Bank name(s), account name and account number (payment destination)
- WhatsApp number, phone numbers, email
- Current academic session (2026/2027) and examination years
- Guest/student daily CBT limits
- JAMB programme status (`COMING_SOON` — the JAMB section stays deactivated
  until you switch this to `ACTIVE`)
- Registration open/closed

Course prices and access durations live under `/admin/courses`.

## Local development (SQLite, no Supabase needed)

`prisma/schema.sqlite.prisma` mirrors the models for a local `file:` database:

```bash
npm install
npm run db:push:sqlite
npm run db:seed
npm run dev
```

## Multi-instance notes

- The rate limiter is in-memory per instance. On Vercel serverless this is
  per-lambda; for strict global limits, move the store to Upstash Redis or a
  Supabase table (swap `src/lib/rate-limit.ts` — the interface is one function).
- Sessions are stateless JWTs (7-day expiry) — no server-side session store needed.
- Payments are verified manually against bank credit by design (bank transfer
  only). No payment gateway credentials are required.
- The AI tutor uses the platform LLM gateway when available and transparently
  falls back to a deterministic local tutor — AI is never a hard dependency.
