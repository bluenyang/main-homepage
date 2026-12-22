Breadcrumb shows where a page sits, as a row of links ending in the current page.

- One size: 14/22, `muted` links, the current page in `foreground`, a `/` between items drawn by CSS.
- The consumer provides an ordered list inside `<nav aria-label="Breadcrumb">`; the last item has `aria-current="page"` and is not a link.
- Use it on pages two or more levels deep (a blog post, a project detail). The home page and top-level pages have none.
- It wraps onto a second line on phones; never truncate the current page.
