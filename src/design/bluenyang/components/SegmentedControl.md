SegmentedControl picks one of two to five views of the same content, in place. It is a group of buttons on a `well` track; the chosen one lifts onto `surface`.

| Size | Class | Track height | Label |
| --- | --- | --- | --- |
| sm | `bn-seg bn-seg--sm` | 32px | 12/16 600 |
| md | `bn-seg` | 40px | 14/20 600 |
| lg | `bn-seg bn-seg--lg` | 48px | 16/24 600 |

- The consumer provides two to five short labels and marks the chosen item with `aria-pressed="true"` (or `role="radio"` with `aria-checked` inside a `radiogroup`).
- Use it for filters and view switches that apply at once. For navigation between pages use Tabs or the header nav.
- Labels are one or two words in sentence case. More than five options is a Select.
