# Review Log — SD3781 Assignment 2 (Airbnb Redesign)

**Student:** Wan Kwun Fung
**Submission folder / ZIP:** `Wan Kwun Fung-A2` (rename to include your English name per the brief, e.g. `Wan Kwun Fung <English>-A2`)
**Date:** 10 December 2026

## Deliverable links (first page)

| # | Deliverable | Link | Opens without login? |
|---|---|---|---|
| 1 | Figma design file | https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community- | yes (public link) |
| 2 | Storybook (deployed) | _pending deploy_ | to verify |
| 3 | Live website (Vercel) | _pending deploy_ | to verify |
| 4 | Source repository (GitHub) | _pending push_ | to verify (public repo) |

## Screens
- Home `/` — hero slideshow (3 photos, 6s intro, 5s hold, 800ms alternating slide), Status carousel (6 reservations, 3/page, arrows), Stay in Seoul (24 listings, category chips, pager, hearts), Inspiration, Footer.
- Listing Detail `/detail` — gallery (640/296/368), info row, highlights, host, bedrooms, description, sticky booking card; Reserve → `/booking`.
- Booking Confirmation `/booking` — confirmation + price breakdown passed from Detail.

## Design-system conformance
- Primary `#304C53`; background `#FAF9F6`; Open Sans 400/700; 16px minimum text; 8-point grid; 1440px canvas with proportional scaling (0.5–2) via outer `zoom`.
- Motion: transform/opacity/box-shadow only; `prefers-reduced-motion` disables all animation.
- Checks: `pnpm typecheck` ✓, `pnpm web:build` ✓, `pnpm ds:guard` 0 errors (27 pre-existing warnings).

## Known gaps / notes
- `ai:check-page` reports P03/P04/P12 (plan page-spec vs implemented sections) — plan-content gap, not a layout fault.
- Status card shadow removed per student request (Figma Elevation 03 omitted on that component).
- hero-3 uses the supplied Seoul Tower twilight `.avif`.

## Review history (short)
1. Built Home + Detail from Figma; matched 1440 layout (hero full-bleed, 64px margins, 416×120 cards, 32 gaps).
2. Added proportional scaling (ResizeObserver + zoom), motion system, hero slideshow, Booking Confirmation.
3. Fixed Status shadow clipping; final: no shadow on Status cards per request.
4. Committed `5b9f352`; deploy + GitHub push pending student repo URL / Vercel token.
