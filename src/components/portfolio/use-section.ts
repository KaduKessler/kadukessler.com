import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { scrollBehavior } from "@/lib/scroll";

const TAKES_OVER = ["wheel", "touchmove", "keydown", "pointerdown"];

/** The section being read: the last one to pass a third of the screen, until `end`
 * does. None above the first one. */
export function useSection(ids: string[], end: string) {
	const [current, setCurrent] = useState<string>();
	/** While the page scrolls to a chosen section, the ones on the way don't count. */
	const chosen = useRef(false);
	/** Where that scroll stopped. */
	const rest = useRef<number>(undefined);

	useEffect(() => {
		let shown: string | undefined;
		const release = () => {
			if (!chosen.current) return;
			chosen.current = false;
			// What the click showed may not be what the scroll last saw.
			shown = "";
		};
		const stop = () => {
			if (chosen.current) rest.current = scrollY;
		};
		function update() {
			// The scroll bar moves the page without any other event.
			const { current: at } = rest;
			if (at !== undefined && Math.abs(scrollY - at) > 8) release();
			if (chosen.current) return;
			const passed = (el?: Element | null) =>
				!!el && el.getBoundingClientRect().top <= innerHeight / 3;
			const next = passed(document.querySelector(end))
				? undefined
				: ids.filter((id) => passed(document.getElementById(id))).at(-1);
			if (next === shown) return;
			shown = next;
			// At once: a page transition takes its picture right after the scroll.
			flushSync(() => setCurrent(next));
		}
		addEventListener("scroll", update, { passive: true });
		addEventListener("scrollend", stop);
		for (const type of TAKES_OVER)
			addEventListener(type, release, { passive: true });
		const first = requestAnimationFrame(update);
		return () => {
			cancelAnimationFrame(first);
			removeEventListener("scroll", update);
			removeEventListener("scrollend", stop);
			for (const type of TAKES_OVER) removeEventListener(type, release);
		};
	}, [ids, end]);

	const goTo = useCallback((id: string) => {
		chosen.current = true;
		rest.current = undefined;
		setCurrent(id);
		document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
	}, []);

	return [current, goTo] as const;
}
