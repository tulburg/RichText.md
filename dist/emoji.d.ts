import type { Emoji } from "./emoji-data";
/**
 * The ":query" the text before the caret ends with, if any. The colon must start the text or follow
 * a space or an opening bracket, so "10:30" and "http://" do not open suggestions.
 */
export declare function emojiQuery(before: string, minChars?: number): {
    at: number;
    query: string;
} | null;
/** A complete ":name:" the text before the caret ends with, if any. */
export declare function emojiShortcode(before: string): {
    at: number;
    name: string;
} | null;
/** Emoji matching a query, best first: exact name, name prefix, word prefix in the name, keyword prefix, then name substring. */
export declare function searchEmoji(list: Emoji[], query: string, limit?: number): Emoji[];
/** The emoji with this exact shortcode (or keyword alias), if any. */
export declare function findEmoji(list: Emoji[], name: string): Emoji | undefined;
