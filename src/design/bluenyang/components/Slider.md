Slider picks a value along a range by dragging: a volume, a size, a count. It is the native `<input type="range">`, so arrows, Home and End work.

| Size | Class | Track | Thumb |
| --- | --- | --- | --- |
| sm | `bn-range bn-range--sm` | 4px (`track-sm`) | 16px |
| md | `bn-range` | 8px (`track-md`) | 20px |
| lg | `bn-range bn-range--lg` | 12px (`track-lg`) | 24px |

- The filled part is `accent`, the rest `well-strong`; the thumb is `surface` with a 2px `accent` edge and shows the focus ring. The script writes the fill position to `--_v`.
- `bn-range-field` adds a label row with the live value (`<output data-bn-range-value data-unit="%">`) and an optional `bn-range-field__scale` of tick labels.
- The consumer provides `min`, `max`, `step`, a label, and the unit. Always show the number; a slider with no readout is a guess.
- Width follows the container; keep it between 160px and 480px so one step is draggable.
- For an exact number use a TextField with `inputmode="numeric"`. For on or off use a Switch.
