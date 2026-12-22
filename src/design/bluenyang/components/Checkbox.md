Checkbox turns one option on or off; a radio picks one of a few. Both are the native input, restyled, inside a label that is the click target.

| Size | Class | Box | Label |
| --- | --- | --- | --- |
| sm | `bn-check bn-check--sm` | 16px | 12/16 |
| md | `bn-check` | 20px | 14/20 |
| lg | `bn-check bn-check--lg` | 24px | 16/24 |

- Markup: `<label class="bn-check"><input type="checkbox">Label</label>`; the same class styles `type="radio"`. Radios in a set share a `name` and sit in a `<fieldset>` with a `<legend>`.
- Checked is the `accent` fill with an `accent-foreground` mark. The box edge is `border-strong`. Disabled is 55% with the label in `muted`.
- The consumer provides a label that reads as a statement ("Email me new posts"). Stack options vertically with 12px between them; a row is for two short options at most.
- A choice that takes effect at once is a Switch. One of two to five views is a SegmentedControl.
