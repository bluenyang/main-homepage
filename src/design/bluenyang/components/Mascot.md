Mascot is the cat: the BlueNyang illustration on its white sheet, with eyes that turn toward the pointer. It is the hero of the home page and the one place the brand's blue is spent freely.

| Size | Class | Max width | Corner | Use |
| --- | --- | --- | --- | --- |
| sm | `bn-mascot bn-mascot--sm` | 320px | 16px | A 404 page, an empty state, a sidebar. |
| md | `bn-mascot bn-mascot--md` | 480px | 24px | Beside text on a wide screen. |
| lg | `bn-mascot` | 672px (`mascot-width`) | 24px | The home hero, centred under the header. |

- Three images, stacked: `bn-mascot__art` (`assets/Mascot/bluenyang-hero.png`, 1200 x 650, eyes left blank), then `bn-mascot__eye bn-mascot__eye--left` and `bn-mascot__eye bn-mascot__eye--right`. The eyes rest in place by CSS percentages at every width; `data-bn-mascot` adds the tracking.
- The sheet is `mascot-plate`, white in both themes, with `shadow-sm`. Nothing else is placed on it: no text, no badge, no button.
- Each eye moves on a circle of 2% of the image's short side around its socket; a pointer move is applied once per frame. Touch screens and reduced motion keep the eyes at rest.
- Without the script the eyes simply rest, looking ahead. `assets/Mascot/bluenyang-static.jpg` (eyes drawn in) is for a link preview image or print.
- Do not recolour, crop, mirror or rotate the cat, and never show more than one live cat on a page.
- The consumer provides only the placement. Alt text is on the art; the eyes are `alt=""`.
