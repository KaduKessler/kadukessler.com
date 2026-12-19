export type ThemeFx = "fade" | "circle" | "diagonal" | "vertical" | "instant";

export const THEME_FX: { id: ThemeFx; label: string }[] = [
	{ id: "fade", label: "Fade 200 ms" },
	{ id: "circle", label: "Circle from the button" },
	{ id: "diagonal", label: "Diagonal wipe" },
	{ id: "vertical", label: "Vertical wipe" },
	{ id: "instant", label: "Instant" },
];

/** What visitors get. Change this to ship a different transition. */
const DEFAULT_FX: ThemeFx = "fade";

const STORAGE_KEY = "lab:themeFx";

/** Dev only: the /lab page picks the transition; production uses DEFAULT_FX. */
export function getThemeFx(): ThemeFx {
	if (!import.meta.env.DEV || typeof window === "undefined") return DEFAULT_FX;
	try {
		const saved = localStorage.getItem(STORAGE_KEY) as ThemeFx | null;
		if (saved && THEME_FX.some((fx) => fx.id === saved)) return saved;
	} catch {
		// storage can be blocked; fall through to the default
	}
	return DEFAULT_FX;
}

export function setThemeFx(fx: ThemeFx) {
	try {
		localStorage.setItem(STORAGE_KEY, fx);
	} catch {
		// ignore
	}
}

/** Applies the theme to <html> synchronously and remembers it. */
export function applyTheme(theme: "dark" | "light") {
	const root = document.documentElement;
	root.classList.toggle("dark", theme === "dark");
	try {
		localStorage.setItem("theme", theme);
	} catch {
		// ignore
	}
}

let activeTransition:
	| { change: ViewTransition; fx: ThemeFx; commit: () => void }
	| undefined;

const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";

/**
 * Runs `apply` inside a view transition shaped by `fx`. `origin` is the
 * viewport point the circle grows from (the toggle button's centre).
 */
export function runThemeTransition(
	apply: () => void,
	origin: { x: number; y: number },
	fx: ThemeFx = getThemeFx(),
) {
	const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (activeTransition) {
		activeTransition.commit();
		activeTransition.change.skipTransition();
		document.documentElement.classList.remove(`vt-${activeTransition.fx}`);
		activeTransition = undefined;
		apply();
		return;
	}
	if (!document.startViewTransition || reduced || fx === "instant") {
		apply();
		return;
	}
	const root = document.documentElement;
	root.classList.add(`vt-${fx}`);
	let applied = false;
	const commit = () => {
		if (applied) return;
		applied = true;
		apply();
	};
	const transition = document.startViewTransition(commit);
	activeTransition = { change: transition, fx, commit };

	transition.ready
		.then(() => {
			if (fx === "fade" || activeTransition?.change !== transition) return;
			const { innerWidth: w, innerHeight: h } = window;
			const keyframes: Record<
				Exclude<ThemeFx, "fade" | "instant">,
				{ clipPath: string[]; duration: number }
			> = {
				circle: {
					clipPath: [
						`circle(0px at ${origin.x}px ${origin.y}px)`,
						`circle(${Math.hypot(
							Math.max(origin.x, w - origin.x),
							Math.max(origin.y, h - origin.y),
						)}px at ${origin.x}px ${origin.y}px)`,
					],
					duration: 250,
				},
				diagonal: {
					clipPath: ["polygon(0 0, 0 0, 0 0)", "polygon(0 0, 260% 0, 0 260%)"],
					duration: 250,
				},
				vertical: {
					clipPath: ["inset(0 0 100% 0)", "inset(0 0 0 0)"],
					duration: 250,
				},
			};
			const k = keyframes[fx as keyof typeof keyframes];
			root.animate(
				{ clipPath: k.clipPath },
				{
					duration: k.duration,
					easing: EASE_OUT,
					pseudoElement: "::view-transition-new(root)",
				},
			);
		})
		.catch(() => {});

	void transition.finished
		.catch(() => {})
		.finally(() => {
			if (activeTransition?.change !== transition) return;
			activeTransition = undefined;
			root.classList.remove(`vt-${fx}`);
		});
}
