# My website plan

> **Note for the AI:** Text inside `<!-- -->` is only help and examples for the student. It is not part of this plan. Never use it as a fact. Use only what is written outside it.

<!--
HOW TO USE THIS FILE
1. Put this file in my-docs/inbox/.
2. Write your answers after the colons ( : ) and on the empty lines. One thing per line.
3. Not sure? Leave it empty. The AI will ask you.
4. In the Qwen chat, ask: "Organize my documents into specs."

ANOTHER WAY: ONE FILE PER PAGE
You can also make one file for each page, for example page-1-home.md and later page-2-stay.md.
- Write only the pages that are ready. Delete the empty blocks of the other pages
  (empty lines become questions, and the website waits until no questions are left).
  If the AI asks about other pages, choose "Leave it out for now".
- When the Figma of the next page is ready, copy this file, fill in only that page,
  put it in my-docs/inbox/ and ask in a new chat: "I changed my documents. Update my specs."
  The AI reads only the new or changed files.
- Then ask: "Make my website from my specs." The AI adds the new page and keeps the pages you already have.
- Use a new page name and address. Don't use one you already have.

The grey boxes like this one are help and examples. You can leave them. The AI doesn't use them.
The examples are a made-up site called "Weekend Stays", made with the class Figma file (Airbnb UI Kit).
Don't write real names, phone numbers or passwords. Your site can become public.
-->

## 1. What pages are you building?

<!--
Make 3–4 pages. Change "Page 1" to the page name. Need a 4th page? Copy the 4 lines of a page.

EXAMPLE
- Home
  - Address: /
  - Tab title: Weekend Stays
  - For: showing stays you can book this weekend
- Stay details
  - Address: /stay
  - Tab title: Stay details · Weekend Stays
  - For: showing one stay with its price and rating
-->

- Home
  - Address: `/`
  - Tab title: "Home"
  - For: Browsing stays, searching by place, and viewing sample reservation status.

This is the Home-only phase of SD3781 Assignment 2. The Spec Kit should contain exactly one in-scope page: Home at `/`. The usual 3–4 page template examples do not apply to this phase. Listing Detail and Booking Confirmation are required for the final submission, but leave them out for now. Do not generate or ask for their routes, layouts, or page placeholders. Demo only: no real account, booking, payment, or deployment work.

## 2. Do you have a Figma link for each page?

<!--
Paste the link to the WHOLE PAGE FRAME, not to one part.
In Figma: select the page frame → right-click → Copy/Paste as → Copy link to selection.
No link for a page? Write: none

EXAMPLE
- Home: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- Stay details: https://www.figma.com/design/XXXX/Airbnb-UI-Kit?node-id=000-000
- About: none
-->

- Home: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=389-2752&m=dev

Use this full Home frame (node `389:2752`) for the **first visible layout on a fresh visit to `/`**, not a layout visitors have to wait for. The student's `Home.svg` is the matching 1440 × 2834 reference. This file supersedes older Home briefs and any prompt that autoplays a full-screen entrance on the website. Do not mix in another Figma copy. Use the SVG to check composition and crops; never serve it as a flattened page or background.

### What visitors should see before they interact

On a fresh load at the top of Home, render the 564 px hero, with its inset header, heading, five service tabs and single inline search already in place. The Status section follows at y=588 in the 1440 px design; it is not pushed below a full-screen intro. The 2834 px frame is the length of a normally scrolling page, not an image to shrink into one browser window. Reserve the hero and card image space while assets load so content does not jump.

Start with an empty search, "Hotels" selected, listing page 1 selected, Previous disabled, Next enabled, and no saved hearts. The sticky search is absent at the top. Render S01–S08 in the designed four-column grid, including the two specified Discount Card variants. The varied fictional stays, demo-safe Status values, requested "All" selection and corrected "Experiences" label are deliberate content/state differences; they do not authorise changing the composition, crops, button placement or card dimensions. Any separate typography or token conflict still requires student approval.

The six-second intro is **off on the normal website**. Retain its specification only for a separately approved motion preview; do not add a visitor-facing switch, route, overlay or replay button. This brief is not approval to build.

## 3. What sections does each page have?

<!--
Write the sections from top to bottom. Put the EXACT WORDS you want on the page in quotes.

EXAMPLE
Home
1. Header: logo text "Weekend Stays", links "Home" and "About"
2. Hero: big title "Find a quiet weekend", small text "Small stays, two hours from the city.", a search box, a "Dates" button
3. Stay list: 4 stay cards (picture, place, dates, price, rating, heart)
4. Footer: "© 2026 Weekend Stays"
-->

**Home**

1. **Hero and header** (`418:8305`, header `418:3084`): a skyline photo fills the hero. Inside it, the rounded light header contains the Airbnb logo at left and "Become a Host", globe and menu/profile controls at right. Use the kit's avatar icon, not a personal photo. Below it, centre one H1: "Start Your Trip with Airbnb".
2. **Services and search** (`418:8303`, `418:8282`): five line-icon tabs: "All" (globe), "Home" (house), "Hotels" (building), "Experiences" (balloon), "Services" (bell). Use the singular "Home" from this frame and correct its "Expreience" typo to "Experiences". Render one label per icon. Below, centre the expanded search: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests", then the round search control.
3. **Status** (`767:348`): the visible heading is "Status", not the layer name "Your reservations". Its left/right arrow pair (`2497:3401`) is right-aligned on the heading row. Three fully visible cancellation callouts follow: image, "Canceled", stay name, and "Reservation code:". These arrows are not the listing pager.
4. **Stay in Seoul** (`424:10650`): heading, then "Hotels" (initially selected), "Motel", "Guesthouse", "Resort" at left and the numbered PageButton (`2495:3346`) at right. Below: eight listing cards at a time, four columns by two rows. Page numbers change the actual records, not just the highlighted number.
5. **Inspiration** (`389:7517`): "Inspiration for future getaways", then "Popular" (initial selection), "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". Use the place/type pairs below in Figma order and finish with "Show more".
6. **Footer** (`389:7358`): "Support", "Hosting", and "Airbnb" columns, then legal and regional labels, privacy-choice mark, globe and social icons as shown. No account or external navigation in this phase.

**Things the pages show** (stays, menu items, products…)

<!--
Write each item on one line. The AI uses only these and never makes up items.
Pictures go in my-assets/images with exactly the names you write. A missing picture → the item is made without it.

EXAMPLE
- Gangneung, Korea · Nov 28–30 · $89 night · rating 4.91 · picture stay-1.jpg
- Jeonju, Korea · Dec 5–7 · $64 night · rating 4.78 · picture stay-2.jpg
-->

### Listing data: three real pages of demo results

Use these **24 fictional stays**, eight per page. They replace Figma's repeated example; they are not live listings, verified ratings or actual offers. The student reviews these proposed records before build. Use the stay name on the bold first line, place on the second, and the dates, rating and price in the existing fields. IDs are stable keys for favourites and pagination, not visible copy.

Show dollar signs on prices. An empty Was cell means use the Default Card with the Now price only. A populated Was cell means use the Discount Card. Do not display table labels or empty fields.

| ID | Page | Stay name | Place | Dates | Rating | Was ($) | Now ($) |
|---|---:|---|---|---|---:|---:|---:|
| S01 | 1 | Paper Lantern Loft | Insadong, Seoul | Oct 23 - 28 | 4.93 | | 148 |
| S02 | 1 | Kiln House Studio | Seongsu, Seoul | Oct 24 - 27 | 4.86 | 180 | 144 |
| S03 | 1 | Vinyl Shelf Flat | Hongdae, Seoul | Oct 25 - 30 | 4.91 | | 126 |
| S04 | 1 | Garden Window Stay | Yeonnam, Seoul | Oct 23 - 26 | 4.97 | | 172 |
| S05 | 1 | Hilltop Reading Room | Itaewon, Seoul | Oct 26 - 30 | 4.88 | | 156 |
| S06 | 1 | Morning Market Loft | Myeongdong, Seoul | Oct 24 - 29 | 4.90 | 160 | 128 |
| S07 | 1 | Lakeview Corner | Jamsil, Seoul | Oct 25 - 28 | 4.95 | | 184 |
| S08 | 1 | Birch Desk Studio | Gangnam, Seoul | Oct 27 - 31 | 4.84 | | 139 |
| S09 | 2 | Courtyard Tea House | Insadong, Seoul | Nov 2 - 6 | 4.96 | 210 | 168 |
| S10 | 2 | Blue Tile Apartment | Seongsu, Seoul | Nov 3 - 7 | 4.89 | | 151 |
| S11 | 2 | Record Shop Loft | Hongdae, Seoul | Nov 1 - 4 | 4.92 | | 134 |
| S12 | 2 | Bookseller’s Studio | Yeonnam, Seoul | Nov 4 - 8 | 4.94 | | 162 |
| S13 | 2 | Rooftop Breakfast Flat | Itaewon, Seoul | Nov 2 - 5 | 4.85 | | 147 |
| S14 | 2 | Amber Alley Suite | Myeongdong, Seoul | Nov 5 - 9 | 4.87 | | 176 |
| S15 | 2 | Willow Balcony | Jamsil, Seoul | Nov 3 - 6 | 4.98 | 200 | 150 |
| S16 | 2 | Quiet Corner Loft | Gangnam, Seoul | Nov 6 - 10 | 4.83 | | 142 |
| S17 | 3 | Inkstone Guest Room | Insadong, Seoul | Nov 12 - 16 | 4.92 | | 154 |
| S18 | 3 | Loom Works Flat | Seongsu, Seoul | Nov 13 - 17 | 4.94 | | 166 |
| S19 | 3 | Sunset Vinyl Studio | Hongdae, Seoul | Nov 11 - 15 | 4.88 | 150 | 120 |
| S20 | 3 | Maple Kitchen Loft | Yeonnam, Seoul | Nov 14 - 18 | 4.96 | | 171 |
| S21 | 3 | Terraced Garden Stay | Itaewon, Seoul | Nov 12 - 15 | 4.90 | | 159 |
| S22 | 3 | Morning Light Flat | Myeongdong, Seoul | Nov 15 - 19 | 4.86 | | 137 |
| S23 | 3 | Lakeside Writing Room | Jamsil, Seoul | Nov 13 - 16 | 4.97 | | 188 |
| S24 | 3 | Brass Key Suite | Gangnam, Seoul | Nov 16 - 20 | 4.91 | 240 | 192 |

**Discount treatment:** Use the existing [Default Card](https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=238-2494) and [Discount Card](https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=238-2461) variants, Card set `238:2378`. Both measure 312 × 352 px. Example: S02 always shows a smaller muted $180 with a strike through it, followed by a larger bold $144. In the discount master the old price is 16 px Bold and the new price is 25 px Bold; use the signed tokens. S01 shows $148 only. Discounts are visible without hovering. Identify old and current prices for assistive technology. No percent sticker, ribbon, animation, or sale button. If the code cannot bind both prices, request a shared-component plan; do not fake a discount with page CSS.

**Card images:** Match the 296 × 240 px image window, badge, heart, rating pill and photo indicators. The SVG supplies one listing photograph, not 24. The 24 different records may reuse it as demo imagery. To vary the photos too, ask for approved per-ID assets with exact filenames; do not fabricate image URLs or use unrelated Status photos.

**Status records:** Keep all three callouts in the "Canceled" variant. Proposed demo-safe stay names and codes, left to right: "Kiln House Studio" / "DEMO-S02"; "Courtyard Tea House" / "DEMO-S09"; "Sunset Vinyl Studio" / "DEMO-S19". Use only after approval. Do not publish the reservation code visible in the reference.

### Inspiration and footer copy
- Inspiration place/type pairs: "Washington" / "Apartment rentals"; "West Palm Beach" / "Cottage rentals"; "Savannah" / "Villa rentals"; "Manhattan" / "Vacation rentals"; "Kansas City" / "Apartment rentals"; "Destin" / "House rentals"; "Amsterdam" / "Cabin rentals"; "St. Petersburg" / "Vacation rentals"; "Las Vegas" / "House rentals"; "Cartagena" / "Villa rentals"; "Milan" / "Condo rentals"; "Pocono Mountains" / "Monthly Rentals"; "Sacramento" / "Apartment rentals"; "Jersey City" / "House rentals"; "Broken Bow" / "Cottage rentals"; "Osaka" / "House rentals"; "Sarasota" / "House rentals".
- Footer, Support: "Help Center"; "Get help with a safety issue"; "AirCover"; "Travel insurance"; "Anti-discrimination"; "Disability support"; "Cancellation options"; "Report neighborhood concern".
- Footer, Hosting: "Airbnb your home"; "Airbnb your hotel"; "Airbnb your experience"; "Airbnb your service"; "AirCover for Hosts"; "Earnings Protection"; "Hosting resources"; "Community Center"; "Hosting responsibly"; "Airbnb-friendly apartments"; "Join a free hosting class"; "Find a co‑host"; "Refer a host".
- Footer, Airbnb: "2026 Summer Release"; "Newsroom"; "Careers"; "Investors"; "Gift cards"; "Airbnb.org emergency stays".
- Footer, bottom row: "© 2026 Airbnb, Inc."; "Privacy"; "Terms"; "Your Privacy Choices"; "English (US)"; "₩"; "KRW".
- Assets: the companion `Home-Figma-Original-Images.zip` contains four unchanged images extracted from the student's SVG. Place the individual files in `my-assets/images/`, not the ZIP in the inbox. Use `home-hero-skyline.jpg` for the hero, `home-status-building.jpg` for Status, `home-listing-cabin.png` for the listing demo, and `home-airbnb-logo.png` only if the signed Logo component needs its original artwork. Match the reference crops; use signed line icons, not emoji or substitutes.

## 4. What does each section do?

<!--
For each thing people can click or type in, write what happens: "section, thing: what it does".
"Nothing, just shows it" is a fine answer. Going to another page is a LINK, not a button.
A demo action only shows a message. Nothing is really booked or sent.

EXAMPLE
Home
- Header, "About" link: goes to /about
- Hero, search box: shows only the cards whose place has the typed word. If nothing matches, shows "No stays found."
- Hero, "Dates" button: (left empty on purpose → the AI asks about it)
- Stay list, a stay card: goes to /stay
- Stay list, heart: turns full or empty when clicked. Not saved after the page reloads.
Stay details
- Book, "Reserve" button: shows "Thanks! This is a demo — no booking was made."
-->

**Home**

- **Default website:** The logo links to `/`; the other header controls stay display-only in this phase. At the top of `/`, immediately show the 564 px hero and its reference crop. No full-viewport height, intro timer, delayed content or automatic resize on initial load, reload, or return to Home. The layout must still be the same six seconds later if the visitor does nothing.
- **Optional motion preview only:** If the student separately requests this preview, demonstrate it in the existing preview environment, not by changing the default route. Start the same photo at full viewport, hold **6 seconds from when it is visible**, then smoothly shrink it to the 564 px Figma hero. Use an approved transition; the six seconds is the hold, not the shrink duration. Keep controls usable, do not lock scrolling, and bypass the intro entirely for reduced motion. A missing preview is not a blocker for the Figma-first Home build.
- **Hero tabs:** Initially treat "All" as selected, per the student's interaction brief, although all five instances in the static frame show Default. Use the signed Selected treatment. A click changes the selection within this group only. Keep the labels legible against the real hero.
- **Sticky search:** Start with the inline hero search only. Show the top-edge search only after scrolling takes the entire inline control above the viewport. An inline search that is still below the fold on a short screen is not a trigger. Restore the inline-only presentation as soon as it re-enters view. Share draft input, last submitted query, and results. Expose one active/focusable search at a time; no duplicate IDs, double submissions, header obstruction, or lost input/focus. Do not silently use the standalone Main Navigation master as a substitute.
- **Search results:** Typing only updates the draft. Submitting with the round Search control filters the full catalogue by Place and returns to the first result page. Proposed matching rule for this demo: trim spaces, ignore case and accept a partial place. Submitting an empty field restores the 24 stays. "Seongsu" returns S02, S10 and S18. A non-match shows "No stays found." and no cards. Do not leave active pager links to unavailable result pages. "Check-in", "Check-out" and "Who" remain display-only. No API, date picker, guest picker or booking.
- **Status controls:** The three callouts are display-only and already fit. The reference shows a separate arrow pair with a subdued left arrow, but no second set of Status data is supplied. Do not connect this pair to the listing pager. Confirm whether the pair is display-only for this demo or whether the student will supply another set and actions; do not invent reservations.
- **Category chips:** "Hotels" is selected initially. Choosing "Motel", "Guesthouse" or "Resort" changes only the chip selection, not the listing data. The chips, hero service tabs and numbered pager are independent.
- **Favourites:** Each unsaved heart starts outlined. Hover previews the signed red fill without saving; click toggles that record only. On mouse exit a saved heart stays filled; after a second click and mouse exit it returns to outline. Key state by listing ID, not array position. Paging or filtering must not transfer a heart to another stay. Preserve state during this Home visit, not across reloads. A card body does not navigate. Photo indicators are visual only; do not invent a gallery.
- **Inspiration and footer:** Selecting an Inspiration tab updates its selection, not the destination list. Destinations, "Show more", and legal, regional and social controls are display-only in this phase. Do not give them a false click effect or dead links.

### PageButton: the left arrow must match the right on page 2

Use a single `currentPage` value for the selected number, Previous/Next availability, and visible records. In Storybook's interactive preview, keep the Controls value in sync with clicks; editing the control must also update the preview. Seeing page 2 highlighted while the live control says 1, or seeing an Actions event without the visual update, fails this check.

| Unfiltered current page | Selected | Previous (left) | Next (right) | Visible records |
|---|---|---|---|---|
| 1 of 3 | 1 | Disabled; cannot fire | Enabled | S01–S08 |
| 2 of 3 | 2 | Enabled; same enabled rest style as Next | Enabled; mirror of Previous | S09–S16 |
| 3 of 3 | 3 | Enabled | Disabled; cannot fire | S17–S24 |

On page 2, at rest with the pointer away, **both arrows have the same normal surface, dark chevron colour, size and opacity**. Only the direction differs. Do not leave a grey filled disc/white chevron on the left. Hover, Pressed or keyboard Focus applies only to the arrow being interacted with. Derive disabled from the actual bounds: Previous at the first page, Next at the last. With one or zero result pages neither direction is active.

Start at 1 → hover 2 (no page change) → hold down on 2 (Pressed) → release on 2 (one callback, new eight cards, 2 stays selected). Click Previous to return to 1; click Next on page 2 to reach 3. Do not briefly disable both arrows between updates. Pagination stays on Home, never a new route.

### Shared click feedback for active buttons

Follow the student's [Selfmake Icon button state reference](https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=393-9507). Apply the same interaction sequence to all enabled, actionable Home buttons: search submit, pager arrows and numbers, category chips, service and Inspiration tabs, and favourite toggles. If Status arrows are approved as interactive, include them. Keep each control's own geometry, semantic role, and signed colours; this is a shared behaviour, not one circular skin for everything.

| State | Visible result and behaviour |
|---|---|
| Default | The control is available and at rest. Enabled arrows use the same style, mirrored. An active page/tab or saved heart can remain selected independently. |
| Hover | Only the hovered control takes its hover treatment. For the small reference icon, the visual disc tightens to 24 px with a pale tint; keep the outer hit area and neighbouring layout stable. No action fires. |
| Pressed | While pointer-down or during keyboard activation as appropriate, show a distinct temporary pressed treatment. The small reference icon has a dark outer ring, pale inner disc and shadow. On release inside, run the action once; cancelling/dragging off must not trigger it. Do not delay the action or leave the pressed shadow stuck on. |
| Focus | Keyboard focus shows the approved visible ring; it is not the pressed state. Keep keyboard activation and navigation accessible. |
| Disabled | Use the subdued disabled treatment, with no hover, press, click callback or navigation. Never give an enabled Previous arrow the disabled artwork. |

For small secondary arrow buttons, compare Figma variants Default `402:69`, Hover `402:73`, Pressed `402:77`, Focus `402:81`, Disabled `402:87`. For other button types, map the same feedback to their own signed variants. If a pressed treatment is missing, show the proposed mapping and get shared-component approval first; do not add a page-wide CSS override. Keep the transient press separate from persistent page selection, chip/tab selection, or saved hearts. The two arrow glyphs must be mirrored, not the lighting or shadow.

> **Rule for the AI:** If the Figma design shows something people can use (a button, link, icon, input box, tab, toggle…) and this part doesn't say what it does, **don't guess.** Write it as a question (`[NEEDS CLARIFICATION]`) and ask me with choices before building it. "Leave it out for now" is a fine choice.

## 5. Do you have design rules?

<!--
Write only the rules you care about. Leave the rest empty: the AI follows your Figma design.
The kit uses spaces in multiples of 4px (like 24px, 64px, 80px). If a value doesn't fit, the AI asks you first.

EXAMPLE
- Left and right page margin: 80px on a computer, 24px on a phone
- Space between sections: 64px
- Space between cards (gap): 24px
- Widest content: 1120px
- Cards in one row: 4 on a computer, 2 on a tablet, 1 on a phone
-->

- **Desktop:** Reference frame 1440 × 2834 px. Use 64 px side margins for the 1312 px content, including Inspiration and Footer. The hero image is full bleed. Coordinates below are QA anchors from the first render at desktop width, not an instruction to absolutely position the entire page.
- **Section spacing:** 24 px between hero and Status, Status and Stay in Seoul, and Stay in Seoul and the lower Inspiration/Footer area. Inspiration meets Footer.
- **Hero:** Normal height 564 px. Rounded header 1312 × 72 px, inset 64 px left/right and 24 px from the top. H1 at y=136, Open Sans Bold 39 px. Five 160 × 160 px service tabs centred in the hero band. Expanded search at x=352, y=456 is 736 × 84 px, with a round 48 px search button. The separately specified 952 × 80 px Main Navigation master is not the Home search instance.
- **Status:** Section starts at y=588; its arrow group is 112 × 40 px. Three cards at y=652 are 416 × 120 px with 32 px gaps, fully visible at desktop width.
- **Listings:** Section starts at y=796. Chip row at y=852; 216 × 40 px pager right-aligned and vertically centred. First card row starts at y=924; second at y=1300. Cards are 312 × 352 px, 24 px between rows. Four cards fill 1312 px with space-between (about 21.33 px between cards); preserve distribution instead of imposing a 32 px column gap. Lower Inspiration/Footer area starts at y=1692.
- **Typography:** Open Sans Regular 400 and Bold 700 only, minimum 16 px for visible interface text. Major Third scale: 16, 20, 25, 31, 39 px. The Figma "Superhost" badge still uses SF Pro 14 px: propose the corresponding 16 px Open Sans treatment through its shared component for approval. Respect the 8-point layout grid without silently rounding instance heights, distributed gaps or icon details.
- **Colour:** Primary #304C53, secondary surface #E7EEED, base #FAF9F6. Use semantic tokens; 60:30:10 is a visual guide. Preserve the kit's specific roles for text, borders, hover, pressed, disabled, discounts, favourites and cancellation. Do not apply a single primary fill to every control.

> **Rule for the AI:** For every rule left empty here, use what the Figma design of that page shows: its layout, spacing and sizes, as in the Figma code (CSS). Don't make up values. If a page has no Figma link and the rule is empty, ask me. Colors and fonts always come from my Figma file through the kit's tokens.

### Qwen workflow and acceptance checks

1. **Specs first.** Run `/my-docs` for this new Home input. Supersede outdated Home scope, copy and counts; surface direct conflicts with student-authored specs instead of deleting them. No page code or new routes in this step.
2. **Storybook next.** Map Hero header/Logo/Login, ServiceTab and line icons, Expanded Navigation, Callouts and separate Status arrows, Category/Chips, PageButton, Default Card, Discount Card and lower-page content to their original variants and public DS-Starter APIs. Verify image files, Open Sans, the controlled pager, both price bindings and the five button states. If a mapping is missing, plan and review the shared component separately. Check colour roles, states, nothing invented, and disabled behaviour. Only the student signs.
3. **Approve before assembly.** Summarise the Figma-first default, fictional data and discounts, search rule, and unresolved Status-arrow or component decisions. Do not make the optional motion preview a website dependency. Once specs have zero open questions and components are signed, use `/my-website` and the kit's Figma snapshot flow for Home only. Wait for "Approve revision N" before building that revision. Use the existing app; do not deploy, change Figma or sign for the student.
4. **Inspect the first render, not just a later screenshot.** Open or hard-reload `/` at the top in a 1440 px-wide desktop viewport. Before any interaction, compare the rendered viewport and full-page capture against `Home.svg` and the Figma frame: 564 px hero with header and inline search; Status at y=588 with three cards; Stay in Seoul at y=796 with eight cards; correct chip/pager placement, footer and no page-wide overflow. Leave the pointer idle for more than six seconds: no resize, second search or section jump. Repeat with reduced motion. Report actual side-by-side differences, unexpected and intentional, and any checks you could not run. Do not claim a visual match from code or a static test alone.
5. **Exercise live states after the visual check.** Scroll past the inline search and back to verify the sticky trigger and shared query. Test 1 → 2 → Previous → 1 and 2 → 3, keyboard input, both boundaries, real pointer-down feedback, one callback per activation, Storybook Controls in sync, and identical enabled arrows at rest on page 2. Compare Default, Hover, Pressed, Focus and Disabled for the signed icon button. Time the six-second hold and reduced-motion bypass only if the optional motion preview has separately been requested and built.
6. **Check data.** Eight unique records per unfiltered page; 24 unique IDs; two Discount Cards per page (six overall), with Was greater than Now. Search "Seongsu", no-match and clear. Save S02, change pages, return, then reload: only S02 stays saved until reload. Report passed, failed, untested and blocked separately. An Actions log is not visual proof.
