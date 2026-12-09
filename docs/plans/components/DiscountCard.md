---
kind: component
component: Card
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=238-2461
facts_complete: true
open_questions: 0
---

# Card Discount Variant — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 238:2461 Discount Card를 Card 컴포넌트의 variant로 구현
- 기존 Card 컴포넌트에 `originalPrice` prop 추가하여 discount variant 활성화
- Default Card는 기존대로 유지

## 2. Card 컴포넌트 구조

```
Card (312×352)
├── Default variant: bg #FAF9F6, shadow, single price
└── Discount variant (when originalPrice is provided):
    ├── bg: white (no shadow)
    ├── Star badge: top 45px
    └── Price section:
        ├── Original price (strikethrough, #5E5E5E)
        └── Discount price (larger, #213338)
```

## 3. Card Props (추가/변경)

| prop | type | default | description |
|---|---|---|---|
| originalPrice | string | — | Original price with strikethrough (triggers discount variant) |
| price | string | required | Discount price (when originalPrice provided) or single price |

## 4. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Discount variant trigger | originalPrice prop provided |
| Background | white (no shadow) |
| Original price | 16px bold, #5E5E5E, strikethrough |
| Discount price | 25px bold, #213338 |
| Star badge position | top: 45px |
