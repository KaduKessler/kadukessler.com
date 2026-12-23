// The address decides the language: Portuguese at the root, English under /en.
// Search engines and link previews read one language per address.
export type Lang = "pt" | "en";
export const SITE = "https://kadukessler.com";

export const langOf = (pathname: string): Lang =>
	/^\/en(?=\/|$)/.test(pathname) ? "en" : "pt";

/** The path without the language, the one the routes know. */
export const plainPath = (pathname: string) =>
	pathname.replace(/^\/en(?=\/|$)/, "") || "/";

/** The address of a plain path in one language. */
export function localePath(pathname: string, language: string) {
	if (language.startsWith("pt")) return pathname;
	return pathname === "/" ? "/en" : `/en${pathname}`;
}
