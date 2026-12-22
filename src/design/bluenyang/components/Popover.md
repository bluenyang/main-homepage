Popover is a small floating panel that holds richer content than a menu: a short explanation, a share box, a control or two.

| Size | Class | Width | Padding |
| --- | --- | --- | --- |
| sm | `bn-popover bn-popover--sm` | 192px | 12px |
| md | `bn-popover` | 256px | 16px |
| lg | `bn-popover bn-popover--lg` | 320px | 20px |

- It is `surface` with `shadow-md`, a 12px corner and no border. Text is 14/22; an optional `bn-popover__title` is the same size at weight 600.
- Use the platform: add the `popover` attribute to the panel and `popovertarget` to its button for light dismiss, Escape and top-layer stacking, and place it with CSS anchor positioning or from the trigger's bounding box, 8px away.
- The consumer provides the trigger, the content and the placement. Keep it to one idea: a title, two lines, one action.
- A list of links or actions is a HoverMenu. Anything that needs a decision is a Dialog.
