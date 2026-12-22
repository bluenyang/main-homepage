SectionPills is the row of in-page links that replaces the header nav on a long page (About). The section in view takes the `accent-soft` pill.

| Size | Class | Label | Padding |
| --- | --- | --- | --- |
| sm | `bn-pills bn-pills--sm` | 14/20 600 display | 4px 8px |
| md | `bn-pills` | 16/24 600 display | 6px 12px |
| lg | `bn-pills bn-pills--lg` | 18/28 600 display | 8px 16px |

- The consumer provides one `bn-pill` per section with `data-bn-target="<section id>"`; add `data-bn-spy` on the list and the script keeps `aria-current="true"` on the section in view and scrolls on click.
- The row scrolls sideways when it does not fit; it never wraps.
- Three to seven sections. Labels are one word where possible.
- Under 1024px the same list moves into the Drawer.
