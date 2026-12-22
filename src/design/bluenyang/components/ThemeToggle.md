ThemeToggle is one round button that steps to the next theme each time it is pressed: Paper, then Night, then round again. The sun turns a quarter and shrinks away while the moon turns in, over 300ms.

| Size | Class | Button | Icon |
| --- | --- | --- | --- |
| sm | `bn-btn--sm` | 32px | 16px |
| md | (default) | 40px | 20px |
| lg | `bn-btn--lg` | 48px | 20px |

- Markup: a ghost icon button with `bn-theme-toggle` and `data-bn-theme-toggle`, holding one icon per theme marked `data-for="light"` and `data-for="dark"` (`akar-icons:sun-fill`, `akar-icons:moon-fill`).
- It sits at the right end of the header, on every page. There is one per page.
- The script sets `data-theme` and the `dark` class on `<html>`, saves the choice under `bn-theme`, and rewrites the button's `aria-label` to name the theme it will switch to.
- The cycle is the `data-themes` attribute, default `"light dark"`. A third theme joins by adding its id there, an icon with `data-for`, and its token block.
- The turn is the only motion. Under reduced motion the icons swap at once.
- Read the saved theme in a small inline script in `<head>` before first paint, so the page never flashes the wrong theme.
