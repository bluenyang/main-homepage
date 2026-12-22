CodeBlock shows code and terminal output in JetBrains Mono on a `well`, with an optional head that names the file and offers Copy.

| Part | Class | Size |
| --- | --- | --- |
| Inline code | `bn-code` | 0.875em of the surrounding text |
| Keyboard key | `bn-kbd` | 13/20 mono, 24px minimum width |
| Block, small | `bn-codeblock bn-codeblock--sm` | 13/20, 12px padding |
| Block | `bn-codeblock` | 14/22, 16px padding |

- Syntax colour comes from five tokens through the classes `bn-tok-k` (keyword), `bn-tok-s` (string), `bn-tok-n` (number), `bn-tok-f` (function) and `bn-tok-c` (comment). Map your highlighter's output to these; do not import a second theme.
- The head (`bn-codeblock__head`) shows the real file name or the language, and an xs ghost button with `data-bn-copy="<selector>"`. Its label turns to "Copied" for 2.5 seconds; no toast.
- Long lines scroll sideways inside the block; the page never does. Tab size is 2.
- The consumer provides the code as text in `<pre><code>`. Mono is for code, keys and measured figures only, never for labels.
