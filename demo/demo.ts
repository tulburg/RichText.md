import { createEditor } from "../src";

const sample = `# RichText.md
A rich text editor that reads and writes **Markdown**. Type the marks and they turn into styles, like *this*, __this__, ~~this~~ and \`this\`.

## Try it
- Type \`## \` at the start of a line for a heading
- Type \`- \`, \`1. \` or \`[] \` for lists and checklists
    - Tab and Shift+Tab nest items
- Type \`:fire\` for emoji suggestions, or \`:tada:\` to convert at once
- [x] Paste a README and it shows formatted
- [ ] Copy a selection and it pastes as Markdown

> Backspace right after a style brings its marks back.

\`\`\`js
console.log("code blocks keep their text as is");
\`\`\`
---
See [the repository](https://github.com/tulburg/RichText.md).`;

const out = document.getElementById("md") as HTMLPreElement;
const editor = createEditor({
  parent: document.getElementById("editor")!,
  value: sample,
  placeholder: "Write something in Markdown",
  label: "Demo editor",
  onChange: (md) => (out.textContent = md),
  onSubmit: (md) => alert(`Submitted ${md.length} characters`),
  onFiles: (files) => alert(`Files: ${files.map((f) => f.name).join(", ")}`),
});
out.textContent = editor.getMarkdown();
editor.focus("end");
(window as unknown as { editor: typeof editor }).editor = editor;

document.getElementById("clear")!.onclick = () => (editor.setMarkdown(""), (out.textContent = ""), editor.focus());
document.getElementById("reset")!.onclick = () => (editor.setMarkdown(sample), (out.textContent = sample), editor.focus("end"));
