Tooltip names a control that has no visible label, in a small dark bubble beside it.

- One size: 12/18 text on `foreground` with `background` ink, 4px 8px padding, `radius-sm`, 8px from the control. Above by default; `bn-tooltip--bottom` puts it under. It is centred on the control; near the edge of the screen use `bn-tooltip--start` or `bn-tooltip--end` so it lines up with that edge instead of running off it.
- It waits 800ms on hover and shows at once on keyboard focus. It fades in over 120ms and does not move.
- Markup: `<span class="bn-tooltip">` around the control and a `<span class="bn-tooltip__bubble" role="tooltip" id="…">`; the control points at it with `aria-describedby`.
- The consumer provides two to four words. A tooltip holds no links, no buttons and nothing a reader must see: touch screens never show it.
- Use it on icon buttons whose meaning is not obvious. A control with a visible label needs none.
