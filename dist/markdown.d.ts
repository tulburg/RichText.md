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
export declare const LIST_TYPES: ReadonlySet<LineType>;
export declare const HEADINGS: readonly ["h1", "h2", "h3", "h4", "h5", "h6"];
export declare const isHeading: (t: string) => t is (typeof HEADINGS)[number];
/** Markdown source to lines. Blank lines stay as empty paragraphs, so the source round-trips. */
export declare function parseMarkdown(md: string): Line[];
/**
 * One source line. prevIndent is the indent of the list item above (-1 when none), so an item
 * nests at most one level deeper than the one before it.
 */
export declare function parseLine(raw: string, prevIndent?: number): Line;
/**
 * The numbers shown on numbered items: in order down each list, per indent level. A list starts at
 * the number its first item was written with.
 */
export declare function numberLines(lines: Line[]): (number | undefined)[];
/** Lines back to Markdown. Nested items indent four spaces a level (valid under "- " and "1. "). */
export declare function serializeMarkdown(lines: Line[]): string;
/** Inline Markdown as tokens: **bold**, *italics*, __underline__, ~~strike~~, `code`, [text](url). */
export type InlineTag = "b" | "i" | "u" | "s" | "code" | "a";
export type Inline = string | {
    tag: "b" | "i" | "u" | "s";
    kids: Inline[];
} | {
    tag: "code";
    text: string;
} | {
    tag: "a";
    href: string;
    kids: Inline[];
};
export declare function parseInline(t: string): Inline[];
/** The Markdown mark of each inline style. */
export declare const MARKS: {
    readonly b: "**";
    readonly i: "*";
    readonly u: "__";
    readonly s: "~~";
    readonly code: "`";
};
/** An inline shortcut the text before the caret ends with: typing a closing mark converts it. */
export type InlineHit = {
    at: number;
    len: number;
    tag: InlineTag;
    text: string;
    href?: string;
};
export declare function inlineTail(before: string): InlineHit | null;
/** The block shortcut a paragraph starts with once a space is typed after it. */
export declare function blockShortcut(text: string): {
    line: Omit<Line, "text">;
    len: number;
} | null;
