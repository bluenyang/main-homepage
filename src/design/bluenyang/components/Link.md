Link is text that goes somewhere. Inline links are `accent` with a thin underline; quiet links take the surrounding ink and turn `accent` on hover.

| Variant | Class | Use |
| --- | --- | --- |
| Inline | `bn-link` | Inside running text. Always underlined, so it never depends on colour alone. |
| Quiet | `bn-link bn-link--quiet` | Lists of links where every item is a link: footer email, contact rows. |
| Action | `bn-link bn-link--action` | A standalone "go there" link with a trailing icon, at the end of a section. |

- Size follows the text it sits in; pair the action link with `type-body-sm`, body or `type-body-lg`.
- The consumer provides the destination and words that name it ("All projects"), never "here" or "more".
- External links carry `target="_blank" rel="noreferrer"` and the `arrow-up-right` or `external-link` icon as a separate element.
