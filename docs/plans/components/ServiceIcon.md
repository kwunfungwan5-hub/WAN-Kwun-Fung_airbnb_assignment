---
kind: component
component: ServiceIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=418-3128
facts_complete: true
open_questions: 0
---

# ServiceIcon — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 418:3128의 Service Icon 5종 구현
- Figma 파일·노드·조회 시점: rz5aQl9JETEj791u5h0fEM / 418:3128 / 2026-12-08
- 대상 코드·토큰 기준 버전: src/tokens/tokens.css (approved revision 2)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실 | AI의 해석 |
|---|---|---|
| 부품의 역할 | 5 category tab icons (All, Homes, Hotels, Experiences, Services) | Category selector icons for Airbnb-style navigation |
| 크기 | 80×80px per Figma | Fixed 80×80 container |
| 아이콘 소스 | SVG exports from Figma (160×160 viewBox, displayed at 80×80) | Use original SVG assets, scale to 80×80 |

## 3. Figma 변형 목록

| 변형 | Figma 노드 | SVG asset | 설명 |
|---|---|---|---|
| All | 418:3155 | assets/all.svg | Compass/location icon |
| Services | 418:3128 | assets/services.svg | House with roof icon |
| Homes | — | assets/homes.svg | Building/house icon |
| Experiences | — | assets/experiences.svg | Globe/world icon |
| Hotels | — | assets/hotels.svg | Door/entrance icon |

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Icon background | #FFFFFF (white rect) | var(--color-shade-01) |
| Icon stroke/fill | #213338 | var(--color-shade-02) / var(--color-text) |
| Label text | #FFFFFF on dark bg | var(--color-on-primary) |

SVG assets are used as-is from Figma exports — colors are baked into the SVG.

## 5. 공개 API

| prop | type | default | description |
|---|---|---|---|
| variant | "all" \| "homes" \| "hotels" \| "experiences" \| "services" | required | Which icon to show |

## 6. 파일

| File | Change |
|---|---|
| src/components/ServiceIcon/ServiceIcon.tsx | New component with inline SVG glyphs |
| src/components/ServiceIcon/ServiceIcon.css | 80×80 container styles |
| src/components/ServiceIcon/ServiceIcon.stories.tsx | Grid layout with labels below each icon |
| src/components/ServiceIcon/index.ts | Barrel export |
| src/components/ServiceIcon/assets/*.svg | 5 Figma SVG exports |

## 7. Q&A

- No open questions. SVG assets provided by user.
