---
kind: page
site: Airbnb
revision: 13
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-docs/specs/constitution.md; my-website/figma/Home.png; /tmp/airbnb-zip/Airbnb-Home-Detail/index.html
facts_complete: true
open_questions: 0
---

# Airbnb Home

## Data

- 24 fictional stays (S01–S24), 8 per page, 3 pages
- Discounts: S02 ($180→$144), S06 ($160→$128), S09 ($210→$168), S15 ($200→$150), S19 ($150→$120), S24 ($240→$192)
- Status callouts: Kiln House Studio / DEMO-S02, Courtyard Tea House / DEMO-S09, Sunset Vinyl Studio / DEMO-S19
- All 24 cards use home-listing-cabin.png as demo imagery

## Parts

- Navigation (variant="main"), Logo, ServiceTab + ServiceIcon, expanded Search, Callouts, LeftRight (display-only), Category, PageButton, Card (Default + Discount), Text, Link, IconButton
- Inspiration tabs and Footer: inline JSX (no kit parts)

## Q&A

- Q: Scope? → A: Home only, no Detail or Booking Confirmation (chosen in chat)
- Q: Status arrows? → A: Display-only for this demo (chosen in chat)
- Q: 24 records approved? → A: Yes, all 24 as written (chosen in chat)
- Q: Card images? → A: Reuse home-listing-cabin.png for all 24 (chosen in chat)

```page-spec
{
  "title": "Home",
  "locale": "en",
  "catalog": {
    "Navigation": {"codeHash": "e5d26c7788b8e639aedebea2f80124c9236dcc5c0e80375ae5fd7a1712014feb", "cssHash": "9320bfc2e2e3b75ca94969b2cdc904ce1aa9238504ea414351107d59a2199988", "dependencyHash": "344608352db426ca1eeb589e203645f84c84164e7793d2ac5a1b27e8cb43b473", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "ServiceTab": {"codeHash": "a0d90884589f30d36a8881e6b029d2b74d0541ef7fcae21c4abe949b60fadc69", "cssHash": "3330c024de650d7babc5c21ec5f9c745676e90952c0a4b29c8995ec7fafcac84", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "Callouts": {"codeHash": "0ff10e8ec53a757a75ed3639ec75284832b1ac689d613ae38428f0c0a558bd45", "cssHash": "d73d428828e27141e8afaef4078daab8cb9e050257270a2a268cd9d39136e322", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "LeftRight": {"codeHash": "8cc4bf5ae27600d8991f3992763764296db236794543fce65c8a137093843a09", "cssHash": "75c19c3368bbc26b4ac35e93ebcecd81432d6fc55bd5e63c8d8d3582aa571d83", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "Category": {"codeHash": "fb465e2de6161136edac9f3c735003772688d71f574c06d9570c2f2fbc067e13", "cssHash": "fa9c9185a982f1fff1fec4ea7d1eb3e7ca5ef59707a5638a393f23895ed1e51e", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "PageButton": {"codeHash": "679f02a69113321bbd83f50bd7f61c4300b02b6a9b31f5ea6b0428359d05bc38", "cssHash": "bdc757d5a63fbdb1a41e90992371e85e41c21b19f35fed2fd20067ff102b31c6", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "Card": {"codeHash": "5c57e21ac040be3610c700d9518df9f424ce84d960f6097976d6436e876bd479", "cssHash": "2684df6f62cae8018a7f8eaec14208c83a4aa262fc592b77fc33bfac91bc5bd6", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"},
    "Text": {"codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7", "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d", "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de", "tokensHash": "a7eab90afa15bd4553391c85a995d89050a09095fd8b0d46585b431b1a59fd09"}
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "my-docs/specs/plan.md; my-docs/specs/spec.md; /tmp/airbnb-zip/Airbnb-Home-Detail/index.html",
      "responsive": "Desktop 1440px; 64px side margins; 1312px content",
      "sections": [
        {"id": "hero", "items": [
          {"id": "hero-logo", "image": "home-airbnb-logo", "alt": "Airbnb logo"},
          {"id": "hero-title", "component": "Text", "props": {"as": "h1"}, "children": ["Start Your Trip with Airbnb"], "states": ["default"]},
          {"id": "hero-services", "component": "Text", "props": {"as": "span"}, "children": ["Service tabs: All, Home, Hotels, Experiences, Services"], "states": ["default"]},
          {"id": "hero-search", "component": "Text", "props": {"as": "span"}, "children": ["Expanded search: Where, Check-in, Check-out, Who"], "states": ["default"]}
        ]},
        {"id": "sticky-search", "items": [
          {"id": "sticky-search-form", "component": "Text", "props": {"as": "span"}, "children": ["Sticky search bar"], "states": ["default"]}
        ]},
        {"id": "status", "items": [
          {"id": "status-title", "component": "Text", "props": {"as": "h2"}, "children": ["Status"], "states": ["default"]},
          {"id": "status-photo", "image": "home-status-building", "alt": ""},
          {"id": "status-callouts", "component": "Text", "props": {"as": "span"}, "children": ["3 callout cards: Kiln House Studio, Courtyard Tea House, Sunset Vinyl Studio"], "states": ["default"]}
        ]},
        {"id": "stays", "items": [
          {"id": "stays-title", "component": "Text", "props": {"as": "h2"}, "children": ["Stay in Seoul"], "states": ["default"]},
          {"id": "stay-photo", "image": "home-listing-cabin", "alt": ""},
          {"id": "stays-chips", "component": "Text", "props": {"as": "span"}, "children": ["Category chips: Hotels, Motel, Guesthouse, Resort"], "states": ["default"]},
          {"id": "stays-pager", "component": "Text", "props": {"as": "span"}, "children": ["Page button: 3 pages, 8 per page"], "states": ["default"]},
          {"id": "stays-grid", "component": "Text", "props": {"as": "span"}, "children": ["24 stay cards in 4-column grid"], "states": ["default"]}
        ]},
        {"id": "inspiration", "items": [
          {"id": "inspiration-title", "component": "Text", "props": {"as": "h2"}, "children": ["Inspiration for future getaways"], "states": ["default"]},
          {"id": "inspiration-tabs", "component": "Text", "props": {"as": "span"}, "children": ["8 inspiration tabs"], "states": ["default"]},
          {"id": "inspiration-grid", "component": "Text", "props": {"as": "span"}, "children": ["17 destinations in 6-column grid"], "states": ["default"]}
        ]},
        {"id": "footer", "items": [
          {"id": "footer-legal", "component": "Text", "props": {"as": "span"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]},
          {"id": "footer-columns", "component": "Text", "props": {"as": "span"}, "children": ["Support, Hosting, Airbnb columns"], "states": ["default"]}
        ]}
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Detail",
      "path": "/detail",
      "evidence": "Figma node 812:393; my-docs/specs/spec.md",
      "responsive": "Desktop 1440px; 64px side margins; 1312px content",
      "sections": [
        {"id": "detail-nav", "items": [
          {"id": "detail-logo", "image": "home-airbnb-logo", "alt": "Airbnb logo"}
        ]},
        {"id": "detail-title", "items": [
          {"id": "detail-heading", "component": "Text", "props": {"as": "h1"}, "children": ["Kalani's guesthouse TAHAA"], "states": ["default"]},
          {"id": "detail-actions", "component": "Text", "props": {"as": "span"}, "children": ["Share and Save buttons"], "states": ["default"]}
        ]},
        {"id": "detail-gallery", "items": [
          {"id": "detail-photo", "image": "home-listing-cabin", "alt": "Listing photo"}
        ]},
        {"id": "detail-content", "items": [
          {"id": "detail-type", "component": "Text", "props": {"as": "h2"}, "children": ["Entire home in Gangneung-si, South Korea"], "states": ["default"]},
          {"id": "detail-summary", "component": "Text", "props": {"as": "span"}, "children": ["4 guests · 2 bedrooms · 2 beds · 2 bathrooms"], "states": ["default"]},
          {"id": "detail-highlights", "component": "Text", "props": {"as": "span"}, "children": ["Guest favourite, Top 10%, Near beach, Full kitchen, Cleanliness"], "states": ["default"]},
          {"id": "detail-host", "component": "Text", "props": {"as": "span"}, "children": ["Hosted by 준구, Superhost, 6 years"], "states": ["default"]},
          {"id": "detail-bedrooms", "component": "Text", "props": {"as": "span"}, "children": ["Where you'll sleep: Bedroom 1, Bedroom 2"], "states": ["default"]},
          {"id": "detail-description", "component": "Text", "props": {"as": "span"}, "children": ["Listing description with Show more"], "states": ["default"]}
        ]},
        {"id": "detail-booking", "items": [
          {"id": "detail-booking-card", "component": "Text", "props": {"as": "span"}, "children": ["Booking card: $148/night, dates, guests, Reserve"], "states": ["default"]}
        ]},
        {"id": "detail-footer", "items": [
          {"id": "detail-footer-legal", "component": "Text", "props": {"as": "span"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]}
        ]}
      ],
      "layout": {},
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "evidence": "Deliverable 3 third screen; my-docs/specs/constitution.md (Booking Confirmation)",
      "responsive": "Desktop 1440px; 64px side margins; 1312px content",
      "sections": [
        {"id": "booking-nav", "items": [
          {"id": "booking-logo", "image": "home-airbnb-logo", "alt": "Airbnb logo"}
        ]},
        {"id": "booking-confirm", "items": [
          {"id": "booking-heading", "component": "Text", "props": {"as": "h1"}, "children": ["Your reservation is confirmed"], "states": ["default"]},
          {"id": "booking-summary", "component": "Text", "props": {"as": "span"}, "children": ["Listing title, dates, guests, price breakdown passed from Detail"], "states": ["default"]}
        ]},
        {"id": "booking-actions", "items": [
          {"id": "booking-back", "component": "Text", "props": {"as": "span"}, "children": ["Back to home / View listing buttons"], "states": ["default"]}
        ]},
        {"id": "booking-footer", "items": [
          {"id": "booking-footer-legal", "component": "Text", "props": {"as": "span"}, "children": ["© 2026 Airbnb, Inc."], "states": ["default"]}
        ]}
      ],
      "layout": {},
      "media": []
    }
  ]
}
```
