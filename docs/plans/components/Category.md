---
kind: component
component: Category
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=2497-3372
facts_complete: true
open_questions: 0
---

# Category (Filter Chips) — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 2497:3372 Category 구현
- 새로운 독립 컴포넌트 (필터 칩 목록)
- горизонталь 스크롤 가능한 칩 버튼 그룹

## 2. 컴포넌트의 역할

카테고리 필터 칩. 사용자가 숙소 유형을 필터링할 수 있음.

## 3. Figma 구조

```
Category (487×48)
├── Container: flex row, gap 16px, drop shadow
└── Chips (multiple):
    ├── Active chip: bg #D5DFDD, border #D5DFDD, text #304C53
    └── Inactive chips: bg white, border #D5DFDD, text #213338
    
    All chips: 48px height, rounded 24px, padding 16px 24px
    Text: Open Sans Bold 16px, line-height 24px
```

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Active chip bg/border | #D5DFDD | var(--color-surface-raised) |
| Active chip text | #304C53 | var(--color-primary) |
| Inactive chip bg | #FFFFFF | var(--color-shade-01) |
| Inactive chip border | #D5DFDD | var(--color-surface-raised) |
| Inactive chip text | #213338 | var(--color-text) |

## 5. 공개 API

| prop | type | default | description |
|---|---|---|---|
| categories | string[] | required | List of category names |
| selectedCategory | string | — | Currently selected category |
| onCategoryChange | (category: string) => void | — | Category change handler |
| className | string | — | 추가 CSS 클래스 |

## 6. 파일

| File | Change |
|---|---|
| src/components/Category/Category.tsx | New component |
| src/components/Category/Category.css | New styles |
| src/components/Category/Category.stories.tsx | New stories |
| src/components/Category/index.ts | Barrel export |

## 7. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Container | flex row, gap 16px |
| Chip height | 48px |
| Chip border-radius | 24px |
| Active chip | #D5DFDD bg, #304C53 text |
| Inactive chip | white bg, #213338 text |
