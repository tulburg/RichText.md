import { describe, expect, test } from "bun:test";
import { blockShortcut, inlineTail, numberLines, parseInline, parseMarkdown, serializeMarkdown } from "../src/markdown";

describe("markdown model", () => {
  test("a README round-trips through lines", () => {
    const md = [
      "# Tidewater",
      "A booking app with **one step** and `Postgres`.",
      "",
      "> Every instructor books by text.",
      "## Goals",
      "- Book in a minute",
      "    - including payment",
      "- Syncs online",
      "### First release",
      "1. Calendar",
      "2. Booking",
      "- [x] Pick a provider",
      "- [ ] Name the app",
      "#### Notes",
      "###### Fine print",
      "---",
      "```sh",
      "bun install",
      "",
      "bun run dev",
      "```",
      "after",
    ].join("\n");
    const lines = parseMarkdown(md);
    expect(lines.map((l) => l.type)).toEqual(["h1", "p", "p", "quote", "h2", "ul", "ul", "ul", "h3", "ol", "ol", "task", "task", "h4", "h6", "hr", "code", "code", "code", "p"]);
    expect(lines[6].indent).toBe(1);
    expect(lines[11].checked).toBe(true);
    expect(lines[16].lang).toBe("sh");
    expect(serializeMarkdown(lines)).toBe(md);
  });

  test("adjacent code blocks with different languages stay apart", () => {
    const md = "```js\na\n```\n```py\nb\n```";
    expect(serializeMarkdown(parseMarkdown(md))).toBe(md);
  });

  test("an empty or unclosed fence keeps a code line", () => {
    expect(parseMarkdown("```\n```")).toEqual([{ type: "code", text: "", lang: undefined }]);
    expect(parseMarkdown("```ts").map((l) => l.type)).toEqual(["code"]);
  });

  test("numbered lists count down each list and restart after other lines", () => {
    const lines = parseMarkdown("1. a\n1. b\n    1. c\n1. d\n\n3. e\n4. f");
    expect(numberLines(lines)).toEqual([1, 2, 1, 3, undefined, 3, 4]);
    expect(serializeMarkdown(lines)).toBe("1. a\n2. b\n    1. c\n3. d\n\n3. e\n4. f");
  });

  test("an item nests at most one level below the one above", () => {
    expect(parseMarkdown("- a\n            - b").map((l) => l.indent)).toEqual([0, 1]);
  });

  test("inline marks parse to styles", () => {
    expect(parseInline("a **b *c*** __u__ ~~s~~ `x*y*` [l](http://e.x)")).toEqual([
      "a ",
      { tag: "b", kids: ["b ", { tag: "i", kids: ["c"] }] },
      " ",
      { tag: "u", kids: ["u"] },
      " ",
      { tag: "s", kids: ["s"] },
      " ",
      { tag: "code", text: "x*y*" },
      " ",
      { tag: "a", href: "http://e.x", kids: ["l"] },
    ]);
    expect(parseInline("2*3*4 and a * b")).toEqual(["2*3*4 and a * b"]);
    expect(parseInline("type `## ` and `` a`b ``")).toEqual(["type ", { tag: "code", text: "## " }, " and ", { tag: "code", text: "a`b" }]);
  });

  test("block shortcuts", () => {
    expect(blockShortcut("## ")?.line.type).toBe("h2");
    expect(blockShortcut("#### ")?.line.type).toBe("h4");
    expect(blockShortcut("- ")?.line.type).toBe("ul");
    expect(blockShortcut("* ")?.line.type).toBe("ul");
    expect(blockShortcut("3. ")?.line).toEqual({ type: "ol", indent: 0, start: 3 });
    expect(blockShortcut("2) ")?.line.type).toBe("ol");
    expect(blockShortcut("[] ")?.line.type).toBe("task");
    expect(blockShortcut("- [x] ")?.line).toEqual({ type: "task", checked: true, indent: 0 });
    expect(blockShortcut("> ")?.line.type).toBe("quote");
    expect(blockShortcut("####### ")).toBeNull();
    expect(blockShortcut("-x")).toBeNull();
  });

  test("inline shortcuts fire on the closing mark only", () => {
    expect(inlineTail("say **bold**")).toMatchObject({ at: 4, tag: "b", text: "bold" });
    expect(inlineTail("say **bold*")).toBeNull();
    expect(inlineTail("say *it*")).toMatchObject({ tag: "i", text: "it" });
    expect(inlineTail("__u__")).toMatchObject({ tag: "u" });
    expect(inlineTail("~~s~~")).toMatchObject({ tag: "s" });
    expect(inlineTail("`c`")).toMatchObject({ tag: "code", text: "c" });
    expect(inlineTail("see [docs](https://x.y)")).toMatchObject({ tag: "a", text: "docs", href: "https://x.y" });
    expect(inlineTail("2*3*")).toBeNull();
  });
});
