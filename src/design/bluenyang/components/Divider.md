Divider is one hairline in `border` that separates two groups when whitespace alone is not enough.

| Variant | Class |
| --- | --- |
| Horizontal | `bn-divider` on an `<hr>` |
| With a label | `bn-divider bn-divider--label` with `role="separator"` |
| Vertical | `bn-divider bn-divider--vertical` inside a flex row. As tall as the text (1em), centred on the line. |
| Vertical, full height | add `bn-divider--stretch` to fill the row between two blocks. |

- One weight only: 1px. Emphasis comes from the space around it (16, 24 or 40px), not from a thicker or darker line.
- Try whitespace first. A divider after every item is a list; use List.
- The label is one short word in `caption`, `muted`.
