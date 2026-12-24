import { ChevronDown } from "lucide-react";
import { type MouseEvent, type ReactNode, useRef } from "react";

const UNFOLD = 560;
const TEXT = 400;
const STEP = 45;
/** Blocks past this one come in together. */
const LAST = 5;
const TOTAL = Math.max(UNFOLD, STEP * LAST + TEXT);
const CLOSING = -1.7;

/** Everything on one timeline, all of the same length: played backwards from any
 * point, the text and the space go back along the way they came. */
function unfold(box: HTMLElement) {
	const text = Array.from(box.firstElementChild?.children ?? []).flatMap(
		(block) => (block.matches("ol") ? [...block.children] : block),
	);
	return [
		box.animate(
			{ height: ["0px", `${box.offsetHeight}px`], overflow: ["clip", "clip"] },
			{
				duration: UNFOLD,
				endDelay: TOTAL - UNFOLD,
				easing: "cubic-bezier(0.4, 0, 0.1, 1)",
				fill: "both",
			},
		),
		...text.map((block, i) => {
			const delay = STEP * Math.min(i, LAST);
			return block.animate(
				{ opacity: [0, 1], translate: ["0 -14px", "0 0"] },
				{
					duration: TEXT,
					delay,
					endDelay: TOTAL - TEXT - delay,
					easing: "cubic-bezier(0.3, 0.3, 0.3, 1)",
					fill: "both",
				},
			);
		}),
	];
}

/** Without JavaScript, or with less motion, it is a plain <details>. */
export function CaseDetails({
	title,
	children,
}: {
	title: string;
	children: ReactNode;
}) {
	const root = useRef<HTMLDetailsElement>(null);
	const box = useRef<HTMLDivElement>(null);
	const running = useRef<Animation[]>([]);

	const toggle = (event: MouseEvent) => {
		const details = root.current;
		const content = box.current;
		if (!details || !content) return;
		const midway = running.current.length > 0;
		if (!midway && matchMedia("(prefers-reduced-motion: reduce)").matches)
			return;
		event.preventDefault();

		const closing = details.open && !("closing" in details.dataset);
		// The arrow and the next click follow the choice, not the end of the motion.
		details.toggleAttribute("data-closing", closing);
		content.inert = closing;
		if (!midway) {
			details.open = true;
			running.current = unfold(content);
			for (const animation of running.current)
				animation.currentTime = closing ? TOTAL : 0;
		}

		const now = Number(running.current[0].currentTime);
		for (const animation of running.current) {
			animation.updatePlaybackRate(closing ? CLOSING : 1);
			// At the very start, playing backwards would jump to the end.
			animation.currentTime = Math.min(Math.max(now, 1), TOTAL);
			animation.play();
		}
		running.current[0].onfinish = () => {
			if (running.current[0]?.playState !== "finished") return;
			if ("closing" in details.dataset) details.open = false;
			details.removeAttribute("data-closing");
			content.inert = false;
			for (const animation of running.current) animation.cancel();
			running.current = [];
		};
	};

	return (
		<details ref={root} className="case-details">
			{/* biome-ignore lint/a11y/noStaticElementInteractions: a summary is a button, by mouse and by keyboard */}
			<summary onClick={toggle}>
				{title}
				<ChevronDown size={20} aria-hidden />
			</summary>
			<div ref={box}>{children}</div>
		</details>
	);
}
