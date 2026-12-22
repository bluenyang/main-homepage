Prose styles a block of written HTML, such as a rendered Markdown post, without a class on every element: headings, paragraphs, lists, quotes, code, images and rules get their rhythm from one wrapper.

| Size | Class | Body | Line height | Use |
| --- | --- | --- | --- | --- |
| sm | `bn-prose bn-prose--sm` | 14px | 1.7 | Text inside a dialog or a card. |
| md | `bn-prose` | 16px | 1.7 | Blog posts. The default. |
| lg | `bn-prose bn-prose--lg` | 18px | 1.75 | A lead paragraph or a long essay on wide screens. |

- The measure caps at `prose-width` (680px, about 68 characters). Centre the column, not the text.
- Headings inside prose start at `h2`; the page title is outside, in `heading-xl`.
- Links are `accent` and underlined. `<mark>` is the `bell` highlight: one phrase per screen at most. Blockquotes take a 2px `border-strong` rule; inline code and `<pre>` sit on `well`.
- The consumer provides semantic HTML. Images need `width`, `height` and `alt`; a caption goes in `<figcaption>`.
- Do not centre or justify running text, and do not set body copy under 16px outside a dialog or card.
