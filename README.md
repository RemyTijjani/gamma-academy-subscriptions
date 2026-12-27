# Gamma Academy Subscriptions

Frontend foundation for the Gamma Academy AI learning platform.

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
- Track, duration, and selected add-ons carry from the interactive track page into the enrollment summary.
- Enrollment summary recalculates totals as the student changes their choices.
- Manual renewal is clearly explained; no automatic recurring billing is represented.
- Checkout is intentionally not active until Stage 2.

## Stage 2 — Backend and integrations
- Secure student accounts and student dashboard.
- Admin dashboard and configurable track/add-on pricing.
- Payment provider integration, server-side payment verification, and webhook handling.
- Enrollment records, subscription expiry, and manual renewal workflow.
- Private Telegram group invitation and expiry-based access management.

## Local preview
Open `index.html` in a browser or use a static file server. No payment credentials or secrets belong in frontend files.
