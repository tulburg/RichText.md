import { type Emoji } from "./emoji-data";
/** A caret position: a line index and a character offset in that line's visible text. */
export type Caret = {
    line: number;
    offset: number;
};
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
/** Create an editor. Append `editor.element` to the page, or pass `parent`. */
export declare function createEditor(opts?: RichTextOptions): RichTextEditor;
