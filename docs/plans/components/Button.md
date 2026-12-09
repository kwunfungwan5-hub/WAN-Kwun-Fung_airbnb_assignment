---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
facts_complete: true
scope_nodes: [238:2154, 238:2156, 238:2158, 238:2160, 238:2162, 238:2164, 238:2166, 238:2168, 238:2174, 238:2180, 238:2183, 238:2186]
open_questions: 0
---

# Button primary variant — 구현 계획

부품: Button (variant="primary" only)

## 1. 요청과 적용 규칙

- 요청한 작업: Figma의 Primary Button 디자인을 기존 Button 컴포넌트의 primary 변형에 반영
- 읽은 공통 규칙: `docs/ai-component-workflow.md`
- Figma 파일·노드·조회 시점: rz5aQl9JETEj791u5h0fEM / 238:2153 / 2026-12-07 캐시
- 대상 코드·토큰 기준 버전: src/tokens/tokens.css (approved revision 2)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Primary Buttons — main action button | Primary action button with gradient bg | 확인 |
| 누를 수 있는 영역 | Full Width: 520×56, Small: 88×56, padding 8px 16px | Entire button area is clickable | 확인 |
| 클릭/선택/열림 동작 | Figma state variants: Default→Hover→Pressed | CSS :hover/:active pseudo-classes | 확인 |
| 키보드·포커스 범위 | Focus: 528×64 outer (4px gap + 2px border around 520×56) | box-shadow focus ring, 4px shade-02 + 2px border | 확인 |
| disabled 동작 | Disabled bg: #D5DFDD (surface-raised), no gradient | Flat bg, no gradient, cursor not-allowed | 확인 |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: `src/components/Button/Button.tsx`
- 기존 props: variant, size (l/m/s), hasIcon, children, + standard button attrs
- 기존 원본 수정 이유: Figma 디자인이 gradient, bold font, custom focus ring, loading state, full-width 등 기존과 다름
- 변경할 파일:
  - `src/components/Button/Button.tsx` — add `loading`, `fullWidth` props
  - `src/components/Button/Button.css` — gradient bg, bold font, focus ring, disabled/loading, full-width
  - `src/components/Button/Button.stories.tsx` — add Loading/FullWidth stories, update Figma URL
  - `src/components/Button/Button.figma.tsx` — update Figma URL, add fullWidth mapping
- 승인된 변경에서 영향받는 기존 사용처: primary variant only; secondary/outline/tertiary unchanged

## 4. Nested parts

No nested Figma instances found. The loading dots SVG is drawn inside this part.

- Confirmed absence of nested instances: no component instances inside the Primary Button node

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2164 Default, Full Width | read 520×56 | default | root | gradient #304C53→#29434A | none | :base | 확인 |
| 238:2166 Default, Small | read 88×56 | default | root | auto width | none | :base | 확인 |
| 238:2154 Hover, Full Width | read 520×56 | :hover | root | gradient #29434A→#263C42 | none | :hover | 확인 |
| 238:2156 Hover, Small | read 88×56 | :hover | root | gradient #29434A→#263C42 | none | :hover | 확인 |
| 238:2160 Pressed, Full Width | read 488×56 | :active | root | gradient #263C42→#1C3035, narrower | none | :active | 확인 |
| 238:2162 Pressed, Small | read 88×56 | :active | root | gradient #263C42→#1C3035 | none | :active | 확인 |
| 238:2180 Focus, Full Width | read 528×64 | :focus-visible | outer ring | 4px shade-02 gap + 2px border #D3D3D3 | none | box-shadow | 확인 |
| 238:2183 Focus, Small | read 112×64 | :focus-visible | outer ring | same ring pattern | none | box-shadow | 확인 |
| 238:2186 Disabled, Full Width | read 520×56 | :disabled | root | bg #D5DFDD flat | none | :disabled | 확인 |
| 238:2158 Disabled, Small | read 88×56 | :disabled | root | bg #D5DFDD flat | none | :disabled | 확인 |
| 238:2168 Loading, Full Width | read 520×56 | loading prop | root + dots | bg #D5DFDD, ellipsis SVG | ellipses | loading prop | 확인 |
| 238:2174 Loading, Small | read 88×56 | loading prop | root + dots | bg #D5DFDD, ellipsis SVG | ellipses | loading prop | 확인 |

- Focus 링이 감싸는 정확한 범위와 근거: 4px background padding + 2px border around the button. Implemented as box-shadow: 0 0 0 4px shade-02, 0 0 0 6px border.
- Figma에 실제로 없는 상태·조합: Icon=On variants not in scope (all are Icon=Off)
- Pressed width difference (488 vs 520): Figma shows a 32px shrink — interpreted as visual feedback, not actual width change in code (CSS :active will not change width)

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| bg Default | gradient #304C53→#29434A | primary-01 + intermediate | primary | linear-gradient(to right, var(--color-primary-01), #29434A) | partial | #29434A not a token — used directly |
| bg Hover | gradient #29434A→#263C42 | intermediate + primary-02 | primary-hover | linear-gradient(to right, #29434A, var(--color-primary-02)) | partial | #29434A not a token |
| bg Pressed | gradient #263C42→#1C3035 | primary-02 + darker | primary-active | linear-gradient(to right, var(--color-primary-02), #1C3035) | partial | #1C3035 not a token |
| text/icon | #FFFFFF | shade-01 | on-primary | var(--color-on-primary) | 확인 | — |
| bg Disabled | #D5DFDD | neutral-03 | surface-raised | var(--color-surface-raised) | 확인 | — |
| bg Loading | #D5DFDD | neutral-03 | surface-raised | var(--color-surface-raised) | 확인 | — |
| Focus ring bg | #213338 | shade-02 | — | var(--color-shade-02) | 확인 | box-shadow inner ring |
| Focus ring border | #D3D3D3 | neutral-04 | border | var(--color-border) | 확인 | box-shadow outer ring |
| Loading dots | #E7EEED + #FFFFFF | neutral-02 + shade-01 | — | direct | 확인 | SVG fill colors |

- #29434A and #1C3035 are intermediate gradient stops from Figma, not in the token palette. Used directly in CSS as hardcoded values alongside token references.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 확인 여부 |
|---|---|---|---|---|
| imgEllipses (loading dots) | hash 9f8c9adbcd7dd9d71badbfdb4d32d32243810c31.svg | 36×8, circles r=4, fills: #E7EEED + #FFFFFF + #FFFFFF | Loading Full Width (238:2168), Loading Small (238:2174) | 확인 |

SVG source:
```svg
<svg width="36" height="8" viewBox="0 0 36 8" fill="none">
  <circle cx="4" cy="4" r="4" fill="#E7EEED"/>
  <circle cx="18" cy="4" r="4" fill="white"/>
  <circle cx="32" cy="4" r="4" fill="white"/>
</svg>
```

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| loading | Figma Loading state | false / boolean | Shows dots SVG, aria-busy="true", disables interaction | disabled when loading | 확인 |
| fullWidth | Figma "Full Width" size | false / boolean | width: 100% — button fills container | — | 확인 |
| variant | existing | "primary" / primary\|secondary\|outline\|tertiary | unchanged | — | 기존 |
| size | Figma: only Small (88×56) and Full Width (520×56), both 56px | "s" / s\|full | s = auto width 56px height; full = 100% width 56px height | — | 확인 |
| hasIcon | existing | false / boolean | unchanged | — | 기존 |
| onClick | existing | — | unchanged | keyboard: Enter/Space | 기존 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Disabled text color: Figma shows white (#FFFFFF) on #D5DFDD bg — contrast ~3.8:1, below 4.5:1 | Keep white (match Figma) / Use darker text (better a11y) | Keep white (match Figma) (chosen in chat) | resolved |
| Q-02 | Loading dots animation: Figma shows static SVG | Static (match Figma) / CSS bounce animation (better UX) | CSS bounce animation (chosen in chat) | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Default gradient bg | gradient #304C53→#29434A | Storybook visual check | matches Figma |
| Hover gradient | gradient #29434A→#263C42 | hover in Storybook | matches Figma |
| Focus ring | 4px shade-02 + 2px border | Tab to button | matches Figma 528×64 outer |
| Disabled bg | flat #D5DFDD | disabled story | matches Figma |
| Loading dots | ellipsis SVG on #D5DFDD | loading story | matches Figma |
| Full width | width: 100% | fullWidth story | fills container |
| Font weight | bold (700) | computed style | matches Figma |
| pnpm ai:check Button | pass | CLI | exit 0 |
| pnpm ai:verify Button | pass | CLI | exit 0 |
| pnpm typecheck | pass | CLI | exit 0 |
| pnpm ds:guard | pass | CLI | exit 0 |

## 11. 사용자 검토

- 승인한 revision:
- 구현 전에 남은 조건: Q-01, Q-02 답변 필요
