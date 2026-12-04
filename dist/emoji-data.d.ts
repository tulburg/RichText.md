export type Emoji = {
    /** The emoji itself. */
    char: string;
    /** The shortcode, without colons ("smile" for :smile:). */
    name: string;
    /** More names and search words. */
    keywords?: string[];
};
/** The built-in list, about 800 common emoji with GitHub-style shortcodes. */
export declare function defaultEmoji(): Emoji[];
