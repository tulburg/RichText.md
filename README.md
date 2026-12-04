# RichText.md

A rich text editor for the browser that reads and writes Markdown. You type the Markdown marks and the text turns into the style as you go, the way Notion does it: `## ` makes a heading, `- ` a bullet, `**bold**` bold text. The marks disappear, and what you get back out is plain Markdown.

- No dependencies, about 1,500 lines of TypeScript.
- Markdown in, Markdown out: a README pasted in comes back unchanged.
- Shortcuts for headings, bulleted, numbered and checklist items, quotes, code blocks, dividers, bold, italics, underline, strikethrough, inline code and links.
- Emoji suggestions when you type `:` (`:fire` shows a list; `:tada:` converts straight away).
- Its own undo and redo, Tab nesting for lists, copy and paste as Markdown.
- Safe with IME input (Japanese, Chinese, Korean, accents) and Safari's inline predictions.
- One CSS file with variables for theming, light and dark.

## Install

From GitHub:

```sh
npm install github:tulburg/RichText.md
# or
bun add github:tulburg/RichText.md
```

Or copy `src/` and `richtext.css` into your project. The sources are plain TypeScript with no imports outside the folder.

## Quick start

```ts
import { createEditor } from "richtext.md";
import "richtext.md/richtext.css";

const editor = createEditor({
  parent: document.getElementById("editor")!,
  value: "# Hello\nType **Markdown** here.",
  placeholder: "Write something",
  onChange: (markdown) => console.log(markdown),
});

editor.getMarkdown(); // "# Hello\nType **Markdown** here."
```

Without a bundler, build once (`bun run build`) and load `dist/index.js` as a module:

```html
<link rel="stylesheet" href="richtext.css" />
<div id="editor"></div>
<script type="module">
  import { createEditor } from "./dist/index.js";
  createEditor({ parent: document.getElementById("editor") });
</script>
```

## What you can type

### Blocks

Type these at the start of a line. The block converts when you type the space.

| Type | You get |
| --- | --- |
| `# ` to `###### ` | Heading, levels 1 to 6 |
| `- `, `* ` or `+ ` | Bulleted item |
| `1. ` or `1) ` (any number) | Numbered item, starting at that number |
| `[] `, `[ ] ` or `- [ ] ` | Checklist item (`[x] ` starts it checked) |
| `> ` | Quote |
| ` ``` ` then Enter | Code block (` ```js ` sets the language) |
| `---` then Enter | Divider |

### Inline styles

These convert when you type the closing mark.

| Type | You get |
| --- | --- |
| `**bold**` | **bold** |
| `*italics*` | *italics* |
| `__underline__` | underlined text |
| `~~strike~~` | ~~strike~~ |
| `` `code` `` | `code` |
| `[text](https://example.com)` | a link |

Right after a style converts, typing goes on in plain text. Backspace at that point brings the marks back (minus the last one) so you can keep editing them as text.

### Emoji

Type `:` and at least two letters, after a space or at the start of a line, and a list of matching emoji opens under the caret. Arrow keys move through it, Enter or Tab picks one, Escape closes it, and clicking an item picks it too. A complete shortcode such as `:rocket:` converts as soon as you type the closing colon. `10:30` and `http://` never open the list.

The built-in list has about 800 emoji with GitHub style shortcodes (`:+1:`, `:tada:`, `:white_check_mark:`). Emoji are saved as the characters themselves, so the Markdown stays readable anywhere.

### Keys

| Key | Does |
| --- | --- |
| Enter | New line. In a list it starts the next item; on an empty item it outdents, then ends the list. In a code block it adds a code line; on an empty last line, or on a line with ` ``` `, it ends the block. |
| Shift+Enter | Same as Enter. |
| Tab, Shift+Tab | Nest and unnest list items (one level deeper than the item above at most). In a code block, Tab inserts two spaces. Elsewhere Tab moves focus out of the editor as usual. |
| Backspace at the start of a block | Turns it back into a plain line. On a plain line it joins the line above. |
| Cmd+B, Cmd+I, Cmd+U | Bold, italics, underline on the selection (Ctrl on Windows and Linux). |
| Cmd+Z, Cmd+Shift+Z | Undo, redo (Ctrl+Z, Ctrl+Y or Ctrl+Shift+Z elsewhere). |
| Cmd+Enter | Calls `onSubmit` if you set it. |
| Cmd+click a link | Opens it in a new tab. A plain click places the caret to edit it. |
| Click a checklist box | Checks or unchecks it. |

### Copy, paste and drop

- Pasting text parses it as Markdown, so a pasted README shows as headings, lists and code.
- Copying a selection puts Markdown on the clipboard as plain text (and HTML for rich apps). Within one line you get the inline Markdown; across lines, whole Markdown lines.
- Pasted or dropped files go to `onFiles`. Without `onFiles` they are ignored.
- Dropped text is inserted as Markdown where it lands.

## API

### `createEditor(options?)`

Returns a `RichTextEditor`. All options are optional.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | `""` | Markdown to start with. |
| `parent` | `HTMLElement` | | Appends the editor to this element. Otherwise append `editor.element` yourself. |
| `placeholder` | `string` | | Shown while the editor is empty. |
| `label` | `string` | | The editor's accessible name (`aria-label`). |
| `onChange` | `(markdown: string) => void` | | Called with the Markdown after every change the user makes (not after `setMarkdown`). |
| `onSubmit` | `(markdown: string) => void` | | Called on Cmd+Enter (Ctrl+Enter). Without it those keys add a line. |
| `onFiles` | `(files: File[]) => void` | | Files pasted or dropped on the editor. |
| `emoji` | `boolean \| EmojiOptions` | `true` | `false` turns off suggestions and shortcode conversion. |
| `spellcheck` | `boolean` | `true` | The browser's spellcheck. |
| `writingSuggestions` | `boolean` | `false` | Safari's inline predictive text. Off by default; see [Notes and known limits](#notes-and-known-limits). |
| `className` | `string` | | Extra classes on the editor element. |

`EmojiOptions`:

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `list` | `Emoji[]` | built-in list | Your own emoji: `{ char: "🦀", name: "crab", keywords: ["rust"] }`. |
| `minChars` | `number` | `2` | Letters after `:` before the list opens. |
| `limit` | `number` | `8` | Most suggestions shown. |
| `container` | `HTMLElement` | `document.body` | Where the menu element is attached. |

### `RichTextEditor`

| Member | Description |
| --- | --- |
| `element` | The editor's `div`. |
| `getMarkdown()` | The content as Markdown. |
| `setMarkdown(markdown)` | Replaces the content. Clears undo history and does not call `onChange`. |
| `insertMarkdown(markdown)` | Inserts Markdown at the caret, replacing the selection, as a paste would. Calls `onChange`. |
| `focus(at?)` | Focuses the editor. `at` is a `Caret`, `"start"` or `"end"`; by default the caret stays where it was, or goes to the end. |
| `getCaret()` | The caret as `{ line, offset }` (line index and character offset in that line's visible text), or `null` when the selection is outside the editor. |
| `setCaret(at)` | Places the caret at a `Caret`, `"start"` or `"end"`. |
| `undo()`, `redo()` | Steps through the editor's history. |
| `destroy()` | Removes listeners, the emoji menu and the element. |

### Markdown helpers

The model the editor uses is exported too. It has no DOM code, so it also runs on a server.

```ts
import { parseMarkdown, serializeMarkdown, parseInline } from "richtext.md";

const lines = parseMarkdown("## Goals\n- one\n    - nested");
// [{ type: "h2", text: "Goals" }, { type: "ul", text: "one", indent: 0 }, { type: "ul", text: "nested", indent: 1 }]
serializeMarkdown(lines); // back to the same Markdown

parseInline("a **b** and `c`");
// ["a ", { tag: "b", kids: ["b"] }, " and ", { tag: "code", text: "c" }]
```

| Export | Description |
| --- | --- |
| `parseMarkdown(md)` | Markdown to `Line[]`. |
| `serializeMarkdown(lines)` | `Line[]` to Markdown. |
| `parseInline(text)` | Inline Markdown to tokens. |
| `numberLines(lines)` | The number shown on each numbered item. |
| `blockShortcut(text)`, `inlineTail(text)` | The shortcut detectors the editor uses. |
| `searchEmoji(list, query, limit?)`, `findEmoji(list, name)`, `defaultEmoji()` | Emoji search and the built-in list. |

A `Line` is `{ type, text, indent?, start?, checked?, lang? }`, where `type` is one of `p`, `h1` to `h6`, `ul`, `ol`, `task`, `quote`, `code` and `hr`.

## Styling

`richtext.css` styles the editor through CSS variables. Override them on `.rt-editor` and `.rt-emoji-menu`, or on a parent with higher specificity:

```css
.rt-editor,
.rt-emoji-menu {
  --rt-font: "Inter", sans-serif;
  --rt-size: 14px;
  --rt-leading: 22px;
  --rt-text: #111;      /* headings, bold, caret */
  --rt-body: #333;      /* running text */
  --rt-muted: #777;     /* bullets, quotes, struck text */
  --rt-faint: #aaa;     /* placeholder, empty checkboxes */
  --rt-line: #e5e5e5;   /* dividers, quote bar, menu border */
  --rt-inset: #f5f5f5;  /* code backgrounds */
  --rt-accent: #2563eb; /* links */
  --rt-surface: #fff;   /* emoji menu */
  --rt-active: #f5f5f5; /* highlighted emoji */
}
```

Dark values apply under `prefers-color-scheme: dark`. To follow your own theme switch instead, set the variables under your theme's selector.

The DOM is simple to style further. Every line is a `div.rt-line` with a `data-type` attribute (`p`, `h1` to `h6`, `ul`, `ol`, `task`, `quote`, `code`, `hr`). List items also carry `data-indent` and a `--rt-indent` variable, numbered items `data-n` (the number shown), checked items `data-checked`, and code lines `data-lang`. The editor has the class `rt-empty` while it is empty. Inline styles are plain `b`, `i`, `u`, `s`, `code` and `a` elements.

## Examples

### A form field

```ts
const input = document.querySelector<HTMLInputElement>("input[name=body]")!;
createEditor({
  parent: document.getElementById("body-editor")!,
  value: input.value,
  onChange: (md) => (input.value = md),
});
```

### Saving a draft as you type

```ts
let timer: number | undefined;
const editor = createEditor({
  parent: el,
  value: localStorage.getItem("draft") ?? "",
  onChange: (md) => {
    clearTimeout(timer);
    timer = setTimeout(() => localStorage.setItem("draft", md), 400);
  },
  onSubmit: (md) => send(md),
});
```

### Attachments

```ts
const editor = createEditor({
  parent: el,
  onFiles: async (files) => {
    for (const f of files) {
      const url = await upload(f);
      editor.insertMarkdown(`[${f.name}](${url})`);
    }
  },
});
```

### React

```tsx
import { useEffect, useRef } from "react";
import { createEditor, type RichTextEditor } from "richtext.md";

export function MarkdownEditor({ value, onChange }: { value: string; onChange(md: string): void }) {
  const host = useRef<HTMLDivElement>(null);
  const editor = useRef<RichTextEditor>();
  const change = useRef(onChange);
  change.current = onChange;
  useEffect(() => {
    editor.current = createEditor({ parent: host.current!, value, onChange: (md) => change.current(md) });
    return () => editor.current?.destroy();
  }, []);
  // Only push outside changes; the editor already holds what the user typed.
  useEffect(() => {
    if (editor.current && editor.current.getMarkdown() !== value) editor.current.setMarkdown(value);
  }, [value]);
  return <div ref={host} />;
}
```

## Notes and known limits

- **Safari inline predictions.** Safari types its grey inline suggestions as an IME composition. In rich editors some Safari versions commit that text a second time, so it shows up both behind and ahead of the caret. The editor sets `writingsuggestions="false"` by default, and it never changes the page while a composition is in progress (IME or prediction): its shortcuts run once the composition ends. Pass `writingSuggestions: true` to keep predictions on.
- **What Markdown is supported.** Tables, images, HTML and footnotes stay as plain text lines. They round-trip unchanged but are not rendered. Images written as `![alt](src)` show as a `!` followed by a link.
- **Escapes.** Backslash escapes (`\*`) are not interpreted. Text that happens to look like a mark (`*word*`) becomes that style when the Markdown is loaded.
- **Nesting.** Only list items nest (bulleted, numbered and checklist, mixed freely). Quotes and code blocks do not nest, and a list item holds one line.
- **Pasting in the middle of a line** puts the first pasted line into the current line, and the rest of the line after the last pasted line.
- **Dragging text** inside the editor is turned off; cut and paste moves text instead.
- **Browsers.** Tested in Chromium and WebKit (Safari and macOS web views). It uses `beforeinput`, regex lookbehind and CSS `:has()`, so it needs Safari 16.4+, Chrome 105+ or Firefox 121+. Firefox is expected to work but has not been tested yet.

## Development

```sh
bun install
bun test           # the Markdown model and emoji search
bun run typecheck
bun run demo       # http://localhost:5173, rebuilt on each load
bun run build      # dist/index.js and type declarations
```

The demo shows the editor next to its live Markdown.

## License

MIT
