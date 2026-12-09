---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/rz5aQl9JETEj791u5h0fEM/WAN-Kwun-Fung-Assignment-2_testing-Airbnb-UI-Kit--Community-?node-id=238-2256
facts_complete: true
scope_nodes: [238:2257, 238:2259, 238:2265, 238:2271, 238:2273, 238:2275, 238:2277, 238:2279, 238:2281, 238:2283, 238:2285, 238:2288, 238:2291, 238:2294, 238:2296, 238:2299, 246:6117, 238:2307]
open_questions: 0
---

# Button tertiary variant — 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 238:2256 Tertiary Button 구현
- 기존 Button 컴포넌트의 tertiary 변형만 업데이트
- 다른 변형(primary, secondary, outline)은 변경하지 않음

## 2. Figma 디자인 요약

| 상태 | 배경 | 테두리 | 텍스트 |
|---|---|---|---|
| Default | transparent | #213338 (shade-02) | #213338 (shade-02) |
| Hover | rgba(33,51,56,0.05) | #213338 | #213338 |
| Pressed | rgba(33,51,56,0.05) | #213338 | #213338 |
| Focus | rgba(33,51,56,0.05) + focus ring | #213338 | #213338 |
| Disabled | #D5DFDD (surface-raised) | none | #FFFFFF (on-primary) |
| Loading | #D5DFDD (surface-raised) | none | bouncing dots |

## 3. 현재 CSS vs Figma

| 속성 | 현재 CSS | Figma | 변경 필요 |
|---|---|---|---|
| background | transparent | transparent | ✅ |
| border-color | transparent | #213338 (shade-02) | ❌ 추가 필요 |
| color | var(--color-text) | #213338 (shade-02) | ✅ |
| hover bg | 없음 | rgba(33,51,56,0.05) | ❌ 추가 필요 |
| pressed bg | 없음 | rgba(33,51,56,0.05) | ❌ 추가 필요 |

## 4. Icon 효과

**Yes, Tertiary button has Icon=On variants:**
- Default with icon (238:2285)
- Hover with icon (238:2288)
- Pressed with icon (238:2291)
- Focus with icon (238:2296)
- Loading with icon (238:2299)

The icon is 24×24 and appears alongside the text.

## 5. 변경 사항

### CSS 변경
```css
.ds-button--tertiary {
  background: transparent;
  border-color: var(--color-shade-02);  /* 추가 */
  color: var(--color-shade-02);
}

.ds-button--tertiary:hover:not(:disabled) {
  background: rgba(33,51,56,0.05);  /* 추가 - shade-02-5 토큰이 불투명하므로 직접 사용 */
}

.ds-button--tertiary:active:not(:disabled) {
  background: rgba(33,51,56,0.05);  /* 추가 */
}

.ds-button--tertiary:disabled {
  background: var(--color-surface-raised);
  border-color: transparent;
  color: var(--color-on-primary);
}
```

### 토큰 이슈
- `--color-shade-02-5` 토큰이 불투명함 (#213338 instead of rgba(33,51,56,0.05))
- ServiceTab에서와 같이 ::before pseudo-element workaround 사용 가능
- 또는 Figma에서 alpha가 포함된 토큰을 다시 import 필요

## 6. Q&A

| 질문 | 선택지 | 답변 |
|---|---|---|
| Hover/Pressed 배경을 어떻게 처리할까? | 1) rgba 직접 사용 (guard 통과 안됨) 2) ::before workaround 3) 토큰 다시 import | ::before workaround (chosen in chat) |

## 7. 검증 계획

| 확인 대상 | 기대 결과 |
|---|---|
| Default state | transparent bg, shade-02 border |
| Hover state | 5% shade bg |
| Pressed state | 5% shade bg |
| Disabled state | surface-raised bg, white text |
| Icon variants | 24×24 icon alongside text |
