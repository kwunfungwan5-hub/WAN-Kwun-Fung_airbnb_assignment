---
kind: component
component: ServiceTab
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/?node-id=418-3150
facts_complete: true
open_questions: 0
---

# ServiceTab — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 418:3150 Service Tab 구현 (Default, Hover, Selected)
- Figma 파일·노드: rz5aQl9JETEj791u5h0fEM / 418:3150 / 2026-12-08
- 대상 코드·토큰 기준 버전: src/tokens/tokens.css (approved revision 2)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실 | AI의 해석 |
|---|---|---|
| 부품의 역할 | Category tab with icon + label | Clickable tab for Airbnb-style category navigation |
| 크기 | 96×132 (Default/Selected), 96×136 (Hover) | Fixed 96px width, height varies by state |
| 상태 | Default, Hover, Selected | CSS :hover for hover; `selected` prop for selected |

## 3. Figma 상태 목록

| 상태 | 크기 | Icon item bg | Icon item padding | Service Icon | Label gap |
|---|---|---|---|---|---|
| Default | 96×132 | white | 8px | 64×64 icon | 4px |
| Hover | 96×136 | shade-02-5 (5%) | 6px | 64×64 icon | 8px |
| Selected | 96×132 | shade-02-5 (5%) | 6px | 80×80, border 1.5px primary-02, rounded 8px | 4px |

## 4. 색·토큰 대응

| 요소 | Figma 값 | 토큰 |
|---|---|---|
| Default icon bg | #FFFFFF | var(--color-surface-bright) |
| Hover/Selected icon bg | rgba(33,51,56,0.05) | var(--color-surface-tint-hover) as a tint layer at opacity 0.05 (the imported primitive stores #213338 opaque; the 5% is Figma's fill alpha, applied here so the computed tint equals the source) |
| Selected icon border | #263C42 | var(--color-primary-hover) |
| Label text | #FFFFFF | var(--color-on-primary) |

## 5. 아이콘

Icon glyph = `fa6-solid:earth-americas`, copied path-for-path from the Figma asset URL in the facts file (node 418:3150), icon-only, currentColor-free (kept as sourced).
- The student's `my-assets/icons/service-tab*.svg` are whole 160×160 tiles (white tile + glyph + baked-in label text). They are visual reference only, never the icon source: using them would duplicate the label prop and freeze text into artwork.
- Default: icon shows at 64×64 centered in 96×96 icon item
- Hover: icon shows at 64×64 directly
- Selected: ServiceIcon at 80×80 with border and bg

## 6. 동작·상태

- Root is a real `<button type="button">`; `selected` maps to `aria-pressed`; click fires `onClick` once (release inside; drag-off cancels).
- Selection within the group is the page's job (Home hero tabs: "All" first; a click changes the selection within this group only).
- Hover/Pressed/Focus use `:hover` / `:active` / `:focus-visible` with the shared feedback mapping (student reference node 393-9507); no state props for transient states; no disabled variant in Figma, so none is invented.
- Label: Open Sans Bold 25 px / line 32 (Heading/Section), var(--color-on-primary), centred, one line.

## 7. 공개 API

| prop | type | default | description |
|---|---|---|---|
| label | string | required | Category name |
| selected | boolean | false | Whether tab is selected |
| icon | ReactNode | optional | Custom icon (defaults to ServiceIcon) |

## 8. 파일

| File | Change |
|---|---|
| src/components/ServiceTab/ServiceTab.tsx | New component |
| src/components/ServiceTab/ServiceTab.css | Styles for 3 states |
| src/components/ServiceTab/ServiceTab.stories.tsx | Default, Hover, Selected stories + master vs Home examples |
| src/components/ServiceTab/index.ts | Barrel export |

## 9. Q&A

| 질문 | 선택지 | 답변 |
|---|---|---|
| Hover bg rgba(33,51,56,0.05) matches shade-02-5 token? | Yes / No | Yes, use shade-02-5 (chosen in chat) |
| Roles for the white tile and the 5% tint? | Use these roles / Change some roles | Use these roles: surface-bright, surface-tint-hover (AI proposal, chosen in chat) |
| Icon source: Figma icon-only asset or the student's 160×160 tiles? | Figma asset / student tiles | Figma icon-only asset; student tiles are reference only because they bake the label in (chosen in chat) |

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 |
|---|---|---|
| Default state | white bg, 96×96 icon area | Storybook visual |
| Hover state | 5% shade bg, :hover | Storybook hover |
| Selected state | 5% shade bg, 80×80 bordered icon | Storybook |
| Label | Open Sans Bold 25px, white | Storybook |
| pnpm typecheck | pass | CLI |
