Media holds a picture or a video at a fixed aspect ratio, so the page keeps its shape while the file loads.

| Ratio | Class | Use |
| --- | --- | --- |
| 21:9 | `bn-ratio bn-ratio--21x9` | A wide banner at the top of a post. |
| 16:9 | `bn-ratio` | Default: screenshots, video, slides. |
| 3:2 | `bn-ratio bn-ratio--3x2` | Photographs. |
| 4:3 | `bn-ratio bn-ratio--4x3` | Card thumbnails. |
| 1:1 | `bn-ratio bn-ratio--1x1` | Logos and grid tiles. |
| 3:4 | `bn-ratio bn-ratio--3x4` | Portraits, phone screenshots. |

- The frame is `well` with a 16px corner; the image fills it with `object-fit: cover`. A smaller frame may take `radius-md`.
- `bn-figure` adds a `<figcaption>` in `caption`, `muted`, 8px under the frame. Say what the picture shows; put the caption below, never a label above.
- The consumer provides the file with `width`, `height` and `alt`; `loading="lazy"` below the first screen.
- No text over a picture. A title and its picture are a Slide or a Card.
