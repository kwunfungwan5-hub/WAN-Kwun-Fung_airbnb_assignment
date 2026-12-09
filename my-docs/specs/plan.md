# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=389-2752&m=dev
- Mood words: Like the Airbnb UI kit in my Figma file.

### Token intent

- Main action: the round search submit control in the expanded search; shared signed feedback on every enabled control.
- Text: Open Sans Regular 400 and Bold 700 only, minimum 16 px for visible interface text; Major Third scale 16, 20, 25, 31, 39 px.
- Notes from the documents: Primary #304C53, secondary surface #E7EEED, base #FAF9F6, as semantic tokens; 60:30:10 is a visual guide only. Keep the kit's specific roles for text, borders, hover, pressed, disabled, discounts, favourites and cancellation. Favourites use the signed red fill. The Figma "Superhost" badge still uses SF Pro 14 px: propose the 16 px Open Sans treatment through its shared component for approval.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Navigation | inset rounded header bar | Story 1, FR-001 |
| Logo | Airbnb logo at header left | Story 1, FR-001 |
| ServiceTab + ServiceIcon | five hero tabs (All, Home, Hotels, Experiences, Services) | Story 5, FR-005 |
| Search | inline expanded search and sticky top search | Story 3, FR-003 |
| Callouts | three Status "Canceled" cards | Story 6, FR-005 |
| LeftRight | Status heading arrow pair (display-only pending answer) | Story 6 |
| Category | Stay in Seoul chips (Hotels, Motel, Guesthouse, Resort) | Story 5, FR-005 |
| PageButton | numbered pager with Previous/Next | Story 2, FR-002 |
| Card (Default + Discount variants) | 24 listing cards, 312 × 352 | Story 2, FR-001 |
| IconButton + Icon | globe, menu/profile, heart, social icons | Stories 1, 4 |
| Text | headings, stay copy, Inspiration pairs, footer copy | FR-001 |
| Link | "Become a Host", footer and legal labels | FR-001 |

Parts that are not eligible unchanged stay BLOCKED_CATALOG until the student's own `pnpm ds:review <Name>` record covers the needed scope.

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Browsing stays, searching by place, and viewing sample reservation status | Stories 1–6, FR-001–006 |

Detail and Booking Confirmation are required for the final submission but are left out of this phase: no routes, layouts or placeholders.

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Hero and header | Navigation, Logo, IconButton + Icon, Text | H1 "Start Your Trip with Airbnb"; header right: "Become a Host"; kit avatar icon, not a personal photo |
| Services and search | ServiceTab + ServiceIcon, Search | tabs "All", "Home", "Hotels", "Experiences", "Services" (singular "Home"; typo "Expreience" corrected); search "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests" |
| Status | Text, LeftRight, Callouts | heading "Status"; each callout: "Canceled", stay name, "Reservation code:" + code |
| Stay in Seoul | Text, Category, PageButton, Card | heading "Stay in Seoul"; chips "Hotels", "Motel", "Guesthouse", "Resort"; cards show stay name, place, dates, rating, prices |
| Inspiration | Text, Link | heading "Inspiration for future getaways"; tabs "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments"; 17 place/type pairs in Figma order; "Show more" |
| Footer | Text, Link, IconButton + Icon | columns "Support", "Hosting", "Airbnb" with their listed labels; bottom row "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩", "KRW" |

Pictures: `home-hero-skyline.jpg` (hero), `home-status-building.jpg` (Status callouts), `home-listing-cabin.png` (all 24 listing cards as demo imagery), `home-airbnb-logo.png` (only if the signed Logo component needs its original artwork). All four exist in my-assets/images.

Full copy lists (footer columns, Inspiration pairs, Status records and the 24 stays) are in `my-docs/inbox/page-1-home.md` and are reproduced verbatim in the page plan.

### Data and actions

- 24 demo stays S01–S24, eight per page, from the inbox table; IDs are stable keys, not visible copy. Dollar signs on prices; empty Was means Default Card.
- Search: typing updates the draft only; submit filters by place (trim, ignore case, partial); empty submit restores 24; "Seongsu" → S02, S10, S18; non-match → "No stays found." and no cards; returns to first result page. "Check-in", "Check-out", "Who" display-only.
- Sticky search: appears only after the whole inline control scrolls above the viewport; shares draft, last submitted query and results; one focusable search at a time.
- Pager: one currentPage drives selected number, Previous/Next availability and visible records; 1 of 3 → Previous disabled, Next enabled; 2 of 3 → both enabled with identical rest style; 3 of 3 → Next disabled; one or zero result pages → neither active; pagination never changes route.
- Category chips: "Hotels" selected initially; selection only. Hero tabs: "All" selected initially with signed Selected treatment; selection only. Inspiration tabs: selection only.
- Favourites: outlined at rest, hover previews signed red fill, click toggles per listing ID, kept for this visit only, reset on reload; card body does not navigate; photo indicators visual only.
- Status callouts and their arrow pair: display-only pending the open question; arrows never drive the listing pager.
- Logo links to `/`; other header controls display-only this phase. Inspiration destinations, "Show more", legal/regional/social controls display-only with no false click effect or dead links.
- Shared click feedback (Default/Hover/Pressed/Focus/Disabled) on search submit, pager arrows and numbers, chips, service and Inspiration tabs, favourite toggles, per the Selfmake Icon button state reference; disabled fires nothing.
- Optional six-second intro: OFF on the normal website; retained only for a separately approved motion preview, never a visitor-facing switch, route, overlay or replay button.
