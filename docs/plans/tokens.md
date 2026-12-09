---
kind: tokens
revision: 3
status: approved
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: e8a1af7d619c8fc367a134505bee80dec215b3b972e7f0959e497fdd4bf46669
content_hash: 131cdde17cbcb72a1311639e173c2e3a7e4b5e7892603bf1603afe546ad3978d
open_questions: 0
---
# Color Roles — Airbnb UI Kit

Figma file: WAN Kwun Fung Assignment 2 — Airbnb UI Kit (Community)
Imported node: 245:3518 (Colors)

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | neutral-01 | 245:3518 | #FAF9F6 | Lightest neutral — page background |
| surface | neutral-02 | 245:3518 | #E7EEED | Card/panel default surface |
| surface-raised | neutral-03 | 245:3518 | #D5DFDD | Elevated elements, slightly darker for contrast |
| border | neutral-04 | 245:3518 | #D3D3D3 | Subtle borders |
| border-strong | neutral-07 | 245:3518 | #53686C | Emphasized borders |
| text | shade-02 | 245:3518 | #213338 | Darkest shade — primary text |
| text-secondary | neutral-07 | 245:3518 | #53686C | Secondary text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Disabled text |
| primary | primary-01 | 245:3518 | #304C53 | Figma primary — buttons, key actions |
| primary-hover | primary-02 | 245:3518 | #263C42 | Darker primary on hover |
| primary-active | shade-02 | 245:3518 | #213338 | Darkest on active/press |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on dark primary buttons |
| danger | error-02 | 245:3518 | #C13515 | Figma error color |
| success | discounts | 245:3518 | #008A05 | Figma green — success/discounts |
| warning | neutral-06 | 245:3518 | #B0B0B0 | Mid-neutral as caution (no warm amber in palette) |
| info | link | 245:3518 | #004CC4 | Figma link blue — informational |
| surface-bright | shade-01 | 245:3518 | #FFFFFF | White raised tile/header surface over imagery (ServiceTab Icon item, hero header); same value as on-primary but a surface role |
| surface-tint-hover | shade-02-5 | 245:3518 | #213338 | Figma "Shade 02 - 5%", the primitive color of the Hover/Selected Icon-item tint; the imported primitive stores the color opaque, so the 5% fill alpha is a state value applied by the component (tint layer at opacity 0.05), recorded in the ServiceTab plan |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 12.50:1 | pass |
| text | surface | 11.19:1 | pass |
| text | surface-raised | 9.67:1 | pass |
| text-secondary | bg | 5.60:1 | pass |
| text-secondary | surface | 5.01:1 | pass |
| text-secondary | surface-raised | 4.33:1 | warning |
| text-disabled | bg | 1.69:1 | disabled (exempt) |
| text-disabled | surface | 1.51:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.31:1 | disabled (exempt) |
| on-primary | primary | 9.19:1 | pass |
| on-primary | primary-hover | 11.62:1 | pass |
| on-primary | primary-active | 13.16:1 | pass |
| danger | bg | 5.27:1 | pass |
| danger | surface | 4.71:1 | pass |
| warning | bg | 2.06:1 | warning |
| warning | surface | 1.84:1 | warning |
| success | bg | 4.30:1 | warning |
| success | surface | 3.85:1 | warning |
| info | bg | 7.05:1 | pass |
| info | surface | 6.31:1 | pass |
<!-- token-contrast:end -->

## Q&A

- Q: Use these color roles? → A: Use these roles (Recommended) (AI proposal, chosen in chat)
- Q: Use these roles for the ServiceTab white tile and 5% tint (surface-bright, surface-tint-hover)? → A: Use these roles (Recommended) (AI proposal, chosen in chat 2026-12-09)
