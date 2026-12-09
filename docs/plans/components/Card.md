---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=238-2494
facts_complete: true
open_questions: 0
---

# Card — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 238:2494 Card (Default Card) 구현
- Figma 파일·노드: rz5aQl9JETEj791u5h0fEM / 238:2494
- 크기: 312×352

## 2. 컴포넌트의 역할

Airbnb 스타일 리스팅 카드. 이미지 + 하트 아이콘 + 페이지네이션 + 가격 배지 + 위치/날짜/가격 정보 + Superhost 배지.

## 3. Figma 구조

| 섹션 | 크기 | 설명 |
|---|---|---|
| Card container | 312×352 | bg #FAF9F6, rounded 16px, shadow 8px 8px 16px rgba(33,51,56,0.1) |
| Image section | 296×240 (312-16) | rounded 8px, relative positioning |
| Heart icon | 24×24 | top-right, absolute |
| Pagination dots | 52×8 | bottom-center, absolute |
| Star/price badge | 68×24 | left side, vertically centered, white bg, rounded 8px |
| Content section | 296×auto | padding 8px, gap 4px |
| Superhost badge | auto | absolute, top-left, white bg, rounded 8px |

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Card bg | #FAF9F6 | var(--color-bg) / var(--color-neutral-01) |
| Title text | #213338 | var(--color-text) / var(--color-shade-02) |
| Subtitle/dates | #5E5E5E | var(--color-neutral-08) |
| Price text | #213338 | var(--color-text) |
| Superhost text | #201A1A | 없음 — inline 사용 |
| Badge bg | #FFFFFF | var(--color-shade-01) |

## 5. 텍스트 스타일

| 요소 | Font | Size | Weight | Line-height |
|---|---|---|---|---|
| Title (location) | Open Sans | 20px | Bold (700) | 24px |
| Subtitle (park) | Open Sans | 16px | Regular (400) | 24px |
| Dates | Open Sans | 16px | Regular (400) | 24px |
| Price | Open Sans | 20px | Bold (700) | 24px |
| Superhost | SF Pro | 14px | Semibold (590) | normal |
| Star rating | Open Sans | 16px | Regular (400) | 24px |

## 6. 아이콘

| 아이콘 | 크기 | 소스 |
|---|---|---|
| Heart | 24×24 | Figma SVG (imgHeart) |
| Pagination dots | 52×8 | Figma SVG (imgFrame1) |
| Star | 16×16 | Figma SVG (imgStar1) |
| Card image | 296×240 | Figma PNG (imgFrame78) |

## 7. 공개 API

| prop | type | default | description |
|---|---|---|---|
| image | string | required | Card image URL |
| title | string | required | Location title |
| subtitle | string | — | Park/area name |
| dates | string | — | Date range |
| price | string | required | Price per night |
| rating | string | — | Star rating (e.g. "4.91") |
| isSuperhost | boolean | false | Show Superhost badge |
| isFavorite | boolean | false | Heart icon filled state |
| className | string | — | 추가 CSS 클래스 |

## 8. 파일

| File | Change |
|---|---|
| src/components/Card/Card.tsx | New component |
| src/components/Card/Card.css | New styles |
| src/components/Card/Card.stories.tsx | New stories |
| src/components/Card/index.ts | Barrel export |
| src/components/Card/assets/* | Download SVG/PNG assets |

## 9. Q&A

- 없음

## 10. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Card size | 312×352 |
| Image section | 296×240, rounded 8px |
| Heart icon | 24×24, top-right |
| Star badge | 68×24, white bg |
| Title | Open Sans Bold 20px |
| Superhost badge | White bg, rounded 8px |
