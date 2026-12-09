# Constitution

## Project

- Name: Airbnb — SD3781 Assignment 2
- In one sentence: A demo site with Home (browsing stays, searching, sample status) and Listing Detail (gallery, information, booking summary) pages.

## Audience

- Main users: Visitors of the demo site (assessment viewers and demo users).
- What they want to do: Browse and search demo stays on Home, view a listing's gallery and details on Detail, and read sample reservation status.

## Principles

1. A fresh visit shows the real page immediately: the 564 px hero, inset header, heading, five tabs and inline search are in place on load, and the layout is unchanged six seconds later (from: "render the 564 px hero … already in place", "The six-second intro is off on the normal website").
2. The Figma frame is the composition authority: crops, button placement and card dimensions follow frame 389:2752 and the 1440 × 2834 reference; content differences never authorise composition changes (from: "they do not authorise changing the composition, crops, button placement or card dimensions").
3. Controls behave honestly: paging changes the actual records, hearts are keyed by listing ID, disabled controls fire nothing, and display-only controls get no false click effect or dead links (from: "Page numbers change the actual records", "Key state by listing ID", "Do not give them a false click effect or dead links").
4. Demo only: no real account, booking, payment or deployment work; nothing is really booked or sent (from: "Demo only: no real account, booking, payment, or deployment work").
5. Nothing is invented: missing behaviour becomes a question, and pictures come only from named files in my-assets/images (from: "don't guess", "do not fabricate image URLs").

## Voice and tone

- Exact interface words from the documents: "Start Your Trip with Airbnb", "Where", "Search destinations", "Check-in", "Add dates", "Check-out", "Add dates", "Who", "Add guests", "Status", "Canceled", "Reservation code:", "Stay in Seoul", "Inspiration for future getaways", "Show more", "No stays found."

## Look and feel

- Figma file: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=389-2752&m=dev
- Mood words: Like the Airbnb UI kit in my Figma file.
- Notes from the documents: Primary #304C53, secondary surface #E7EEED, base #FAF9F6 via semantic tokens; Open Sans 400/700, minimum 16 px, Major Third 16/20/25/31/39 px; 1440 × 2834 reference with 64 px side margins for 1312 px content; hero 564 px; 24 px between hero/Status/Stay in Seoul and the lower area; cards 312 × 352 px in four columns with space-between distribution.

## Out of scope

- Booking Confirmation page: required for the final submission but left out now — no route, layout or placeholder.
- Real account, booking, payment or deployment work.
- The six-second full-screen intro on the normal website (retained only for a separately approved motion preview).
- Per-ID listing photographs unless approved assets with exact filenames are supplied; the 24 records reuse the one demo cabin photo.
- A second set of Status records and actions: the heading arrow pair is display-only for this demo and never drives the listing pager (chosen in chat).

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
