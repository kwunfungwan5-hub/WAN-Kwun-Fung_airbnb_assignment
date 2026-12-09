# Spec: Airbnb Home (SD3781 Assignment 2, Home-only phase)

## User stories

### Story 1 — See the Home page as designed on a fresh visit (Priority: P1)

As a visitor, I want the top of Home to show the 564 px hero with its inset header, heading, five service tabs and inline search already in place, so that I can start browsing immediately.

Why P1: the brief fixes what a fresh load at the top of `/` must show, and forbids a full-screen intro on the normal website.

Acceptance scenarios:

1. Given I open `/` for the first time, When the page loads, Then the 564 px hero renders with the rounded light header (Airbnb logo left; "Become a Host", globe and menu/profile controls right), the centred H1 "Start Your Trip with Airbnb", the five service tabs and the inline expanded search.
2. Given the page has loaded, When six seconds pass without interaction, Then the layout is unchanged (no intro timer, delayed content or automatic resize).
3. Given the Status section, When the page loads at desktop width, Then it starts at y=588 with its heading "Status", a right-aligned arrow pair, and three fully visible "Canceled" callouts.

### Story 2 — Browse 24 demo stays across three result pages (Priority: P1)

As a visitor, I want eight listing cards per page over three pages, so that paging shows different records, not just a different highlighted number.

Why P1: the brief supplies 24 fictional records and a strict pager contract.

Acceptance scenarios:

1. Given page 1 of 3, When the page loads, Then Previous is disabled, Next is enabled, and cards S01–S08 render in a four-column grid.
2. Given page 1, When I click page number 2, Then exactly one callback fires, cards S09–S16 render, and both arrows are enabled with the same rest style (mirrored direction only).
3. Given page 3 of 3, When the list renders, Then Next is disabled and cards S17–S24 render.
4. Given a stay with a "Was" price, When its card renders, Then the old price shows smaller, muted and struck through before the larger bold current price, visible without hovering.
5. Given a stay without a "Was" price, When its card renders, Then only the current price shows.

### Story 3 — Search the catalogue by place (Priority: P1)

As a visitor, I want to submit a place word so that only matching stays show, and to clear it back to all 24.

Why P1: search submit is the page's main filtering action.

Acceptance scenarios:

1. Given an empty search, When I type, Then only the draft changes and the list does not.
2. Given the draft "Seongsu", When I submit with the round search control, Then only S02, S10 and S18 show and the result returns to the first page.
3. Given a draft that matches nothing, When I submit, Then "No stays found." shows and no cards render, with no active pager links to unavailable pages.
4. Given an active filter, When I submit an empty field, Then all 24 stays show again.
5. Given the inline search scrolled entirely above the viewport, When I keep scrolling, Then the top-edge sticky search appears; when the inline search re-enters view, the sticky one hides; both share draft, last submitted query and results, and only one is focusable at a time.

### Story 4 — Mark favourite stays during the visit (Priority: P2)

As a visitor, I want to toggle each card's heart so that I can mark stays I like during this visit.

Acceptance scenarios:

1. Given an unsaved heart, When I hover it, Then the signed red fill previews without saving; when the pointer leaves, it returns to outlined.
2. Given an unsaved heart, When I click it, Then it stays filled after the pointer leaves; a second click returns it to outlined.
3. Given hearts saved on page 1, When I page or filter, Then no heart moves to another stay (state is keyed by listing ID).
4. Given I reload the page, Then all hearts are outlined again (not saved after reload).

### Story 5 — Selection-only controls (Priority: P2)

As a visitor, I want the service tabs, category chips and Inspiration tabs to show my selection without changing unrelated data.

Acceptance scenarios:

1. Given a fresh load, When the hero tabs render, Then "All" is selected with the signed Selected treatment; a click moves the selection within that group only.
2. Given a fresh load, When the chips render, Then "Hotels" is selected; choosing "Motel", "Guesthouse" or "Resort" changes only the chip selection, not the listing data.
3. Given the Inspiration tabs, When I choose one, Then only its selection changes, not the destination list.

### Story 6 — Read sample reservation status (Priority: P2)

As a visitor, I want three display-only "Canceled" callouts so that I can see the Status section's designed content.

Acceptance scenarios:

1. Given Home at desktop width, When the Status section renders, Then three callouts show image, "Canceled", the stay name and "Reservation code:" with the demo code, fully visible.
2. Given the Status arrow pair, When I look at it, Then it is right-aligned on the heading row, is not connected to the listing pager, and fires nothing (display-only for this demo, chosen in chat).

## Edge cases

- A search submit with one or zero result pages: neither pager direction is active.
- Paging or filtering must not transfer a heart to another stay.
- Reduced motion: the optional six-second intro is bypassed entirely; on the normal website the intro is off anyway.
- No real account, booking, payment or deployment in this phase; Detail and Booking Confirmation pages are out of scope.

## Functional requirements

- FR-001: The site MUST render Home's six sections in the designed order and composition: hero+header, services+search, Status, Stay in Seoul, Inspiration, Footer.
- FR-002: The site MUST show the 24 approved demo stays, eight per page over three pages, with pager state (selected number, Previous/Next availability, visible records) derived from one currentPage value.
- FR-003: Users MUST be able to submit a place query that trims spaces, ignores case and accepts partial matches; empty submit restores all 24; a non-match shows "No stays found.".
- FR-004: Users MUST be able to toggle each stay's heart by listing ID, with hover preview, kept only for this visit.
- FR-005: The site MUST keep service tabs, category chips, Inspiration tabs and the Status callouts independent: selection-only or display-only as specified.
- FR-006: Enabled actionable controls MUST share the signed Default/Hover/Pressed/Focus/Disabled feedback; disabled controls fire no callback.

## Key entities

- Stay: ID (S01–S24), stay name, place, dates, rating, Was price (optional), Now price, page number.
- Status record: state "Canceled", stay name, reservation code, image.
- Inspiration pair: place, rental type.

## Success criteria

- SC-001: A fresh load at the top of `/` shows the 564 px hero, inset header, H1, five tabs and inline search, with Status at y=588 in the 1440 px design, and the same layout six seconds later.
- SC-002: Pages 1/2/3 show S01–S08 / S09–S16 / S17–S24 with the specified Previous/Next availability and mirrored enabled arrows on page 2.
- SC-003: Submitting "Seongsu" returns S02, S10, S18; a non-match shows "No stays found."; empty submit restores 24.
- SC-004: Discount cards show struck Was and bold Now without hovering; default cards show Now only.
- SC-005: Hearts toggle per ID, preview on hover, survive paging/filtering correctly, and reset on reload.

## Clarifications

### Session 2026-12-09

- Q: Organize the documents now and then build, or stop? → A: Organize now, then build (chosen in chat)
- Q: Fetch the Home screen picture from Figma now? → A: Yes, fetch it now (chosen in chat)
- Q: Who are the main users of Weekend Stays? → A: Travelers booking a weekend stay (chosen in chat)
- Q: Three mood words for the look of the site? → A: Like the Airbnb UI kit in my Figma file (chosen in chat)
- Q: Which category does each of the 6 stays belong to? → A: All six stays are Homes (chosen in chat)
- Q: How will you know the website works? → A: Stays show exactly and the three controls work (chosen in chat)
- Q: Which picture for the stay cards, given card-image.png is not in my-assets/images? → A: I will add card-image.png myself (chosen in chat)
- Q: What should Home's top bar be, given no eligible kit part? → A: Build the navigation bar and logo from my Figma link (chosen in chat)
- Q: How should the search bar be built? → A: One typing field with the three words Anywhere, Any week, Add guests (chosen in chat)
- Q: Are the Status arrows display-only for this demo? → A: Display-only for this demo (chosen in chat)
- Q: Are the 24 proposed listing records approved as written? → A: Approve all 24 as written (chosen in chat)
- Q: May I use the three proposed demo Status records? → A: Use the three proposed demo records (chosen in chat)
- Q: Should all 24 cards reuse home-listing-cabin.png? → A: Reuse home-listing-cabin.png for all 24 (chosen in chat)
