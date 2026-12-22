Carousel is a row of slides you move through sideways: by swipe, trackpad, the arrow buttons, the dots or the keyboard. Native scroll-snap does the moving, so it works before any script loads.

| Slide width | Class | In view at 1152px | Use |
| --- | --- | --- | --- |
| Full | `bn-carousel` | 1 | Panel slides, one large picture. |
| lg | `bn-carousel bn-carousel--lg` | 480px (`slide-lg`), about 2 | Media with a caption. |
| md | `bn-carousel bn-carousel--md` | 320px (`slide-md`), about 3 | Project cards. |
| sm | `bn-carousel bn-carousel--sm` | 240px (`slide-sm`), about 4 | Small cards, logos. |
| Half, third | `bn-carousel--half`, `bn-carousel--third` | exactly 2 or 3 | When the count must be exact. |

| Slide | Class | Shape |
| --- | --- | --- |
| Media slide | `bn-slide` | A `bn-ratio` picture, then a title (`heading-sm`) and one line under it. |
| Panel sm | `bn-slide bn-slide--panel bn-slide--sm` | 4:3, 20px padding, title 26/32 display. |
| Panel md | `bn-slide bn-slide--panel` | 16:9, 32px padding, title 34/40 display. |
| Panel lg | `bn-slide bn-slide--panel bn-slide--lg` | 21:9, 48px padding, title 44/50 display. |

- Structure: `bn-carousel` > `bn-carousel__viewport` (focusable, scrolls) > `bn-carousel__track` list > `bn-carousel__slide` items; then `bn-carousel__controls` with `bn-carousel__dots`, an optional `bn-carousel__count` ("2 / 5") and the `bn-carousel__prev` and `bn-carousel__next` icon buttons. The script fills the dots and keeps everything in step.
- The arrows are sm outline icon buttons under the slides, right-aligned; the previous arrow is disabled on the first slide and the next on the last. `bn-carousel--overlay` moves them onto the picture for full-width media.
- It does not move by itself. `data-bn-autoplay="6000"` turns autoplay on (4 seconds at least); it then needs a pause button (`data-bn-carousel-pause`), stops on hover and focus, and never runs under reduced motion.
- The consumer provides three to eight slides of one kind, an `aria-label` for the region, and real titles. Fewer than three is a grid.
- Never put the only copy of something important on slide two or later, and never use a carousel as the home hero: that place belongs to the Mascot.
