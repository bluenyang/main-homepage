Avatar shows a person, a team or a project as a small picture, or as initials when there is none.

| Size | Class | Side | Initials | Use |
| --- | --- | --- | --- | --- |
| xs | `bn-avatar bn-avatar--xs` | 24px | 10px | Inline with text. |
| sm | `bn-avatar bn-avatar--sm` | 32px | 12px | Comment rows, groups. |
| md | `bn-avatar` | 40px | 14px | Default. |
| lg | `bn-avatar bn-avatar--lg` | 48px | 16px | Project logo in a list or a dialog header. |
| xl | `bn-avatar bn-avatar--xl` | 80px | 26px | Profile block. |
| 2xl | `bn-avatar bn-avatar--2xl` | 128px | 44px | The About portrait. |

- Round by default (people). `bn-avatar--rounded` is for logos and takes a corner that grows with the size.
- BlueNyang the person is `assets/Logos/bluenyang-profile.png`: it carries its own `nyang` ground, so it takes no plate and no ring.
- BlueNyang the site or a project is the cat mark, `assets/Logos/bluenyang.svg`, on `bn-avatar--rounded bn-avatar--plate bn-avatar--ring`. `bn-avatar--plate` puts the white `mascot-plate` behind the mark, which is drawn for white paper.
- `bn-avatar--ring` adds a hairline; use it when the image has a light edge.
- The consumer provides a square image with `width`, `height` and `alt` (empty when the name is printed beside it), or one or two initials with `role="img"` and an `aria-label`.
- `bn-avatar-group` overlaps avatars of one size by 8px; show four at most.
