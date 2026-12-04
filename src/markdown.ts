// The Markdown model behind the editor. Pure (no DOM), so it runs and is tested anywhere.
// A document is a list of lines; each line is one block (paragraph, heading, list item, checklist
// item, quote, code line or divider) and keeps its inline marks (**bold** and so on) in `text`.

export type LineType = "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "ul" | "ol" | "task" | "quote" | "code" | "hr";
export type Line = {
  type: LineType;
  /** Inline Markdown (or the raw text of a code line). */
  text: string;
  /** Nesting level of a list item, from 0. */
  indent?: number;
  /** The number a numbered item was written with. */
  start?: number;
  /** A checked checklist item. */
  checked?: boolean;
  /** The language after a code fence. */
  lang?: string;
};

export const LIST_TYPES: ReadonlySet<LineType> = new Set(["ul", "ol", "task"]);
export const HEADINGS = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;
export const isHeading = (t: string): t is (typeof HEADINGS)[number] => /^h[1-6]$/.test(t);

const FENCE = /^\s*```\s*([\w+#.-]*)\s*$/;

/** Markdown source to lines. Blank lines stay as empty paragraphs, so the source round-trips. */
export function parseMarkdown(md: string): Line[] {
  const out: Line[] = [];
  let code: { lang: string; n: number } | null = null;
  let prevIndent = -1;
  for (const raw of md.replace(/\r/g, "").split("\n")) {
    if (code) {
      if (/^\s*```\s*$/.test(raw)) {
        if (!code.n) out.push({ type: "code", text: "", lang: code.lang || undefined });
        code = null;
      } else {
        out.push({ type: "code", text: raw, lang: code.lang || undefined });
        code.n++;
      }
      continue;
    }
    const f = FENCE.exec(raw);
    if (f) {
      code = { lang: f[1], n: 0 };
      prevIndent = -1;
      continue;
    }
    const line = parseLine(raw, prevIndent);
    prevIndent = LIST_TYPES.has(line.type) ? (line.indent ?? 0) : -1;
    out.push(line);
  }
  // An unclosed fence still holds its lines; an empty one keeps one empty code line.
  if (code && !code.n) out.push({ type: "code", text: "", lang: code.lang || undefined });
  return out;
}

/**
 * One source line. prevIndent is the indent of the list item above (-1 when none), so an item
 * nests at most one level deeper than the one before it.
 */
export function parseLine(raw: string, prevIndent = -1): Line {
  if (/^\s{0,3}(-{3,}|\*{3,}|_{3,})\s*$/.test(raw)) return { type: "hr", text: "" };
  let m = /^\s{0,3}(#{1,6})\s+(.*)$/.exec(raw);
  if (m) return { type: HEADINGS[m[1].length - 1], text: m[2].replace(/\s+#+\s*$/, "") };
  m = /^\s{0,3}>\s?(.*)$/.exec(raw);
  if (m) return { type: "quote", text: m[1] };
  const lead = /^[ \t]*/.exec(raw)![0];
  const indent = Math.max(0, Math.min(prevIndent + 1, Math.floor(lead.replace(/\t/g, "    ").length / 2)));
  const rest = raw.slice(lead.length);
  m = /^(?:[-*+]\s+)?\[( |x|X)?\]\s+(.*)$/.exec(rest);
  if (m) return { type: "task", text: m[2], indent, checked: !!m[1]?.trim() };
  m = /^[-*+]\s+(.*)$/.exec(rest);
  if (m) return { type: "ul", text: m[1], indent };
  m = /^(\d{1,9})[.)]\s+(.*)$/.exec(rest);
  if (m) return { type: "ol", text: m[2], indent, start: Number(m[1]) };
  return { type: "p", text: raw };
}

/**
 * The numbers shown on numbered items: in order down each list, per indent level. A list starts at
 * the number its first item was written with.
 */
export function numberLines(lines: Line[]): (number | undefined)[] {
  const counters: number[] = [];
  return lines.map((l) => {
    if (!LIST_TYPES.has(l.type)) {
      counters.length = 0;
      return undefined;
    }
    const i = l.indent ?? 0;
    counters.length = Math.min(counters.length, i + 1);
    if (l.type !== "ol") {
      counters.length = Math.min(counters.length, i);
      return undefined;
    }
    counters[i] = counters[i] !== undefined ? counters[i] + 1 : (l.start ?? 1);
    return counters[i];
  });
}

/** Lines back to Markdown. Nested items indent four spaces a level (valid under "- " and "1. "). */
export function serializeMarkdown(lines: Line[]): string {
  const nums = numberLines(lines);
  const out: string[] = [];
  lines.forEach((l, i) => {
    const prev = lines[i - 1];
    const next = lines[i + 1];
    const pad = "    ".repeat(l.indent ?? 0);
    switch (l.type) {
      case "code":
        if (prev?.type !== "code" || prev.lang !== l.lang) out.push("```" + (l.lang ?? ""));
        out.push(l.text);
        if (next?.type !== "code" || next.lang !== l.lang) out.push("```");
        return;
      case "hr":
        return void out.push("---");
      case "quote":
        return void out.push("> " + l.text);
      case "ul":
        return void out.push(pad + "- " + l.text);
      case "ol":
        return void out.push(pad + `${nums[i]}. ` + l.text);
      case "task":
        return void out.push(pad + `- [${l.checked ? "x" : " "}] ` + l.text);
      case "p":
        return void out.push(l.text);
      default:
        return void out.push("#".repeat(Number(l.type[1])) + " " + l.text);
    }
  });
  return out.join("\n");
}

/** Inline Markdown as tokens: **bold**, *italics*, __underline__, ~~strike~~, `code`, [text](url). */
export type InlineTag = "b" | "i" | "u" | "s" | "code" | "a";
export type Inline = string | { tag: "b" | "i" | "u" | "s"; kids: Inline[] } | { tag: "code"; text: string } | { tag: "a"; href: string; kids: Inline[] };

const INLINE =
  /``\s?([^\n]+?)\s?``|`([^`\n]+)`|\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*(?=\S)(.+?)(?<=\S)\*\*(?!\*)|__(?=\S)(.+?)(?<=\S)__|~~(?=\S)(.+?)(?<=\S)~~|(?<![\w*])\*(?=[^\s*])([^*\n]+?)(?<=[^\s*])\*(?!\*)/g;

export function parseInline(t: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of t.matchAll(INLINE)) {
    if (m.index! > last) out.push(t.slice(last, m.index));
    if (m[1] !== undefined || m[2] !== undefined) out.push({ tag: "code", text: m[1] ?? m[2] });
    else if (m[3] !== undefined) out.push({ tag: "a", href: m[4], kids: parseInline(m[3]) });
    else {
      const [tag, inner] = m[5] !== undefined ? ["b", m[5]] : m[6] !== undefined ? ["u", m[6]] : m[7] !== undefined ? ["s", m[7]] : ["i", m[8]];
      out.push({ tag: tag as "b", kids: parseInline(inner) });
    }
    last = m.index! + m[0].length;
  }
  if (last < t.length) out.push(t.slice(last));
  return out;
}

/** The Markdown mark of each inline style. */
export const MARKS = { b: "**", i: "*", u: "__", s: "~~", code: "`" } as const;

/** An inline shortcut the text before the caret ends with: typing a closing mark converts it. */
export type InlineHit = { at: number; len: number; tag: InlineTag; text: string; href?: string };
const TAIL: [InlineTag, RegExp][] = [
  ["code", /`([^`]+)`$/],
  ["b", /\*\*(\S(?:[^*]*\S)?)\*\*$/],
  ["u", /__(\S(?:[^_]*\S)?)__$/],
  ["s", /~~(\S(?:[^~]*\S)?)~~$/],
  ["i", /(?<![\w*])\*([^\s*](?:[^*]*[^\s*])?)\*$/],
  ["a", /\[([^\]]+)\]\((\S+)\)$/],
];
export function inlineTail(before: string): InlineHit | null {
  for (const [tag, re] of TAIL) {
    const m = re.exec(before);
    if (m) return { at: m.index, len: m[0].length, tag, text: m[1], href: tag === "a" ? m[2] : undefined };
  }
  return null;
}

/** The block shortcut a paragraph starts with once a space is typed after it. */
export function blockShortcut(text: string): { line: Omit<Line, "text">; len: number } | null {
  let m = /^(#{1,6}) /.exec(text);
  if (m) return { line: { type: HEADINGS[m[1].length - 1] }, len: m[0].length };
  m = /^[-*+] \[( |x)?\] /.exec(text) ?? /^\[( |x)?\] /.exec(text);
  if (m) return { line: { type: "task", checked: m[1] === "x", indent: 0 }, len: m[0].length };
  m = /^[-*+] /.exec(text);
  if (m) return { line: { type: "ul", indent: 0 }, len: m[0].length };
  m = /^(\d{1,9})[.)] /.exec(text);
  if (m) return { line: { type: "ol", indent: 0, start: Number(m[1]) }, len: m[0].length };
  m = /^> /.exec(text);
  if (m) return { line: { type: "quote" }, len: m[0].length };
  return null;
}
