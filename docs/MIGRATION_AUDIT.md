# MakZeon platform migration: audit and verification

Date: 22 December 2026. Branch: `platform-migration`.
Source: `Amynwabu/upskillintech@bbeab93` (platform) and `Amynwabu/makzeon-website@4e80a8c` (previous MakZeon site).

## 1. Codebase audit

| | Previous MakZeon site | UpskillinTech platform (now MakZeon) |
|---|---|---|
| Structure | pnpm monorepo, app in `artifacts/makzeon` | Single app: `client/`, `server/`, `shared/`, `drizzle/` |
| Front end | React 19, Vite 7, Tailwind 4, wouter | React 19, Vite 7, Tailwind 4, wouter, tRPC client |
| Back end | 4 Netlify functions (contact, Stripe, Paystack, verify) | Express + tRPC (served as one Netlify function), Socket.IO |
| Data | None | PostgreSQL (Supabase) via Drizzle ORM — converted from MySQL on this branch |
| Email | Resend/SMTP (contact only) | Brevo for all email (was SendGrid + Brevo) |
| Auth | None | Supabase Auth (email link or Google) exchanged for a signed session cookie (`app_session_id`); was the Manus OAuth portal |
| Payments | Stripe GBP + Paystack NGN (masterclasses) | Stripe GBP (courses), webhooks with signature checks |
| Tests | None | Vitest, 75 tests |

Carried over from the previous MakZeon site: five pillars (`/services`), nine programmes and learning formats (`/training`), signature workshops (`/workshops`), masterclass checkout with Paystack (`/pay`, `/pay/success`, `netlify/functions/masterclass-*`).

## 2. Dependency audit (`pnpm audit`)

| | Production deps | All deps |
|---|---|---|
| UpskillinTech before | 102 (1 critical, 32 high) | 347 (9 critical, 166 high) |
| Previous MakZeon site | 22 (1 critical, 5 high) | n/a |
| This branch | **3 (0 critical, 1 high, 2 low)** | 21 (all dev tooling) |

Upgrades within the same major version: express 4.22, drizzle-orm 0.45, socket.io 4.8.4, zod 4.6, nanoid 5.1.16, AWS SDK, axios, vite 7.3, Tailwind 4.3, vitest 3.2, plus overrides for vulnerable transitive packages (dompurify, mermaid, lodash, qs, ws, engine.io, body-parser, path-to-regexp, proxy-addr, tar, rollup and others). `netlify-cli` was removed from devDependencies (use `npx netlify-cli`).

Remaining production advisories: `parse5` and `katex`, both inside `streamdown` (markdown rendering in the AI chat box). Fixing them needs a `streamdown` major upgrade; risk is denial of service in the browser only.

Secret scan of both repositories and recent history: no live keys found (only `sk_test_placeholder` in a test).

## 3. Branding

- All customer-facing "UpskillinTech" text, emails, certificates, calendar files, metadata and social links replaced with MakZeon (`info@makzeon.com`, `makzeon.com`, LinkedIn `company/makzeon`).
- Original UpskillinTech colour system kept (olive green `#859D30`, dark green-black surfaces); MakZeon pages recoloured to match.
- New MakZeon "M" mark, favicons and web manifest.
- Kept on purpose for data compatibility: the default webinar IP-hash salt (`upskillintech-webinar`) and the session cookie name.
- "Login with Manus" wording in an unused dialog replaced with "Sign in".

## 4. Navigation

Main: Home, What We Do, Training, Workshops, AI for Business, Resources (Resources Hub, Programmes & Courses, Consultancy, AI Guides, Webinars, Blog), About, plus a "Book a Call" button. Footer adds Training, Workshops, Book a Masterclass and What We Do. Redirects: `/projects` → `/workshops`, `/insights` → `/resources/blog`, `/payment` → `/pay`.

## 5. Workflow verification

Run against PostgreSQL 16 set up exactly like the live Supabase database (webinar tables from `supabase/001_webinar.sql` plus an existing registration), then migrated, using `pnpm smoke` (`scripts/smoke-test.ts`): **33 of 33 checks passed**. The existing registration was kept.

| Area | Checked |
|---|---|
| Auth | Signed-out state; session cookie sign-in; protected routes reject anonymous users; admin routes reject normal users and allow admins; logout clears the cookie |
| Contact & newsletter | Contact form submits and validates input; newsletter stores subscribers |
| Webinars | Published webinar loads; registration stored; confirmation + 2 reminders queued; duplicates and honeypot bots blocked; admin list, CSV export, attendance and resend; queue processor fails safely when Brevo is not configured |
| Learning | Course catalogue; free course enrolment; enrolment shows in My Learning; module completion records progress |
| Payments | Course checkout refuses safely when Stripe is off; masterclass Stripe and Paystack checkouts return payment links and charge the server-side price (2 seats × ₦75,000 = 15,000,000 kobo); unknown masterclass, seat limit and unknown provider rejected; clear message when keys are missing |

Database integration tests (`RUN_DATABASE_INTEGRATION_TESTS=true`): 74 passed, 2 skipped (SendGrid live tests).

Not verifiable without live credentials: the external OAuth portal sign-in, real Stripe/Paystack charges and webhooks, and actual email delivery. These need checking on a Netlify deploy preview with test keys.

## 6. Fixes made during verification

- **Owner notifications no longer break forms off Manus hosting.** The contact form, newsletter and consultation forms threw a server error when the Manus notification service was not configured. They now email `OWNER_NOTIFICATION_EMAIL` through SendGrid instead and never fail the visitor's request.
- **Legacy webinar registration returned id 0.** Fixed (now uses `RETURNING id`).
- Admin email pages now sit behind the sign-in guard (their APIs were already admin-only).
- Security headers added in `netlify.toml` (frame, content-type, referrer, permissions, HSTS).
- Pinch zoom re-enabled (removed `maximum-scale=1`).

## 6a. Database: MySQL to PostgreSQL (Supabase)

UpskillinTech's live `DATABASE_URL` points at Supabase PostgreSQL, but only the webinar feature could use it; accounts, courses, newsletter and payments were written for MySQL and could not connect. On this branch the whole platform uses PostgreSQL:

- `drizzle/schema.ts` uses `pg-core`. The four webinar tables map to Supabase's existing snake_case columns; all other tables keep their camelCase column names.
- `server/db.ts` uses the `postgres` driver (TLS for hosted databases, `prepare: false` for the Supabase pooler).
- MySQL-only calls replaced: `onDuplicateKeyUpdate` → `onConflictDoUpdate`, `insertId`/`affectedRows` → `RETURNING`, `LIKE` → `ILIKE`, raw SQL column names updated.
- One baseline migration, `drizzle/0000_postgres_baseline.sql`, replaces the 13 MySQL migrations. It is idempotent: on the live database it skips the existing webinar tables, adds the missing columns, relaxes `NOT NULL` where the platform stores legacy rows, and creates the remaining 27 tables. Verified on a fresh database, on a Supabase-like database with existing data, and by running it twice; `drizzle-kit` reports no schema drift.
- Dev tooling (seed and payment scripts, `docker-compose.dev.yml`, `.env.example`, Stripe setup doc) updated; `mysql2` removed.

## 6b. Sign-in (Supabase Auth) and email (Brevo)

- **Sign-in**: `/login` offers an email sign-in link or Google through Supabase Auth. `/auth/callback` finishes the PKCE exchange in the browser and posts the access token to `POST /api/auth/supabase`, which verifies it with Supabase, requires a confirmed email, creates or updates the user (`openId` = `supabase:<id>`) and sets the existing HttpOnly session cookie. Every other auth check is unchanged. `OWNER_EMAIL` makes listed emails admins. The session cookie is now `SameSite=Lax`. Navbar shows "Sign in" or "My Learning".
- **Email**: one Brevo sender (`server/_core/brevo.ts`) now serves the newsletter, password/event emails (with calendar attachments), owner notifications and webinars. SendGrid removed.
- Verified with a fake Supabase server in a real browser: signed-out redirect, email link request, callback, session cookie, admin by email, logout, expired link. Unit tests cover the token exchange (valid, invalid, unconfirmed, missing) and the Brevo request (sender, reply-to, attachment, errors).
- Not changed: the SendGrid event-webhook analytics endpoint (`server/webhooks/sendgrid.ts`) receives no events from Brevo; the dashboard's module counts are placeholder values from UpskillinTech (name, XP and streak now come from the signed-in user).

## 7. Regression

- Typecheck clean; 64 unit tests pass (73 with the database).
- Production build and all Netlify functions bundle.
- All 57 routes load in a browser with no script errors and no UpskillinTech or Manus text.

## 8. Known issues inherited from UpskillinTech (not changed)

- The placeholder webinar date (8 Aug 2026) is in the past. (The broken course/instructor/blog seed scripts were converted to working `.ts` scripts on this branch.)
- About-page figures (1,000+ trained, 2,500+ members) and testimonials are UpskillinTech's; masterclass prices are placeholders.

## 9. Before merging

1. Netlify: clear the base directory (was `artifacts/makzeon`).
2. Set environment variables from `.env.example` (database, JWT secret, OAuth, SendGrid, Brevo, Stripe, Paystack, site URLs).
3. Point `DATABASE_URL` at the UpskillinTech Supabase database and run `pnpm db:migrate` once. It keeps the existing webinar tables and data and creates the other tables.
4. On the deploy preview, test sign-in, a Stripe test payment, a Paystack test payment, a webinar registration email and the contact form email.
