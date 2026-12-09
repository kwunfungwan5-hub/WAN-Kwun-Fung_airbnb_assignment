---
kind: component
component: PageButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=2495-3328
facts_complete: true
open_questions: 0
---

# PageButton (Pagination) — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 2495:3328 Page button 구현
- 새로운 독립 컴포넌트 (페이지네이션)
- Button 컴포넌트의 변형이 아님

## 2. 컴포넌트의 역할

페이지네이션 컨트롤. 이전/다음 버튼과 페이지 번호 표시.

## 3. Figma 구조

```
PageButton (216×40)
├── Container: white bg, border #D3D3D3, rounded 32px, padding 8px 16px, gap 16px
├── Left chevron: 32×32, bg #D5DFDD, rounded 20px
│   └── Chevron icon: 16×16, white stroke
├── Page numbers: "1, 2, 3" - each 32×32, rounded 20px
│   ├── "1" (active): bg #D5DFDD, text gradient #263C42→#1C3035
│   ├── "2": bg white, text gradient
│   └── "3": bg white, text gradient
└── Right chevron: 32×32, bg white, rounded 20px
    └── Chevron icon: 16×16, gradient stroke #263C42→#1C3035
```

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Container border | #D3D3D3 | var(--color-border) |
| Left chevron bg | #D5DFDD | var(--color-surface-raised) |
| Active page bg | #D5DFDD | var(--color-surface-raised) |
| Text gradient | #263C42 → #1C3035 | var(--color-primary-02) → var(--color-shade-02) |

## 5. 텍스트 스타일

| 요소 | Font | Size | Weight | Color |
|---|---|---|---|---|
| Page number | Open Sans | 16px | Bold (700) | Gradient #263C42→#1C3035 |

## 6. 공개 API

| prop | type | default | description |
|---|---|---|---|
| currentPage | number | 1 | Current active page |
| totalPages | number | required | Total number of pages |
| onPageChange | (page: number) => void | — | Page change handler |
| className | string | — | 추가 CSS 클래스 |

## 7. 파일

| File | Change |
|---|---|
| src/components/PageButton/PageButton.tsx | New component |
| src/components/PageButton/PageButton.css | New styles |
| src/components/PageButton/PageButton.stories.tsx | New stories |
| src/components/PageButton/index.ts | Barrel export |
| src/components/PageButton/assets/* | Download chevron SVGs |

## 8. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Container size | 216×40 (auto width based on pages) |
| Chevron buttons | 32×32, rounded 20px |
| Page numbers | 32×32 each, rounded 20px |
| Active page | #D5DFDD background |
| Text gradient | #263C42 → #1C3035 |
