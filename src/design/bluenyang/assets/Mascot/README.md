The hero illustration and its moving eyes. Copied from `src/assets` in the homepage repository.

- `bluenyang-hero.png` (1200 x 650, opaque white ground): the cat sitting in a field, drawn with blank eye sockets. The base layer of the Mascot component.
- `bluenyang-eye-left.png`, `bluenyang-eye-right.png` (75 x 70 each, transparent): the pupils, laid over the art and moved by the script. Left is the viewer's left.
- `bluenyang-static.jpg` (1200 x 650): the same picture with the eyes drawn in. Use it where nothing can move: a no-script fallback, a link preview image, print.
- The art has a white ground, so it always sits on `mascot-plate` with a `radius-2xl` corner, in Paper and in Night.
- Show it at 320, 480 or 672px wide (Mascot sm, md, lg). Do not crop, recolour, mirror or draw over it.
