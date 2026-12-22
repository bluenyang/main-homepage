Drawer is the navigation panel that slides in from an edge on screens under 1024px, over a scrim. It holds the same links as the header nav, stacked.

| Size | Class | Width | Use |
| --- | --- | --- | --- |
| sm | `bn-drawer bn-drawer--sm` | 320px (`drawer-sm`), never wider than the screen | A secondary list: "On this page". |
| md | `bn-drawer` | 384px (`drawer-md`) | The main menu. |

| Side | Class |
| --- | --- |
| Left | (default) |
| Right | `bn-drawer--end` |

- Parts: `bn-scrim` (the `overlay` layer, closes on tap), the panel with `role="dialog" aria-modal="true"`, `bn-drawer__head` (title in `display-sm` plus a close IconButton), then a `bn-nav bn-nav--stack bn-nav--lg` list. A nav group opens in place with `bn-collapse`.
- The consumer provides an `id`, the links, and a trigger with `data-bn-drawer-open="<id>"`, `aria-controls` and `aria-expanded`.
- It opens over 420ms and leaves in 220ms. Opening moves focus inside and locks page scroll; Escape, the close button and the scrim all close it.
- Links are left-aligned and one per row, each at least 44px tall.
- Do not show the drawer and the header nav at the same width.
