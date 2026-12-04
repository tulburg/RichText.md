import { describe, expect, test } from "bun:test";
import { defaultEmoji } from "../src/emoji-data";
import { emojiQuery, emojiShortcode, findEmoji, searchEmoji } from "../src/emoji";

const list = defaultEmoji();

describe("emoji", () => {
  test("the built-in list parses, with unique shortcodes", () => {
    expect(list.length).toBeGreaterThan(700);
    const names = list.map((e) => e.name);
    expect(new Set(names).size).toBe(names.length);
    expect(list.every((e) => e.char && /^[a-z0-9_+-]+$/.test(e.name))).toBe(true);
  });

  test("a query opens only after a boundary and enough characters", () => {
    expect(emojiQuery("hi :sm")).toEqual({ at: 3, query: "sm" });
    expect(emojiQuery(":fire")).toEqual({ at: 0, query: "fire" });
    expect(emojiQuery("(:ta")).toEqual({ at: 1, query: "ta" });
    expect(emojiQuery("hi :s")).toBeNull();
    expect(emojiQuery("hi :s", 1)).toEqual({ at: 3, query: "s" });
    expect(emojiQuery("at 10:30")).toBeNull();
    expect(emojiQuery("http://x")).toBeNull();
    expect(emojiQuery("a:bc")).toBeNull();
    expect(emojiQuery("hi :sm ")).toBeNull();
  });

  test("a complete shortcode is found", () => {
    expect(emojiShortcode("nice :fire:")).toEqual({ at: 5, name: "fire" });
    expect(emojiShortcode("time 10:30:")).toBeNull();
    expect(findEmoji(list, "fire")?.char).toBe("🔥");
    expect(findEmoji(list, "thumbsup")?.char).toBe("👍");
    expect(findEmoji(list, "nope_not_one")).toBeUndefined();
  });

  test("search ranks exact and prefix matches first", () => {
    expect(searchEmoji(list, "fire")[0].name).toBe("fire");
    expect(searchEmoji(list, "smi")[0].name).toBe("smile");
    expect(searchEmoji(list, "thumbs").map((e) => e.char)).toContain("👍");
    expect(searchEmoji(list, "rocket", 3)[0].char).toBe("🚀");
    expect(searchEmoji(list, "zzzzqq")).toEqual([]);
    expect(searchEmoji(list, "heart", 5)).toHaveLength(5);
  });
});
