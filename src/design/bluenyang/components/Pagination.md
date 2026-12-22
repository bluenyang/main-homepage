Pagination moves through a long list of posts, page by page.

| Size | Class | Item |
| --- | --- | --- |
| sm | `bn-pagination bn-pagination--sm` | 32px round, 12px numerals |
| md | `bn-pagination` | 40px round, 14px numerals |

- The current page is `accent-soft` with `aria-current="page"`; numerals are tabular.
- The consumer provides the page links, previous and next with an `aria-label`, and `aria-disabled="true"` at either end.
- Show the first page, the last page and one neighbour either side of the current; collapse the rest to "…".
- With fewer than five pages, or on phones, use the simple form: two outline buttons, "Newer posts" and "Older posts".
