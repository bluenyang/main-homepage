Skeleton holds the place of content that is loading, in the shape the content will take, so nothing jumps when it arrives.

| Shape | Class | Size it with |
| --- | --- | --- |
| Block | `bn-skeleton` | `width`, `height` or `aspect-ratio` of the real thing. |
| Text line | `bn-skeleton bn-skeleton--text` | `font-size` of the text it stands for; `width` as a share of the line. |
| Circle | `bn-skeleton bn-skeleton--circle` | An avatar token for both sides. |

- A `well` fill that breathes between 100% and 55% opacity every 1.6 seconds; still under reduced motion.
- Mirror the real layout: the same avatar size, the same number of lines, the last line shorter.
- The consumer hides the skeleton from assistive tech (`aria-hidden="true"`) and marks the region `aria-busy="true"` until content replaces it.
- Use it for lists, cards and tables. For a button or an unknown shape use Spinner. Do not show a skeleton for less than 300ms.
