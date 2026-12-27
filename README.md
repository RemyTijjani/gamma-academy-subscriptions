# Gamma Academy Subscriptions

Frontend and backend foundation for the Gamma Academy AI learning platform.

## Stage 1 — Frontend
- Responsive landing page, track overview, full syllabus, enrollment, and FAQ pages.
- Consistent dark-purple visual system, typography, navigation, and footer.
- Three confirmed tracks and all subscription prices:
  - AI Video & Content: $45 / $85 / $120 (1 / 2 / 3 months)
  - AI Automation: $110 / $200 / $280
  - AI Web & Virtual Skills: $150 / $270 / $380
- Optional learning support add-ons on all three track cards and the enrollment page:
  - Private Q&A: +$10
  - Weekly Reviews: +$15
- Add-ons are one-time additions to the selected enrollment total, not monthly fees.
- Manual renewal only; no automatic recurring billing.

## Stage 2 — Backend foundation (in progress)
- Existing Cloudflare Worker: `private-class-subscriptions`.
- Existing D1 database: `private-class-subscriptions-db`.
- Catalog API exposes the three approved tracks, nine duration prices, and two optional add-ons.
- Student registration and login pages use PBKDF2 password hashing and 14-day server-side sessions.
- Same-origin Vercel `/api/*` rewrite proxies requests to the Cloudflare Worker.
- Shared frontend API helper: `assets/api.js`.
- Student dashboard displays enrollment, subscription, and payment records.
- Database includes student, session, track pricing, add-on, enrollment, payment, subscription, admin, webhook, and Telegram membership structures.
- Payment processing, admin interface, payment verification, scheduled expiry, and Telegram automation are not yet activated.

## API routes currently implemented
- `GET /api/catalog`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `POST /api/enrollments` (creates a draft enrollment using server-side prices)
- `GET /api/student/overview`
- `GET /health`

## Payment and security notes
- Paystack and CoinRemitter credentials must be configured as server-side Worker secrets before payment endpoints are enabled.
- No payment secrets, Telegram bot token, or admin bootstrap credentials belong in frontend files or Git.
- Paystack checkout must be verified server-side before a subscription is activated.
- Renewals remain manual; access expires at the end of the paid period unless renewed.

## Local preview
Open `index.html` in a browser or use a static file server. The API helper expects the Vercel same-origin `/api` rewrite; for local API work, use a local proxy or configure the API origin outside committed frontend code.
