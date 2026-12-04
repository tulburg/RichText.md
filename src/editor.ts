// The editor: a contenteditable box of lines (div.rt-line), each one block (paragraph, heading,
// list item, checklist item, quote, code line or divider) holding rich inline text (b, i, u, s,
// code, a). Markdown shortcuts convert as you type and their marks disappear; the text read back
// out is Markdown. No dependencies.
import { type Emoji, defaultEmoji } from "./emoji-data";
import { emojiQuery, emojiShortcode, findEmoji, searchEmoji } from "./emoji";
import { type Inline, type Line, type LineType, LIST_TYPES, MARKS, blockShortcut, inlineTail, isHeading, numberLines, parseInline, parseMarkdown, serializeMarkdown } from "./markdown";

/** A caret position: a line index and a character offset in that line's visible text. */
export type Caret = { line: number; offset: number };

export type EmojiOptions = {
  /** Replace the built-in list. */
  list?: Emoji[];
  /** Characters after ":" before suggestions open. Default 2. */
  minChars?: number;
  /** Most suggestions shown. Default 8. */
  limit?: number;
  /** Where the suggestion menu is attached. Default document.body. */
  container?: HTMLElement;
};

export type RichTextOptions = {
  /** Markdown to start with. */
  value?: string;
  /** Shown while the editor is empty. */
  placeholder?: string;
  /** The editor's accessible name. */
  label?: string;
  /** Appends the editor to this element. */
  parent?: HTMLElement;
  /** Called with the Markdown after every change made by the user. */
  onChange?(markdown: string): void;
  /** Cmd+Enter (Ctrl+Enter elsewhere). Without it, the keys add a line like Enter. */
  onSubmit?(markdown: string): void;
  /** Files pasted or dropped on the editor. Without it, files are ignored. */
  onFiles?(files: File[]): void;
  /** ":" suggestions and ":name:" conversion. Default on; false turns it off. */
  emoji?: boolean | EmojiOptions;
  /** Browser spellcheck. Default true. */
  spellcheck?: boolean;
  /**
   * Safari's inline predictive text (grey suggestions ahead of the caret). Default false: it is
   * typed as an IME composition that some versions commit twice inside rich editors.
   */
  writingSuggestions?: boolean;
  /** Class names added to the editor element. */
  className?: string;
};

export type RichTextEditor = {
  /** The editor element. Append it anywhere (or pass `parent`). */
  readonly element: HTMLElement;
  /** The content as Markdown. */
  getMarkdown(): string;
  /** Replace the content. Clears undo history and does not call onChange. */
  setMarkdown(markdown: string): void;
  /** Insert Markdown at the caret (replacing the selection), as a paste would. */
  insertMarkdown(markdown: string): void;
  /** Focus the editor, with the caret at a position, "start" or "end" (default: where it was, else the end). */
  focus(at?: Caret | "start" | "end"): void;
  /** The caret position, or null when the selection is outside the editor. */
  getCaret(): Caret | null;
  /** Put the caret at a position or the end. */
  setCaret(at: Caret | "start" | "end"): void;
  undo(): void;
  redo(): void;
  /** Remove listeners, the emoji menu and the element. */
  destroy(): void;
};

const INLINE_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "DEL", "CODE", "A", "BR"]);
const LINE = "rt-line";

function appendInline(parent: Node, toks: Inline[]) {
  for (const t of toks) {
    if (typeof t === "string") parent.appendChild(document.createTextNode(t));
    else if (t.tag === "code") {
      const c = document.createElement("code");
      c.textContent = t.text;
      parent.appendChild(c);
    } else {
      const e = document.createElement(t.tag);
      if (t.tag === "a") e.setAttribute("href", t.href);
      appendInline(e, t.kids);
      parent.appendChild(e);
    }
  }
}

function setLine(el: HTMLElement, l: Omit<Line, "text">) {
  el.className = LINE;
  el.dataset.type = l.type;
  for (const k of ["indent", "start", "checked", "lang", "n"]) delete el.dataset[k];
  el.style.removeProperty("--rt-indent");
  if (LIST_TYPES.has(l.type)) {
    el.dataset.indent = String(l.indent ?? 0);
    el.style.setProperty("--rt-indent", String(l.indent ?? 0));
  }
  if (l.type === "ol" && l.start !== undefined) el.dataset.start = String(l.start);
  if (l.type === "task" && l.checked) el.dataset.checked = "";
  if (l.type === "code" && l.lang) el.dataset.lang = l.lang;
  if (l.type === "hr") el.contentEditable = "false";
  else el.removeAttribute("contenteditable");
}
function lineEl(l: Line): HTMLElement {
  const el = document.createElement("div");
  setLine(el, l);
  if (l.type === "code") el.textContent = l.text;
  else if (l.type !== "hr") appendInline(el, parseInline(l.text));
  fixBr(el);
  return el;
}
// An empty line holds one <br> so it has height; a line with text holds none.
function fixBr(el: HTMLElement) {
  if (el.dataset.type === "hr") return el.replaceChildren();
  const brs = el.querySelectorAll("br");
  if ((el.textContent ?? "") === "") {
    if (brs.length !== 1 || el.childNodes.length !== 1) el.replaceChildren(document.createElement("br"));
  } else brs.forEach((b) => b.remove());
}

// Inline DOM back to Markdown. Spans the browser adds are read by their style.
function tagOf(e: HTMLElement): keyof typeof MARKS | "a" | null {
  switch (e.tagName) {
    case "B":
    case "STRONG":
      return "b";
    case "I":
    case "EM":
      return "i";
    case "U":
      return "u";
    case "S":
    case "STRIKE":
    case "DEL":
      return "s";
    case "CODE":
      return "code";
    case "A":
      return "a";
  }
  const s = e.style;
  if (s.fontWeight === "bold" || Number(s.fontWeight) >= 600) return "b";
  if (s.fontStyle === "italic") return "i";
  if (/underline/.test(s.textDecoration || s.textDecorationLine)) return "u";
  if (/line-through/.test(s.textDecoration || s.textDecorationLine)) return "s";
  return null;
}
function inlineMd(node: Node): string {
  const parts: { tag: string | null; md: string; href?: string }[] = [];
  for (const n of node.childNodes) {
    if (n.nodeType === Node.TEXT_NODE) parts.push({ tag: null, md: (n.textContent ?? "").replace(/[​\n]/g, "") });
    else if (n instanceof HTMLElement) {
      if (n.tagName === "BR") continue;
      const tag = tagOf(n);
      const md = tag === "code" ? (n.textContent ?? "") : inlineMd(n);
      const last = parts[parts.length - 1];
      // Neighbors with the same style join, so <b>a</b><b>b</b> is **ab**, not **a****b**.
      if (tag && tag !== "a" && last?.tag === tag) last.md += md;
      else parts.push({ tag, md, href: tag === "a" ? (n.getAttribute("href") ?? "") : undefined });
    }
  }
  return parts
    .map(({ tag, md, href }) => {
      if (!tag || !md) return md;
      if (tag === "a") return `[${md}](${href})`;
      // Code keeps its spaces: they are part of the code.
      if (tag === "code") return md.includes("`") ? `\`\` ${md} \`\`` : `\`${md}\``;
      // Marks hug the text: spaces move outside them, or they would not parse back.
      const [, lead, core, trail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(md)!;
      if (!core) return md;
      const m = MARKS[tag as keyof typeof MARKS];
      return lead + m + core + m + trail;
    })
    .join("");
}
function lineOf(el: HTMLElement): Line {
  const type = (el.dataset.type ?? "p") as LineType;
  const d = el.dataset;
  return {
    type,
    text: type === "code" ? (el.textContent ?? "").replace(/​/g, "") : type === "hr" ? "" : inlineMd(el),
    indent: d.indent ? Number(d.indent) : undefined,
    start: d.start ? Number(d.start) : undefined,
    checked: d.checked !== undefined ? true : undefined,
    lang: d.lang,
  };
}

const textLen = (el: Node) => (el.textContent ?? "").length;
function textNodes(el: Node): Text[] {
  const out: Text[] = [];
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = w.nextNode())) out.push(n as Text);
  return out;
}
const depth = (n: Node, line: Node) => {
  let d = 0;
  for (let p = n.parentNode; p && p !== line; p = p.parentNode) d++;
  return d;
};
// The DOM point at a visible offset in a line. At a boundary between two text nodes it takes the
// less formatted one, so the caret after "plain" before <b>bold</b> types plain.
function pointAt(line: HTMLElement, off: number): [Node, number] {
  const ts = textNodes(line);
  let at = off;
  for (let i = 0; i < ts.length; i++) {
    const l = ts[i].data.length;
    const next = ts[i + 1];
    if (at < l || (at === l && (!next || depth(ts[i], line) <= depth(next, line)))) return [ts[i], at];
    at -= l;
  }
  return [line, 0];
}
function caretFromPoint(x: number, y: number): Range | null {
  const d = document as Document & { caretPositionFromPoint?(x: number, y: number): { offsetNode: Node; offset: number } | null };
  if (d.caretPositionFromPoint) {
    const p = d.caretPositionFromPoint(x, y);
    if (!p) return null;
    const r = document.createRange();
    r.setStart(p.offsetNode, p.offset);
    return r;
  }
  return document.caretRangeFromPoint?.(x, y) ?? null;
}

let menuSeq = 0;

/** Create an editor. Append `editor.element` to the page, or pass `parent`. */
export function createEditor(opts: RichTextOptions = {}): RichTextEditor {
  const ed = document.createElement("div");
  ed.className = `rt-editor${opts.className ? ` ${opts.className}` : ""}`;
  ed.contentEditable = "true";
  ed.spellcheck = opts.spellcheck ?? true;
  ed.setAttribute("role", "textbox");
  ed.setAttribute("aria-multiline", "true");
  if (opts.label) ed.setAttribute("aria-label", opts.label);
  if (opts.placeholder) ed.dataset.placeholder = opts.placeholder;
  // Safari's inline predictions arrive as a composition; off unless asked for.
  if (!opts.writingSuggestions) ed.setAttribute("writingsuggestions", "false");

  const lines = () => [...ed.children] as HTMLElement[];
  let fresh: { el: HTMLElement; tag: string; href?: string } | null = null; // a style the last keystroke made
  let composing = false;
  let destroyed = false;

  function render(ls: Line[]) {
    const empty = !ls.length || (ls.length === 1 && ls[0].type === "p" && !ls[0].text);
    // Empty, the box has no lines at all: WebKit draws no caret in an empty box's first <br> line.
    ed.replaceChildren(...(empty ? [] : ls.map(lineEl)));
    renumber();
  }
  function renumber() {
    const ls = lines();
    const nums = numberLines(ls.map((l) => ({ ...lineOf(l), text: "" })));
    ls.forEach((l, i) => (nums[i] !== undefined ? (l.dataset.n = String(nums[i])) : delete l.dataset.n));
    ed.classList.toggle("rt-empty", !ls.length || (ls.length === 1 && ls[0].dataset.type === "p" && !textLen(ls[0])));
  }
  const text = () => serializeMarkdown(lines().map(lineOf));

  function lineIndexOf(node: Node | null): number {
    let n = node;
    while (n && n.parentNode !== ed) n = n.parentNode;
    return n ? lines().indexOf(n as HTMLElement) : -1;
  }
  function posOf(node: Node, off: number): Caret | null {
    if (node === ed) {
      const ls = lines();
      if (!ls.length) return { line: 0, offset: 0 };
      return off >= ls.length ? { line: ls.length - 1, offset: textLen(ls[ls.length - 1]) } : { line: off, offset: 0 };
    }
    const i = lineIndexOf(node);
    if (i < 0) return null;
    const r = document.createRange();
    r.setStart(lines()[i], 0);
    r.setEnd(node, off);
    return { line: i, offset: r.toString().length };
  }
  function pos(): Caret | null {
    const sel = getSelection();
    if (!sel?.rangeCount) return null;
    const r = sel.getRangeAt(0);
    if (!ed.contains(r.startContainer)) return null;
    return posOf(r.startContainer, r.startOffset);
  }
  function selLines(): HTMLElement[] {
    const sel = getSelection();
    if (!sel?.rangeCount) return [];
    const r = sel.getRangeAt(0);
    const a = posOf(r.startContainer, r.startOffset);
    const b = posOf(r.endContainer, r.endOffset);
    if (!a || !b) return [];
    return lines().slice(a.line, b.line + 1);
  }
  function caretAt(node: Node, off: number) {
    const sel = getSelection();
    if (!sel) return;
    const r = document.createRange();
    r.setStart(node, off);
    r.collapse(true);
    sel.removeAllRanges();
    sel.addRange(r);
  }
  function place(p: Caret | "start" | "end") {
    const ls = lines();
    if (!ls.length) return caretAt(ed, 0);
    if (p === "start") p = { line: 0, offset: 0 };
    let i = p === "end" ? ls.length - 1 : Math.max(0, Math.min(p.line, ls.length - 1));
    let off = p === "end" ? Infinity : p.offset;
    // The caret cannot sit in a divider: take the line after it, else the one before.
    if (ls[i].dataset.type === "hr") {
      const j = ls.findIndex((l, k) => k > i && l.dataset.type !== "hr");
      i = j >= 0 ? j : i;
      off = 0;
      if (ls[i].dataset.type === "hr") return caretAt(ed, i + 1);
    }
    caretAt(...pointAt(ls[i], Math.min(off, textLen(ls[i]))));
  }

  // ---- history: our edits replace the browser's, so undo is ours too.
  let hist: { md: string; at: Caret | null }[] = [];
  let hi = -1;
  let lastPush = 0;
  let lastTyping = false;
  function remember(typing: boolean) {
    const md = text();
    const at = pos();
    const now = Date.now();
    if (hi >= 0 && hist[hi].md === md) return void (hist[hi].at = at);
    hist = hist.slice(0, hi + 1);
    if (typing && lastTyping && now - lastPush < 800 && hi > 0) hist[hi] = { md, at };
    else hist.push({ md, at }), hi++;
    if (hist.length > 300) (hist.shift(), hi--);
    lastPush = now;
    lastTyping = typing;
  }
  function travel(d: number) {
    const j = hi + d;
    if (j < 0 || j >= hist.length) return;
    hi = j;
    lastTyping = false;
    fresh = null;
    closeMenu();
    render(parseMarkdown(hist[j].md));
    // Undo puts the caret where the undone edit was: the newer state's caret when going back.
    place(hist[d < 0 ? j + 1 : j].at ?? "end");
    opts.onChange?.(hist[j].md);
  }
  function changed(typing = false) {
    renumber();
    remember(typing);
    opts.onChange?.(text());
  }

  // ---- after a native edit: every child is a line, and lines hold only inline formatting.
  function normalize() {
    const sel = getSelection();
    const keep = sel?.rangeCount ? ([sel.anchorNode, sel.anchorOffset] as const) : null;
    let stray: HTMLElement | null = null;
    for (const n of [...ed.childNodes]) {
      const isLine = n instanceof HTMLElement && n.tagName === "DIV" && n.classList.contains(LINE);
      if (isLine) {
        stray = null;
        continue;
      }
      if (n instanceof HTMLElement && (n.tagName === "DIV" || n.tagName === "P")) {
        // A line the browser made by itself: a paragraph.
        if (n.tagName === "P") {
          const d = document.createElement("div");
          d.append(...n.childNodes);
          n.replaceWith(d);
          setLine(d, { type: "p" });
        } else setLine(n, { type: "p" });
        stray = null;
        continue;
      }
      if (!stray) {
        stray = document.createElement("div");
        setLine(stray, { type: "p" });
        ed.insertBefore(stray, n);
      }
      stray.appendChild(n);
    }
    let rebuilt = false;
    for (const l of lines()) {
      const odd = [...l.querySelectorAll("*")].some((e) => !INLINE_TAGS.has(e.tagName) && !tagOf(e as HTMLElement));
      if (odd || (l.dataset.type === "code" && l.querySelector("*:not(br)"))) {
        const p = pos();
        l.replaceWith(lineEl(lineOf(l)));
        if (p) place(p);
        rebuilt = true;
      } else fixBr(l);
    }
    if (!rebuilt && keep?.[0]?.isConnected && ed.contains(keep[0])) {
      const s = getSelection();
      if (s && (s.anchorNode !== keep[0] || s.anchorOffset !== keep[1])) caretAt(keep[0], Math.min(keep[1], keep[0].nodeType === Node.TEXT_NODE ? (keep[0] as Text).data.length : keep[0].childNodes.length));
    }
  }

  // ---- shortcuts
  // A block shortcut the inserted text completed: the space after "##", "-", "1." and so on.
  function tryBlock(data: string): boolean {
    const p = pos();
    if (!p) return false;
    const l = lines()[p.line];
    if (l?.dataset.type !== "p") return false;
    const hit = blockShortcut(l.textContent ?? "");
    if (!hit || p.offset < hit.len || p.offset - data.length >= hit.len) return false;
    const r = document.createRange();
    r.setStart(l, 0);
    r.setEnd(...pointAt(l, hit.len));
    r.deleteContents();
    stripEmpty(l);
    setLine(l, hit.line);
    fixBr(l);
    place({ line: p.line, offset: p.offset - hit.len });
    return true;
  }
  // Inline shortcuts the inserted text closed, right to left (one key closes at most one).
  function tryInline(data: string): boolean {
    const sel = getSelection();
    if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== Node.TEXT_NODE) return false;
    const node = sel.anchorNode as Text;
    const l = lines()[lineIndexOf(node)];
    if (!l || l.dataset.type === "code" || node.parentElement?.closest("code")) return false;
    let caret: [Node, number] = [node, sel.anchorOffset];
    const end = sel.anchorOffset;
    const lo = Math.max(0, end - data.length);
    let any = false;
    for (let k = end; k > lo; k--) {
      if (!"*_~`)".includes(node.data[k - 1])) continue;
      const hit = inlineTail(node.data.slice(0, k));
      if (!hit) continue;
      const after = node.splitText(k);
      const mid = node.splitText(hit.at);
      const el = document.createElement(hit.tag);
      if (hit.tag === "code") el.textContent = hit.text;
      else {
        if (hit.tag === "a") el.setAttribute("href", hit.href!);
        appendInline(el, parseInline(hit.text));
      }
      mid.replaceWith(el);
      if (caret[0] === node && caret[1] >= k) caret = [after, caret[1] - k];
      if (!any && caret[0] === after && caret[1] === 0) fresh = { el, tag: hit.tag, href: hit.href };
      any = true;
      if (!after.data && caret[0] !== after) after.remove();
      k = hit.at + 1;
    }
    if (!any) return false;
    if (caret[0] instanceof Text && !caret[0].data && fresh) {
      const el = fresh.el;
      caret[0].remove();
      const r = document.createRange();
      r.setStartAfter(el);
      r.collapse(true);
      sel.removeAllRanges();
      sel.addRange(r);
    } else caretAt(...caret);
    if (!node.data) node.remove();
    return true;
  }
  const endOf = (el: HTMLElement, line: HTMLElement) => {
    const r = document.createRange();
    r.setStart(line, 0);
    r.setEndAfter(el);
    return r.toString().length;
  };
  // Right after a style the last keystroke made: is the caret there?
  function atFresh(): HTMLElement | null {
    if (!fresh?.el.isConnected) return (fresh = null);
    const p = pos();
    const l = lines()[lineIndexOf(fresh.el)];
    const sel = getSelection();
    if (!p || !l || !sel?.isCollapsed || lines()[p.line] !== l || p.offset !== endOf(fresh.el, l)) return null;
    return l;
  }

  function stripEmpty(l: HTMLElement) {
    for (const e of [...l.querySelectorAll("b,strong,i,em,u,s,strike,del,code,a,span")]) if (!e.textContent) e.remove();
  }
  function newLine(l: Omit<Line, "text">): HTMLElement {
    const el = document.createElement("div");
    setLine(el, l);
    return el;
  }
  function deleteSelection() {
    const sel = getSelection();
    if (!sel?.rangeCount || sel.isCollapsed) return;
    const r = sel.getRangeAt(0);
    const ls = lines();
    const pa = posOf(r.startContainer, r.startOffset);
    const pb = posOf(r.endContainer, r.endOffset);
    // The whole box selected (Cmd+A): start over empty.
    if (pa && pb && pa.line === 0 && pa.offset === 0 && pb.line === ls.length - 1 && pb.offset >= textLen(ls[ls.length - 1])) {
      render([]);
      return caretAt(ed, 0);
    }
    const a = ls[lineIndexOf(r.startContainer)] ?? (pa ? ls[pa.line] : undefined);
    const b = ls[lineIndexOf(r.endContainer)] ?? (pb ? ls[pb.line] : undefined);
    r.deleteContents();
    if (a && b && a !== b && a.isConnected && b.isConnected) {
      // Between them: whatever deleteContents left of the lines in the middle goes too.
      while (a.nextElementSibling && a.nextElementSibling !== b) a.nextElementSibling.remove();
      const p = pos();
      for (const n of [...b.childNodes]) if (!(n instanceof HTMLBRElement)) a.appendChild(n);
      b.remove();
      if (p) place(p);
    }
    for (const x of [a, b]) {
      if (!x?.isConnected) continue;
      const p = pos();
      stripEmpty(x);
      fixBr(x);
      if (p) place(p);
    }
  }
  // Join line b onto the end of line a; the caret goes to the join.
  function merge(a: HTMLElement, b: HTMLElement) {
    const at = { line: lines().indexOf(a), offset: textLen(a) };
    if (!textLen(a) && a.dataset.type === "p") {
      a.remove();
      return place({ line: at.line, offset: 0 });
    }
    if (a.dataset.type === "code" || b.dataset.type === "code") a.append(b.textContent ?? "");
    else for (const n of [...b.childNodes]) if (!(n instanceof HTMLBRElement)) a.appendChild(n);
    b.remove();
    a.normalize();
    fixBr(a);
    place(at);
  }

  function enter() {
    fresh = null;
    deleteSelection();
    let p = pos();
    if (!lines().length) {
      render([
        { type: "p", text: "" },
        { type: "p", text: "" },
      ]);
      ed.classList.remove("rt-empty");
      return place({ line: 1, offset: 0 });
    }
    if (!p) return;
    const l = lines()[p.line];
    const type = l.dataset.type as LineType;
    const t = l.textContent ?? "";
    const atEnd = p.offset === t.length;
    const indent = Number(l.dataset.indent ?? 0);
    if (type === "code") {
      const next = l.nextElementSibling as HTMLElement | null;
      if (t.trim() === "```" || (!t && atEnd && next?.dataset.type !== "code" && l.previousElementSibling?.getAttribute("data-type") === "code")) {
        // A closing fence, or Enter twice at the end: the block ends here and this line is plain.
        setLine(l, { type: "p" });
        l.replaceChildren(document.createElement("br"));
        return place({ line: p.line, offset: 0 });
      }
    } else if (type === "p" && atEnd && /^(-{3,}|\*{3,}|_{3,})$/.test(t)) {
      setLine(l, { type: "hr" });
      fixBr(l);
      const n = newLine({ type: "p" });
      fixBr(n);
      l.after(n);
      return place({ line: p.line + 1, offset: 0 });
    } else if (type === "p" && atEnd && /^```[\w+#.-]*$/.test(t)) {
      setLine(l, { type: "code", lang: t.slice(3) || undefined });
      l.replaceChildren(document.createElement("br"));
      return place({ line: p.line, offset: 0 });
    } else if ((LIST_TYPES.has(type) || type === "quote") && !t) {
      // Enter on an empty item: out one level, or out of the list.
      if (indent > 0) setLine(l, { ...lineOf(l), indent: indent - 1 });
      else setLine(l, { type: "p" });
      renumber();
      return place(p);
    } else if (isHeading(type) && p.offset === 0 && t) {
      const n = newLine({ type: "p" });
      fixBr(n);
      l.before(n);
      return place({ line: p.line + 1, offset: 0 });
    }
    const r = document.createRange();
    r.setStart(...pointAt(l, p.offset));
    r.setEnd(l, l.childNodes.length);
    const tail = r.extractContents();
    const next: Omit<Line, "text"> = type === "code" ? { type, lang: l.dataset.lang } : LIST_TYPES.has(type) ? { type, indent } : type === "quote" ? { type } : { type: "p" };
    const n = newLine(next);
    n.append(tail);
    for (const x of [l, n]) (stripEmpty(x), fixBr(x));
    l.after(n);
    p = { line: p.line + 1, offset: 0 };
    place(p);
  }

  function backspace(): boolean {
    const sel = getSelection();
    if (!sel?.isCollapsed) return false;
    const f = atFresh();
    if (f && fresh) {
      // Backspace right after a style just made: its marks come back, less the last one typed.
      const { el, tag, href } = fresh;
      const inner = tag === "code" ? (el.textContent ?? "") : inlineMd(el);
      const mark = MARKS[tag as keyof typeof MARKS];
      const src = tag === "a" ? `[${inner}](${href}` : `${mark}${inner}${mark.slice(0, -1)}`;
      const start = endOf(el, f) - textLen(el);
      el.replaceWith(document.createTextNode(src));
      fresh = null;
      f.normalize();
      place({ line: lines().indexOf(f), offset: start + src.length });
      return true;
    }
    const p = pos();
    if (!p || p.offset !== 0) return false;
    const l = lines()[p.line];
    if (!l) return false;
    const type = l.dataset.type as LineType;
    const prev = l.previousElementSibling as HTMLElement | null;
    if (type !== "p" && !(type === "code" && prev?.dataset.type === "code")) {
      setLine(l, { type: "p" });
      if (type === "code") {
        const t = l.textContent ?? "";
        l.replaceChildren(t ? document.createTextNode(t) : document.createElement("br"));
      }
      place(p);
      return true;
    }
    if (!prev) return true;
    if (prev.dataset.type === "hr") {
      prev.remove();
      place({ line: p.line - 1, offset: 0 });
      return true;
    }
    merge(prev, l);
    return true;
  }
  function forwardDelete(): boolean {
    const sel = getSelection();
    if (!sel?.isCollapsed) return false;
    const p = pos();
    if (!p) return false;
    const l = lines()[p.line];
    if (!l || p.offset !== textLen(l)) return false;
    const next = l.nextElementSibling as HTMLElement | null;
    if (!next) return true;
    if (next.dataset.type === "hr") (next.remove(), place(p));
    else merge(l, next);
    return true;
  }
  function tab(out: boolean) {
    const p = pos();
    const ls = selLines();
    let any = false;
    for (const l of ls) {
      const type = l.dataset.type as LineType;
      if (type === "code" && ls.length === 1 && !out) {
        insertPlain("  ");
        return;
      }
      if (!LIST_TYPES.has(type)) continue;
      const cur = Number(l.dataset.indent ?? 0);
      const prev = l.previousElementSibling as HTMLElement | null;
      const max = prev && LIST_TYPES.has(prev.dataset.type as LineType) ? Number(prev.dataset.indent ?? 0) + 1 : 0;
      const to = out ? Math.max(0, cur - 1) : Math.min(max, cur + 1);
      if (to !== cur) (setLine(l, { ...lineOf(l), indent: to }), (any = true));
    }
    if (any) {
      if (p) place(p);
      changed();
    }
  }
  // Text at the caret, without Markdown parsing (code lines, emoji).
  function insertPlain(t: string) {
    const sel = getSelection();
    if (!sel?.rangeCount) return;
    if (!sel.isCollapsed) deleteSelection();
    const r = sel.getRangeAt(0);
    let node = r.startContainer;
    let off = r.startOffset;
    if (node.nodeType !== Node.TEXT_NODE) {
      const tn = document.createTextNode("");
      r.insertNode(tn);
      node = tn;
      off = 0;
    }
    (node as Text).insertData(off, t);
    caretAt(node, off + t.length);
    const l = lines()[lineIndexOf(node)];
    if (l) fixBr(l);
    changed();
  }

  // Paste: Markdown becomes blocks and styles at the caret.
  function insertMarkdown(md: string) {
    fresh = null;
    closeMenu();
    deleteSelection();
    let p = pos();
    if (!lines().length) {
      render(parseMarkdown(md));
      place("end");
      return changed();
    }
    if (!p) return;
    const l = lines()[p.line];
    const inCode = l.dataset.type === "code";
    const parsed: Line[] = inCode ? md.split("\n").map((t) => ({ type: "code", text: t, lang: l.dataset.lang })) : parseMarkdown(md);
    if (!parsed.length) return;
    const r = document.createRange();
    r.setStart(...pointAt(l, p.offset));
    r.setEnd(l, l.childNodes.length);
    const tail = r.extractContents();
    const [first, ...rest] = parsed;
    if (!textLen(l) && l.dataset.type === "p" && !inCode) setLine(l, first);
    const firstEl = lineEl(first);
    l.querySelectorAll("br").forEach((b) => b.remove());
    l.append(...firstEl.childNodes);
    let last = l;
    for (const x of rest) {
      const e = lineEl(x);
      last.after(e);
      last = e;
    }
    const off = textLen(last);
    last.querySelectorAll("br").forEach((b) => b.remove());
    last.append(tail);
    last.normalize();
    for (const x of new Set([l, last])) (stripEmpty(x), fixBr(x));
    p = { line: lines().indexOf(last), offset: off };
    place(p);
    changed();
  }

  // The selection as Markdown, for copy and cut.
  function selectionMarkdown(): { md: string; html: string } | null {
    const sel = getSelection();
    if (!sel?.rangeCount || sel.isCollapsed) return null;
    const r = sel.getRangeAt(0);
    if (!ed.contains(r.commonAncestorContainer)) return null;
    const a = posOf(r.startContainer, r.startOffset);
    const b = posOf(r.endContainer, r.endOffset);
    if (!a || !b) return null;
    const out: Line[] = [];
    const html = document.createElement("div");
    for (let i = a.line; i <= b.line; i++) {
      const l = lines()[i];
      if (!l) continue;
      const lr = document.createRange();
      lr.selectNodeContents(l);
      if (i === a.line && l.contains(r.startContainer)) lr.setStart(r.startContainer, r.startOffset);
      if (i === b.line && l.contains(r.endContainer)) lr.setEnd(r.endContainer, r.endOffset);
      const part = l.cloneNode(false) as HTMLElement;
      part.append(lr.cloneContents());
      out.push(lineOf(part));
      html.append(part);
    }
    if (out.length === 1 && a.line === b.line) {
      const l = out[0];
      // Inside one line only the inline text is copied, unless the whole line is selected.
      if (a.offset > 0 || b.offset < textLen(lines()[a.line])) return { md: l.text, html: html.innerHTML };
    }
    return { md: serializeMarkdown(out), html: html.innerHTML };
  }

  // ---- emoji suggestions
  const emo = opts.emoji === false ? null : { list: (typeof opts.emoji === "object" && opts.emoji.list) || defaultEmoji(), minChars: (typeof opts.emoji === "object" && opts.emoji.minChars) || 2, limit: (typeof opts.emoji === "object" && opts.emoji.limit) || 8, container: typeof opts.emoji === "object" ? opts.emoji.container : undefined };
  const menuId = `rt-emoji-${++menuSeq}`;
  let menu: { el: HTMLElement; node: Text; at: number; items: Emoji[]; active: number } | null = null;
  let dismissed: { node: Text; at: number } | null = null;

  // The text node and offset of a collapsed caret, outside code.
  function caretText(): { node: Text; off: number } | null {
    const sel = getSelection();
    if (!sel?.isCollapsed || sel.anchorNode?.nodeType !== Node.TEXT_NODE || !ed.contains(sel.anchorNode)) return null;
    const node = sel.anchorNode as Text;
    const l = lines()[lineIndexOf(node)];
    if (!l || l.dataset.type === "code" || node.parentElement?.closest("code")) return null;
    return { node, off: sel.anchorOffset };
  }
  function replaceText(node: Text, from: number, to: number, t: string) {
    node.replaceData(from, to - from, t);
    caretAt(node, from + t.length);
  }
  // Every ":name:" the inserted text closed becomes its emoji, right to left.
  function convertShortcodes(typed: string) {
    if (!emo || !typed.includes(":")) return;
    const c = caretText();
    if (!c) return;
    let off = c.off;
    const lo = Math.max(0, c.off - typed.length);
    for (let k = off; k > lo; k--) {
      if (c.node.data[k - 1] !== ":") continue;
      const sc = emojiShortcode(c.node.data.slice(0, k));
      const e = sc && findEmoji(emo.list, sc.name);
      if (!sc || !e) continue;
      c.node.replaceData(sc.at, k - sc.at, e.char);
      off -= k - sc.at - e.char.length;
      k = sc.at + 1;
    }
    if (off !== c.off) caretAt(c.node, off);
  }
  // After typing or deleting: ":query" opens the suggestions.
  function updateEmoji(): boolean {
    if (!emo) return false;
    const c = caretText();
    if (!c) return (closeMenu(), false);
    const before = c.node.data.slice(0, c.off);
    const q = emojiQuery(before, emo.minChars);
    if (!q || (dismissed && dismissed.node === c.node && dismissed.at === q.at)) return (closeMenu(), false);
    dismissed = null;
    const items = searchEmoji(emo.list, q.query, emo.limit);
    if (!items.length) return (closeMenu(), false);
    openMenu(c.node, q.at, items);
    return false;
  }
  function openMenu(node: Text, at: number, items: Emoji[]) {
    if (!menu) {
      const el = document.createElement("div");
      el.className = "rt-emoji-menu";
      el.id = menuId;
      el.setAttribute("role", "listbox");
      el.setAttribute("aria-label", "Emoji");
      // Clicking the menu must not take focus (or the selection) from the editor.
      el.addEventListener("mousedown", (e) => {
        e.preventDefault();
        const i = (e.target as HTMLElement).closest<HTMLElement>("[data-i]")?.dataset.i;
        if (i !== undefined) choose(Number(i));
      });
      el.addEventListener("mousemove", (e) => {
        const i = (e.target as HTMLElement).closest<HTMLElement>("[data-i]")?.dataset.i;
        if (i !== undefined && menu && Number(i) !== menu.active) ((menu.active = Number(i)), drawMenu());
      });
      (emo?.container ?? document.body).appendChild(el);
      menu = { el, node, at, items, active: 0 };
      ed.setAttribute("aria-controls", menuId);
      ed.setAttribute("aria-expanded", "true");
    } else {
      const same = menu.items.map((e) => e.char).join() === items.map((e) => e.char).join();
      Object.assign(menu, { node, at, items, active: same ? menu.active : 0 });
    }
    drawMenu();
    positionMenu();
  }
  function drawMenu() {
    if (!menu) return;
    const m = menu;
    m.el.replaceChildren(
      ...m.items.map((e, i) => {
        const row = document.createElement("div");
        row.className = `rt-emoji-item${i === m.active ? " rt-active" : ""}`;
        row.id = `${menuId}-${i}`;
        row.dataset.i = String(i);
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(i === m.active));
        const ch = document.createElement("span");
        ch.className = "rt-emoji-char";
        ch.textContent = e.char;
        const nm = document.createElement("span");
        nm.className = "rt-emoji-name";
        nm.textContent = `:${e.name}:`;
        row.append(ch, nm);
        return row;
      }),
    );
    ed.setAttribute("aria-activedescendant", `${menuId}-${m.active}`);
    m.el.querySelector(".rt-active")?.scrollIntoView({ block: "nearest" });
  }
  function positionMenu() {
    if (!menu) return;
    const r = document.createRange();
    const at = Math.min(menu.at, menu.node.data.length);
    r.setStart(menu.node, at);
    r.setEnd(menu.node, Math.min(at + 1, menu.node.data.length));
    const rect = r.getClientRects()[0] ?? menu.node.parentElement!.getBoundingClientRect();
    const el = menu.el;
    el.style.position = "fixed";
    el.style.left = "0px";
    el.style.top = "0px";
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = Math.max(8, Math.min(rect.left, innerWidth - w - 8));
    const below = rect.bottom + 4;
    const top = below + h > innerHeight - 8 && rect.top - h - 4 > 8 ? rect.top - h - 4 : below;
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
  }
  function closeMenu() {
    if (!menu) return;
    menu.el.remove();
    menu = null;
    ed.removeAttribute("aria-controls");
    ed.removeAttribute("aria-activedescendant");
    ed.setAttribute("aria-expanded", "false");
  }
  function choose(i: number) {
    if (!menu) return;
    const { node, at, items } = menu;
    const e = items[i];
    const c = caretText();
    closeMenu();
    if (!e || !node.isConnected || node.data[at] !== ":") return;
    const end = c && c.node === node ? c.off : at + 1 + (/^[a-z0-9_+-]*/i.exec(node.data.slice(at + 1))?.[0].length ?? 0);
    replaceText(node, at, end, e.char);
    changed();
  }
  function menuKey(e: KeyboardEvent): boolean {
    if (!menu) return false;
    const n = menu.items.length;
    switch (e.key) {
      case "ArrowDown":
        menu.active = (menu.active + 1) % n;
        break;
      case "ArrowUp":
        menu.active = (menu.active - 1 + n) % n;
        break;
      case "Enter":
      case "Tab":
        if (e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return false;
        e.preventDefault();
        choose(menu.active);
        return true;
      case "Escape":
        dismissed = { node: menu.node, at: menu.at };
        closeMenu();
        e.preventDefault();
        e.stopPropagation();
        return true;
      default:
        return false;
    }
    e.preventDefault();
    drawMenu();
    return true;
  }

  // ---- events
  const on = <K extends keyof HTMLElementEventMap>(t: EventTarget, type: K | string, fn: (e: never) => void, o?: AddEventListenerOptions) => {
    t.addEventListener(type, fn as EventListener, o);
    offs.push(() => t.removeEventListener(type, fn as EventListener, o));
  };
  const offs: (() => void)[] = [];

  on(ed, "beforeinput", (e: InputEvent) => {
    // Nothing is changed while an IME (or Safari's inline prediction) composes: touching the DOM
    // under a composition makes the browser commit the composed text a second time.
    if (e.isComposing || composing) return;
    switch (e.inputType) {
      case "historyUndo":
        e.preventDefault();
        return travel(-1);
      case "historyRedo":
        e.preventDefault();
        return travel(1);
      case "insertParagraph":
      case "insertLineBreak":
        e.preventDefault();
        enter();
        return changed();
      case "deleteContentBackward":
        if (backspace()) (e.preventDefault(), changed(), updateEmoji());
        return;
      case "deleteContentForward":
        if (forwardDelete()) (e.preventDefault(), changed());
        return;
      case "insertText": {
        // After a style the last keystroke made, typing goes on in plain text, not inside it.
        const l = atFresh();
        if (!l || !fresh || !e.data) return;
        e.preventDefault();
        const el = fresh.el;
        fresh = null;
        let t = el.nextSibling;
        if (!(t instanceof Text)) el.after((t = document.createTextNode("")));
        (t as Text).insertData(0, e.data);
        caretAt(t, e.data.length);
        afterTyping(e.data);
        return;
      }
    }
  });
  function afterTyping(data: string | null) {
    if (data?.includes(" ") && tryBlock(data)) fresh = null;
    if (data) convertShortcodes(data);
    if (data && /[*_~`)]/.test(data)) tryInline(data);
    updateEmoji();
    changed(true);
  }
  on(ed, "input", (e: InputEvent) => {
    if (e.isComposing || composing) return;
    normalize();
    if (e.inputType === "insertText") {
      fresh = null;
      return afterTyping(e.data);
    }
    fresh = null;
    if (e.inputType?.startsWith("delete")) updateEmoji();
    else closeMenu();
    changed(e.inputType?.startsWith("delete"));
  });
  // A composition that starts right after a style the last keystroke made: the browser composes
  // inside the style, so the composed text is moved out after it ends.
  let composedAfter: { el: HTMLElement; len: number } | null = null;
  on(ed, "compositionstart", () => {
    composing = true;
    composedAfter = atFresh() && fresh ? { el: fresh.el, len: textLen(fresh.el) } : null;
    fresh = null;
    closeMenu();
  });
  on(ed, "compositionend", (e: CompositionEvent) => {
    composing = false;
    const data = e.data;
    const after = composedAfter;
    composedAfter = null;
    // The browser finishes committing after this event in some engines; work on the result after it.
    setTimeout(() => {
      if (composing || destroyed) return;
      normalize();
      if (after?.el.isConnected && textLen(after.el) > after.len) {
        const r = document.createRange();
        r.setStart(...pointAt(after.el, after.len));
        r.setEnd(after.el, after.el.childNodes.length);
        const t = document.createTextNode(r.extractContents().textContent ?? "");
        after.el.after(t);
        caretAt(t, t.data.length);
      }
      afterTyping(data || null);
    }, 0);
  });
  on(ed, "keydown", (e: KeyboardEvent) => {
    if (e.isComposing || composing || e.keyCode === 229) return;
    if (menuKey(e)) return;
    const mod = e.metaKey || e.ctrlKey;
    if (e.key === "Enter" && mod && opts.onSubmit) {
      e.preventDefault();
      return opts.onSubmit(text());
    }
    if (e.key === "Enter") {
      e.preventDefault();
      enter();
      return changed();
    }
    if (e.key === "Tab") {
      // Tab in plain text leaves the editor, as it should for keyboard users.
      if (!selLines().some((l) => LIST_TYPES.has(l.dataset.type as LineType) || l.dataset.type === "code")) return;
      e.preventDefault();
      return tab(e.shiftKey);
    }
    if (mod && !e.altKey && (e.key === "z" || e.key === "Z")) {
      e.preventDefault();
      return travel(e.shiftKey ? 1 : -1);
    }
    if (e.ctrlKey && !e.metaKey && !e.altKey && (e.key === "y" || e.key === "Y")) {
      e.preventDefault();
      return travel(1);
    }
    if (mod && !e.altKey && !e.shiftKey && /^[biu]$/i.test(e.key)) {
      e.preventDefault();
      if (selLines().some((l) => l.dataset.type === "code" || l.dataset.type === "hr")) return;
      const k = e.key.toLowerCase();
      document.execCommand(k === "b" ? "bold" : k === "i" ? "italic" : "underline");
      normalize();
      return changed();
    }
    if (/^(Arrow|Home|End|Page|Escape)/.test(e.key)) {
      fresh = null;
      closeMenu();
    }
  });
  on(ed, "mousedown", (e: MouseEvent) => {
    fresh = null;
    closeMenu();
    const l = (e.target as HTMLElement).closest?.(`.${LINE}[data-type="task"]`) as HTMLElement | null;
    // The checklist box is the line's ::before, in its left padding.
    if (l && e.target === l && e.offsetX < parseFloat(getComputedStyle(l).paddingLeft)) {
      e.preventDefault();
      if (l.dataset.checked !== undefined) delete l.dataset.checked;
      else l.dataset.checked = "";
      changed();
    }
  });
  // Cmd-click (Ctrl-click) opens a link; a plain click edits it.
  on(ed, "click", (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest?.("a");
    if (a && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      window.open(a.getAttribute("href") ?? "", "_blank", "noopener,noreferrer");
    }
  });
  on(ed, "paste", (e: ClipboardEvent) => {
    e.preventDefault();
    const files = e.clipboardData?.files;
    if (files?.length) return void opts.onFiles?.([...files]);
    const t = e.clipboardData?.getData("text/plain") ?? "";
    if (t) insertMarkdown(t.replace(/\r/g, ""));
  });
  on(ed, "copy", (e: ClipboardEvent) => {
    const s = selectionMarkdown();
    if (!s || !e.clipboardData) return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", s.md);
    e.clipboardData.setData("text/html", s.html);
  });
  on(ed, "cut", (e: ClipboardEvent) => {
    const s = selectionMarkdown();
    if (!s || !e.clipboardData) return;
    e.preventDefault();
    e.clipboardData.setData("text/plain", s.md);
    e.clipboardData.setData("text/html", s.html);
    deleteSelection();
    changed();
  });
  // Dragging text inside the box is off (the browser's move makes stray markup); drops insert Markdown.
  on(ed, "dragstart", (e: DragEvent) => e.preventDefault());
  on(ed, "drop", (e: DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer?.files;
    if (files?.length) return void opts.onFiles?.([...files]);
    const t = e.dataTransfer?.getData("text/plain");
    if (!t) return;
    const r = caretFromPoint(e.clientX, e.clientY);
    ed.focus();
    if (r && ed.contains(r.startContainer)) caretAt(r.startContainer, r.startOffset);
    insertMarkdown(t.replace(/\r/g, ""));
  });
  on(ed, "blur", () => closeMenu());
  on(window, "resize", () => positionMenu());
  on(window, "scroll", () => positionMenu(), { capture: true, passive: true });

  function setMarkdown(md: string) {
    closeMenu();
    fresh = null;
    render(md ? parseMarkdown(md) : []);
    hist = [{ md: text(), at: null }];
    hi = 0;
    lastTyping = false;
  }
  setMarkdown(opts.value ?? "");
  opts.parent?.appendChild(ed);

  return {
    element: ed,
    getMarkdown: text,
    setMarkdown,
    insertMarkdown(md: string) {
      if (!pos()) {
        ed.focus();
        place("end");
      }
      insertMarkdown(md);
    },
    focus(at) {
      const p = pos();
      ed.focus({ preventScroll: true });
      place(at ?? p ?? "end");
    },
    getCaret: pos,
    setCaret: place,
    undo: () => travel(-1),
    redo: () => travel(1),
    destroy() {
      destroyed = true;
      closeMenu();
      offs.forEach((f) => f());
      ed.remove();
    },
  };
}
