Table sets rows that share columns so values can be compared: a spec sheet, a size chart, a changelog.

| Size | Class | Cell padding | Text |
| --- | --- | --- | --- |
| sm | `bn-table bn-table--sm` | 8px 16px | 12/18 |
| md | `bn-table` | 12px 16px | 14/22 |
| lg | `bn-table bn-table--lg` | 16px | 16/26 |

- Horizontal rules only, no outer border, no zebra, full width. Heads are `label` in `muted`, sentence case, and never wrap.
- Numbers are tabular and right-aligned with `is-num` on both the head and the cells; put a non-breaking space before a unit.
- Wrap the table in `bn-table-wrap` so it scrolls sideways on phones while the page does not.
- The consumer provides `<th scope="col">` heads and five rows or fewer per view; a longer set gets Pagination.
- Two columns of label and value are a description list, not a table.
