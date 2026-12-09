---
kind: page
site: WeekendStays
revision: 5
status: approved
source_ref: my-docs/specs/website-plan.md
facts_complete: true
open_questions: 0
---

# WeekendStays Home Page

```page-spec
{
  "title": "Weekend Stays",
  "locale": "en",
  "catalog": {},
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Figma node 418:8303 - Airbnb UI Kit Home screen",
      "responsive": "Desktop 1280px, Tablet 768px, Mobile 375px",
      "sections": [
        {
          "id": "navigation",
          "items": [
            {
              "id": "main-nav",
              "component": "Navigation",
              "props": {"variant": "main"}
            }
          ]
        },
        {
          "id": "categories",
          "items": [
            {
              "id": "category-tabs",
              "component": "Category",
              "props": {
                "categories": ["All", "Homes", "Hotels", "Experiences", "Services"],
                "selectedCategory": "All"
              }
            }
          ]
        },
        {
          "id": "listings",
          "items": [
            {
              "id": "stay-cards",
              "component": "Card",
              "props": {}
            }
          ]
        },
        {
          "id": "pagination",
          "items": [
            {
              "id": "page-button",
              "component": "PageButton",
              "props": {"totalPages": 3}
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "copyright",
              "children": ["© 2026 Weekend Stays"]
            }
          ]
        }
      ],
      "layout": {},
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Figma 418:8303 | Home page with Navigation, Categories, Cards, Pagination, Footer | Confirmed |
| Parts, public props, eligible scope and versions | Custom components | Navigation, Category, Card, PageButton | Confirmed |
| Routes, events, and real/demo outcomes | / route | Home page at root | Confirmed |
| Layout tokens, viewports and responsive behavior | 1280px max width | 3-col desktop, 2-col tablet, 1-col mobile | Confirmed |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | None | — | resolved |
