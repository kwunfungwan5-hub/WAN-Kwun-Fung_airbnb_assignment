---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=238-2461
facts_complete: true
open_questions: 0
---

# Card Discount variant — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 238:2461 Discount Card 구현
- 기존 Card 컴포넌트에 discount variant 추가
- Default Card는 변경하지 않음

## 2. Discount Card vs Default Card

| 속성 | Default Card | Discount Card |
|---|---|---|
| 배경 | #FAF9F6 (bg) | #FFFFFF (white) |
| 그림자 | 8px 8px 16px rgba(33,51,56,0.1) | 없음 |
| Star badge 위치 | top: 50% - 71px | top: 45px |
| 가격 표시 | $289 (single price) | ~~$289~~ $128 (discount) |
| 할인 가격 스타일 | 20px bold | 25px bold, lineHeight 32px |
| 원 가격 | 없음 | 16px bold, #5E5E5E, strikethrough |

## 3. Discount Card 구조

```
Card (312×352, white bg, no shadow)
├── Image section (296×240, rounded 8px)
│   ├── Heart icon (24×24, top-right)
│   ├── Pagination dots (52×8, bottom-center)
│   └── Star/price badge (68×24, left:16px, top:45px)
├── Superhost badge (white bg, rounded 8px, top:16px, left:16px)
└── Content section
    ├── Title: "Groveland, California" (20px bold)
    ├── Subtitle: "Yosemite National Park" (16px regular, #5E5E5E)
    ├── Dates: "Oct 23 - 28" (16px regular, #5E5E5E)
    └── Price section
        ├── Original: "$289" (16px bold, #5E5E5E, strikethrough)
        └── Discount: "$128" (25px bold, #213338, lineHeight 32px)
```

## 4. 새로운 Props

| prop | type | default | description |
|---|---|---|---|
| originalPrice | string | — | Original price with strikethrough |
| discountPrice | string | — | Discounted price (larger) |

기존 `price` prop은 discount price로 사용. `originalPrice`가 있으면 discount card로 렌더링.

## 5. CSS 변경

```css
/* Discount Card specific */
.ds-card--discount {
  background: var(--color-shade-01);  /* white, no shadow */
}

.ds-card__price-section {
  display: flex;
  align-items: center;
  gap: calc(var(--spacing) * 1);
}

.ds-card__original-price {
  font-size: calc(var(--spacing) * 4);  /* 16px */
  font-weight: 700;
  color: var(--color-neutral-08);  /* #5E5E5E */
  text-decoration: line-through;
  position: relative;
}

.ds-card__discount-price {
  font-size: 25px;  /* Heading/Section */
  font-weight: 700;
  line-height: calc(var(--spacing) * 8);  /* 32px */
  color: var(--color-shade-02);
}
```

## 6. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Card size | 312×352 |
| Background | white (no shadow) |
| Original price | 16px bold, #5E5E5E, strikethrough |
| Discount price | 25px bold, #213338 |
| Star badge position | top: 45px |
