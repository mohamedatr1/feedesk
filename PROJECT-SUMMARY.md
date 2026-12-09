# FeeDesk — Project Summary

> **A complete fee-statement and reminder platform for a private school** — deterministic Excel/PDF import, human financial review, governed campaign approval with immutable snapshots, and a safety-first messaging control plane. Bilingual English/Arabic UI (English by default), deployed live on Vercel Services with Neon Postgres.

| | |
|---|---|
| **Live demo** | https://feedesk-one.vercel.app |
| **Source code** | https://github.com/mohamedatr1/feedesk |
| **Stack** | Next.js 16 · React 19 · TypeScript · Tailwind CSS · FastAPI · SQLAlchemy · Alembic · PostgreSQL (Neon) |
| **UI languages** | English (default, LTR) and Arabic (RTL) — switchable per browser via the globe menu |
| **Demo data** | Fully English, professional synthetic dataset: *Al-Noor Private School* |
| **Backend tests** | 425 passing · Ruff clean · TypeScript check & production build clean |

> Demo logins are intentionally **not** published in this repository. The live site has the seeded `admin` account and a read-oriented `client_demo` viewing account; credentials are held by the project owner and can be provided on request — or run the project locally (see [Local development](#8-local-development)) and use the seeded administrator from your own `.env.local`.

---

## 1. The problem

Private schools bill hundreds of families every term from messy Excel/PDF statements. Doing reminders by hand means:

- copying balances into chat apps with no audit trail,
- no consistent Arabic/English wording, no record of who approved what,
- duplicate or wrong-currency messages, and no way to prove what was sent.

**FeeDesk replaces that with one controlled pipeline:** import the statement file → review every row → confirm balances → build a reminder campaign → approve it under an immutable snapshot → track delivery in a read-only operations console. Nothing is sent without an explicit human approval, and every step is audit-logged.

## 2. End-to-end workflow

1. **Import** — Upload `.xlsx` or `.pdf` statements. The parser handles multi-sheet workbooks (with auto-selection), merged headers, custom/headerless layouts, currency inference, Arabic-Indic digits, and scanned PDFs via assisted local OCR (human review mandatory). Duplicate files are detected by SHA-256 with an override-reason flow.
2. **Map & stage** — Columns are auto-suggested (Arabic or English headers) and manually overridable. Rows are staged raw + normalized with full source provenance (file, sheet, page, source row).
3. **Review** — A review ledger validates money (decimal-safe, never float), phones (E.164), currencies, duplicates, and totals. Rows can be edited, excluded in bulk, or have guardians manually resolved; ambiguous guardians block confirmation until resolved.
4. **Confirm** — Transactional, idempotent confirmation creates guardians, contacts, students, relationships, and fee balances — no phone-only merges.
5. **Campaign** — Build a reminder campaign from a confirmed import: eligibility exclusions (zero/negative balances, missing currency/phone, inactive guardians), per-currency totals, shared-phone warnings, and a versioned message template with deterministic rendering and unknown-variable blockers.
6. **Approve** — Submission and admin approval (with per-user approval permission, warning acknowledgment, and revision checks) freeze an **immutable snapshot** (canonical SHA-256): recipients, exclusions, warnings, and template version. Approval creates pending messages/jobs transactionally and makes no provider call.
7. **Send & operate** — A PostgreSQL worker (SKIP LOCKED, leases/heartbeats, retries with backoff, timeout → *unknown* instead of blind resend, idempotency keys) delivers through a provider port (fake adapter today; Rasel adapter implemented behind mocked tests). The operations console shows queue depth, due/stale jobs, failures vs unknown outcomes, and provider health — read-only, with masked phone numbers only.

## 3. Feature tour

**Dashboard** — Outstanding totals per currency (SYP/USD) with 30-day trend sparklines, guardians with balances, statements awaiting review, campaigns awaiting approval, supporting metrics, a needs-action feed, provider status card, and recent activity.

**Statements** — Import history with status filters, upload wizard (dropzone → sheet selection → column mapping → staged result), detail view with mapping/warnings, and the review ledger (search, filters, row editing, bulk exclusion, guardian resolution dialog, confirm/cancel with audit).

**Campaigns** — List with status filters and per-currency totals; builder with confirmed-import picker, template selection, eligibility counts, exclusions and warnings; detail view with facts, snapshot hash, recipient/excluded tables, and message preview; submit → approve/cancel dialogs; results view with delivery counts.

**Messages** — Searchable/filterable message log (status, campaign, destination), detail view with body snapshot, destination card, status timeline/attempts, provider references, and redacted payload — strictly no send/resend controls.

**Operations (admin)** — Queue now (pending/claimed/retry/due-now/stale), message outcomes (failed / unknown / needs reconciliation / unprocessed provider events), due and stale job tables, issue lists that explicitly warn *unknown ≠ failed* (never auto-resend), and the provider credential strip.

**Settings** — School settings (name, currency, symbol, locale, timezone, contacts, limits); messaging provider panel with encrypted credential rotation/revoke, balance preflight, and allowlisted dry-run test-send; user management (roles, job titles, per-user campaign-approval grant, deactivate, password reset); message templates with version retention, activation, variable palette, and readiness checks.

**Audit log (admin)** — Append-only audit trail (database triggers block updates/deletes) with localized action/entity/status vocabulary.

## 4. Architecture

```
┌──────────────────────────────────────────────────────────────┐
│ Browser (Next.js 16 / React 19)                              │
│  bilingual UI · English default · Arabic RTL                 │
└──────────────┬───────────────────────────────────────────────┘
               │  /api/*  (Next.js bridge route, forwards
               │           cookies + CSRF, retries safe GETs)
┌──────────────▼───────────────────────────────────────────────┐
│ FastAPI service (apps/api)                                   │
│  auth · RBAC · imports · campaigns · messaging · ops · audit │
└──────┬───────────────────────────────┬───────────────────────┘
       │ SQLAlchemy / Alembic          │ provider port
┌──────▼──────────────┐        ┌───────▼───────────────────────┐
│ PostgreSQL (Neon)   │        │ Fake provider (live-ready)    │
│  append-only audit  │        │ Rasel adapter (mocked)        │
│  immutable snapshots│        │ PostgreSQL worker (SKIP LOCKED)│
└─────────────────────┘        └───────────────────────────────┘
```

- **Monorepo:** `apps/web` (Next.js), `apps/api` (FastAPI + worker in `app/worker.py`), `apps/worker` (deployment assets), `infra/compose` (production-like Docker stack), `docs/` (milestones M0–M6, ADRs, runbooks), `scripts/`.
- **Vercel Services deployment:** `web` is the only public service; `api` is private and reached through a service binding injected as `API_URL`. The catch-all rewrite sends public traffic to `web`. Neon Postgres (`feedesk-production`, `iad1`) is connected to Production. A build hook (`apps/api/vercel_build.py`) runs migrations and the idempotent seed on every build.
- **Money:** decimal strings end-to-end; grouping is presentation-only. No cross-currency aggregation, ever.
- **i18n:** a small typed dictionary/copy-module layer (`lib/i18n.tsx`, `lib/copy/*`) with `Record<keyof ar, string>` parity checks, locale-aware dates (`Intl`), API-error localization (`message` vs `message_ar`), and bilingual per-route document titles. English mode contains no Arabic UI chrome; the Arabic UI remains fully functional.

## 5. Security & integrity highlights

- Argon2id password hashing, server-side sessions with expiry, persistent login lockout, CSRF on every mutating route (with negative tests).
- Backend RBAC (Administrator/Staff) plus a per-user `can_approve_campaigns` grant; last-admin and self-demotion safeguards; a full 52-route permission/CSRF/identity matrix test.
- Append-only audit table enforced by `UPDATE`/`DELETE`/`TRUNCATE` triggers; campaign recipients immutable after approval by trigger; canonical SHA-256 approval snapshots.
- Provider credentials encrypted at rest (Fernet), never returned to the browser; credential rotation/revoke, balance preflight, allowlisted test-send, and per-actor throttling.
- Privacy by design: masked phone numbers in operations views, no message-body exposure in ops, OCR rows require human review, unknown delivery outcomes are never blindly resent.

## 6. Live demo data (portfolio-ready)

The production database contains a clean, fully English synthetic dataset — *Al-Noor Private School* — so the deployed site can be explored end-to-end with zero Arabic text (the only Arabic left in the database is inside immutable audit payloads, which the UI never displays):

| Data | Count |
|---|---|
| Guardians / students | 226 / 220 |
| Fee balances | 441 (SYP 347,220,070.75 · USD 65,933.75 outstanding) |
| Statement imports (staged rows) | 52 batches (443 rows) |
| Campaigns | 54 (46 completed, 2 awaiting approval, 2 drafts, 4 cancelled) |
| Messages / send jobs | 346 (all with English body snapshots) |
| Templates | 4 versions, 1 active (“Tuition Fee Reminder”) |
| Users | 2 (`admin`, `client_demo`) |

Dashboard totals, campaign counts, message history, templates, users, settings, and audit all render from this dataset. A full pre-conversion backup is kept locally (gitignored) by the project owner.

## 7. Testing & quality evidence

- **425 backend tests passing** (M1–M4 foundation, M5 hardening, PDF layout edge cases, full permission matrix), Ruff clean, `alembic check` clean.
- **Synthetic acceptance:** 26 fixtures (15 XLSX + 11 PDF) end-to-end — 26/26 imports, 211 rows staged, 16/16 campaigns completed through the fake worker, 139/139 messages delivered (`docs/m2/synthetic-acceptance.md`).
- **Frontend:** TypeScript strict check and production build clean; browser-verified flows (import review, campaign approval, messages/results, operations, mobile layouts) with zero console errors; full-route English-mode scans return zero Arabic characters.
- Load/chaos coverage for the worker: reclaim/stale-result fencing, one-send concurrency, retry/timeout, pacing.

## 8. Local development

Prerequisites: Python 3.10+ (repo venv at `.venv`), Node.js 24+, PostgreSQL 16 binaries (`F:\PostgreSQL\16\bin` on the dev workstation; Docker Compose stack also provided in `infra/compose`).

```powershell
# Database (local cluster on port 55432, data in .local/pgdata)
& 'F:\PostgreSQL\16\bin\pg_ctl.exe' -D 'F:\FeeDesk\.local\pgdata' -o '-p 55432 -c listen_addresses=127.0.0.1' -l 'F:\FeeDesk\.local\pg.log' start

# Backend
Set-Location F:\FeeDesk\apps\api
& F:\FeeDesk\.venv\Scripts\python.exe -m alembic upgrade head
& F:\FeeDesk\.venv\Scripts\python.exe -m app.seed
& F:\FeeDesk\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000

# Frontend
Set-Location F:\FeeDesk\apps\web
npm install
npm run dev        # http://localhost:3000  →  /login
```

Copy `.env.example` to `.env.local` first and set `SESSION_SECRET`, `DATABASE_URL`, `SEED_ADMIN_PASSWORD`, and provider keys as needed (never commit secrets). Checks: backend `pytest -q` + Ruff; frontend `npm run typecheck` + `npm run build`. Full details in [`README.md`](README.md).

## 9. Status, limitations & roadmap

**Implemented:** M1 foundation, M2 import, M3 campaigns/approval, M4 messaging foundation + control plane, pre-G4 hardening, live Vercel deployment with the English demo dataset.

**Honest limitations (by design or pending gates):**

- **Live SMS is disabled** — the Rasel route is verified but G0 (sender approval, Syrian test numbers, pricing/segment confirmation) blocks real sends; the fake provider and mocked Rasel tests are used until then.
- On Vercel, uploads are ephemeral (`/tmp`), OCR is disabled (no Tesseract runtime), and the messaging worker does not run — production needs object storage and a worker/cron strategy.
- No custom domain, backups/monitoring automation, or Preview database yet.
- Formal gates G1–G5 remain open pending real school samples, school copy/currency/retention sign-off, and UAT with school staff.

**Next steps:** object storage for uploads, worker hosting strategy, Neon backups + restore drill, monitoring/alerts, custom domain, then real-sample acceptance and controlled pilot (see `docs/m5/uat-plan.md` and the runbooks in `docs/runbooks/`).

## 10. Documentation map

| Need | Start here |
|---|---|
| This overview | `PROJECT-SUMMARY.md` (this file) |
| Setup, checks, implemented features | [`README.md`](README.md) |
| Delivery status by milestone | [`docs/progress.md`](docs/progress.md) |
| Deployment architecture & live record | [`docs/deployment/vercel.md`](docs/deployment/vercel.md) · [`docs/deployment/vercel-deployment.md`](docs/deployment/vercel-deployment.md) |
| Milestone evidence (M0–M6) | `docs/m0/` … `docs/m6/` |
| Architecture decisions | `docs/adr/0001`–`0008` |
| Operators | `docs/runbooks/` (backup/restore, key rotation, worker recovery, outages) |

Historical milestone documents (`docs/m0`–`docs/m6`, ADRs, design records) are preserved as point-in-time records; the living status lives in `README.md`, `docs/progress.md`, the deployment record addendum, and this summary.
