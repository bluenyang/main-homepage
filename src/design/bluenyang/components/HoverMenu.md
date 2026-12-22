HoverMenu is a small panel of links or actions under a trigger. It opens on hover, on keyboard focus and on tap, and closes on Escape, on a tap outside or when focus leaves.

| Size | Class | Min width | Item | Use |
| --- | --- | --- | --- | --- |
| sm | `bn-menu bn-menu--sm` | 160px (`menu-sm`) | 14/22, 6px 8px | Sort and filter choices. |
| md | `bn-menu` | 192px (`menu-md`) | 14/22, 8px 12px | A nav group in the header (GitHub). |
| lg | `bn-menu bn-menu--lg` | 256px (`menu-lg`) | 16/24, 12px | Items with icons, descriptions or shortcuts. |

| Placement | Class |
| --- | --- |
| Centred under the trigger | (default) |
| Left edges aligned | `bn-menu--start` |
| Right edges aligned | `bn-menu--end` |

- Structure: `bn-menu` wraps a `bn-menu__trigger` button (`aria-haspopup`, `aria-expanded`) and a `bn-menu__panel` list of `bn-menu__item` links or buttons. Optional parts: `bn-menu__label`, `bn-menu__sep`, `bn-menu__desc`, `bn-menu__end`, a leading 16px icon.
- The consumer provides the trigger and two to eight items. More than eight is a page, not a menu.
- Hover is never the only way in: the trigger is a real button, so focus and tap open the same panel.
- The panel is `surface` with `shadow-md` and no border, 4px below the trigger, and fades in over 220ms. A checked or current item takes `accent-soft`.
- Do not put a menu inside a menu, and do not use it for form fields: that is a Popover.
