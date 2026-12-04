// Emoji shortcodes: finding the ":query" being typed and ranking matches. Pure (no DOM).
import type { Emoji } from "./emoji-data";

/**
 * The ":query" the text before the caret ends with, if any. The colon must start the text or follow
 * a space or an opening bracket, so "10:30" and "http://" do not open suggestions.
 */
export function emojiQuery(before: string, minChars = 2): { at: number; query: string } | null {
  const m = /(?:^|[\s([{"'])(:([a-z0-9_+-]*))$/i.exec(before);
  if (!m || m[2].length < minChars || m[2].length > 32) return null;
  return { at: before.length - m[1].length, query: m[2].toLowerCase() };
}

/** A complete ":name:" the text before the caret ends with, if any. */
export function emojiShortcode(before: string): { at: number; name: string } | null {
  const m = /(?:^|[\s([{"'])(:([a-z0-9_+-]+):)$/i.exec(before);
  return m ? { at: before.length - m[1].length, name: m[2].toLowerCase() } : null;
}

/** Emoji matching a query, best first: exact name, name prefix, word prefix in the name, keyword prefix, then name substring. */
export function searchEmoji(list: Emoji[], query: string, limit = 8): Emoji[] {
  const q = query.toLowerCase();
  if (!q) return list.slice(0, limit);
  const scored: [number, number, Emoji][] = [];
  list.forEach((e, i) => {
    const n = e.name.toLowerCase();
    let s = -1;
    if (n === q) s = 0;
    else if (n.startsWith(q)) s = 1;
    else if (n.split(/[_-]/).some((w) => w.startsWith(q))) s = 2;
    else if (e.keywords?.some((k) => k.toLowerCase().startsWith(q))) s = 3;
    else if (n.includes(q)) s = 4;
    if (s >= 0) scored.push([s, i, e]);
  });
  scored.sort((a, b) => a[0] - b[0] || a[2].name.length - b[2].name.length || a[1] - b[1]);
  return scored.slice(0, limit).map((x) => x[2]);
}

/** The emoji with this exact shortcode (or keyword alias), if any. */
export function findEmoji(list: Emoji[], name: string): Emoji | undefined {
  const n = name.toLowerCase();
  return list.find((e) => e.name.toLowerCase() === n) ?? list.find((e) => e.keywords?.some((k) => k.toLowerCase() === n));
}
