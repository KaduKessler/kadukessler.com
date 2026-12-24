import {
	type ComponentType,
	type ReactNode,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { flushSync } from "react-dom";
import {
	Route,
	Routes,
	useLocation,
	useNavigationType,
} from "react-router-dom";
import i18n from "@/lib/i18n";
import { localePath, plainPath } from "@/lib/locale";
import { ListContext } from "./list-context";
import { hold, turn } from "./rewind";
import "./transition.css";

type Pages = {
	Home?: ComponentType<{ active?: boolean; restore?: boolean }>;
	Projects?: ComponentType<{ active?: boolean; fromHome?: boolean }>;
	Detail?: ComponentType;
};
const pathOf = (path: string) => path.replace(/\/+$/, "") || "/";
const root = document.documentElement;
/** Slug of the project page at a path, if it is one. */
const caseAt = (path: string) => /^\/projects\/([^/]+)$/.exec(path)?.[1];

// Keep the origin in viewport coordinates so the return works after scrolling the list.
function setOrigin() {
	const rect = document.getElementById("all-projects")?.getBoundingClientRect();
	if (!rect) return false;
	const y = Math.max(0, Math.min(innerHeight - rect.height, rect.top));
	const bottom = Math.max(0, innerHeight - y - rect.height);
	root.style.setProperty(
		"--origin",
		`inset(${y}px ${Math.max(0, innerWidth - rect.right)}px ${bottom}px ${rect.left}px round 14px)`,
	);
	return rect.bottom > 0 && rect.top < innerHeight;
}

/** The card or case header of a project, when it is on screen. */
function findMorph(slug: string) {
	const shown = [
		...document.querySelectorAll<HTMLElement>(
			`[data-morph="${CSS.escape(slug)}"]`,
		),
	].filter((el) => {
		const rect = el.getBoundingClientRect();
		return rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight;
	});
	// An open preview covers the card it came from.
	return shown.find((el) => el.closest("[role=dialog]")) ?? shown[0];
}

/** A row in a list, with no box of its own. */
const isRow = (el?: HTMLElement) => !!el?.matches(".hp-row, tr");

/** The picture of a card: the first one showing at this screen size. */
const mediaOf = (el: HTMLElement) =>
	[
		...el.querySelectorAll<HTMLElement>(
			"[data-morph-media], .demo-wrap, .hp-mini",
		),
	].find((media) => media.getBoundingClientRect().width > 0);

/** Whether the title can move without crossing the picture: from the left of it,
 * or from below on a phone. */
function titleTravels(title: DOMRect, media?: DOMRect) {
	if (title.top < 0 || title.bottom > innerHeight) return false;
	if (!media) return true;
	return matchMedia("(max-width: 760px)").matches
		? title.top >= media.bottom - 1
		: title.right <= media.left;
}

/** The space a card takes on screen, as a clip for the whole page. Its corners are
 * square and tucked under the card: round ones cost the graphics card a 100 ms
 * shader the first time. A row is a line: nothing would cover the gap a taller
 * clip leaves on it. */
function clipOf(el: HTMLElement) {
	const { top, right, bottom, left, height } = el.getBoundingClientRect();
	const line = isRow(el) ? height / 2 - 8 : 0;
	const edges = [
		top + line,
		innerWidth - right,
		innerHeight - bottom + line,
		left,
	];
	return `inset(${edges.map((edge) => `${Math.max(0, edge) + 8}px`).join(" ")})`;
}

/** Where the title of a page ends up when its card folds from one box to another:
 * the picture of the page keeps its shape inside the box. */
function titlePath(card: DOMRect, title: DOMRect, box: DOMRect) {
	const wide = innerWidth > 760;
	const scale = Math.min(
		box.width / card.width,
		wide ? box.height / card.height : Number.POSITIVE_INFINITY,
	);
	const spare = wide ? (box.height - card.height * scale) / 2 : 0;
	const x = box.left + (title.left - card.left) * scale;
	const y = box.top + spare + (title.top - card.top) * scale;
	return [
		`translate(${title.left}px, ${title.top}px)`,
		`translate(${x}px, ${y}px) scale(${scale})`,
	];
}

const NAV =
	".flow-origin nav:has(.dock-mark), .flow-destination .project-navigation, .case-navigation";
const MARK = ".flow-origin .dock-mark svg";
const HOVERED_MARK =
	".portfolio-home:hover:not(:focus-visible) .portfolio-home-mark svg";
let bars: (HTMLElement | SVGElement)[] = [];
/** Names the menu and the monogram on screen, or lets them go. Set on each one:
 * a rule under an attribute of the page would restyle all of it every time. */
function nameBars(on: boolean) {
	for (const el of bars) el.style.viewTransitionName = "";
	bars = [];
	if (!on) return;
	const hovers = matchMedia("(hover: hover) and (pointer: fine)").matches;
	const names = {
		"flow-nav": NAV,
		"flow-mark": hovers ? `${MARK}, ${HOVERED_MARK}` : MARK,
	};
	for (const [name, selector] of Object.entries(names)) {
		const el = [
			...document.querySelectorAll<HTMLElement | SVGElement>(selector),
		].find((bar) => bar.getBoundingClientRect().width > 0);
		if (!el) continue;
		el.style.viewTransitionName = name;
		bars.push(el);
	}
}

let release: ReturnType<typeof setTimeout>;
/** Presses a card down, from the first touch until its page takes over. */
function press(card?: Element | null) {
	clearTimeout(release);
	for (const el of document.querySelectorAll("[data-pressed]"))
		if (el !== card) el.removeAttribute("data-pressed");
	card?.setAttribute("data-pressed", "");
}
function pressDown({ target, button }: PointerEvent) {
	const link = target instanceof Element && !button && target.closest("a");
	if (link) press(link.closest("[data-morph]"));
}
function pressUp({ type }: PointerEvent) {
	clearTimeout(release);
	release = setTimeout(() => press(), type === "pointerup" ? 250 : 0);
}

/** Wraps the letters tightly at any size, so both titles overlap exactly. The
 * margin gives back what the box loses, and nothing around it moves. */
function fitTitle(title: HTMLElement, on: boolean) {
	const { style } = title;
	style.width = style.lineHeight = style.marginBlock = "";
	if (!on) return;
	const { marginTop, marginBottom } = getComputedStyle(title);
	const height = title.getBoundingClientRect().height;
	style.width = "fit-content";
	style.lineHeight = "1";
	const spare = (height - title.getBoundingClientRect().height) / 2;
	style.marginBlock = `${Number.parseFloat(marginTop) + spare}px ${Number.parseFloat(marginBottom) + spare}px`;
}

/** How stretched a title is. It changes when the lines break elsewhere. */
function titleShape(el?: HTMLElement) {
	const title = el?.querySelector<HTMLElement>("[data-morph-title]");
	if (!title?.style.viewTransitionName) return 0;
	return title.offsetWidth / title.offsetHeight;
}

/** The row of the archive a project came from or goes back to, even out of sight.
 * It has no picture, so there is no card to turn into the top of the page. */
const inArchive = (slug: string) =>
	!!document.querySelector(`tr[data-morph="${CSS.escape(slug)}"]`);

/** Names the parts of a card so the browser carries them to the next page. */
function nameMorph(el: HTMLElement | undefined, on: boolean) {
	if (!el) return;
	const parts = {
		"case-card": el,
		"case-demo": mediaOf(el),
		"case-title": el.querySelector<HTMLElement>("[data-morph-title]"),
	};
	for (const [name, part] of Object.entries(parts)) {
		if (!part) continue;
		const seen =
			name !== "case-title" ||
			titleTravels(
				part.getBoundingClientRect(),
				mediaOf(el)?.getBoundingClientRect(),
			);
		part.style.viewTransitionName = on && seen ? name : "";
		if (name === "case-title") fitTitle(part, on && seen);
	}
}

export function PortfolioRoutes({
	initial,
	children,
}: {
	initial: Pages;
	children: ReactNode;
}) {
	const requested = useLocation();
	const navigationType = useNavigationType();
	const [display, setDisplay] = useState(requested);
	const [pages, setPages] = useState(initial);
	const { Home, Projects, Detail } = pages;
	const [list, setList] = useState("/projects");
	const path = pathOf(display.pathname);
	const positions = useRef({ home: 0, projects: 0 });
	const caseTops = useRef(new Map<string, number>());
	const homeEntry = useRef<string | null>(null);
	const handledAnchor = useRef<string | null>(null);
	const previous = useRef<HTMLElement | null>(null);
	const connected = useRef(false);
	const running = useRef<ViewTransition | null>(null);
	const named = useRef<HTMLElement | undefined>(undefined);
	/** Where the transition under way came from. */
	const origin = useRef({ path: "", key: "" });
	/** Set while a transition plays backwards: ends it at once. */
	const landing = useRef<((arrive?: boolean) => void) | null>(null);

	useLayoutEffect(() => {
		const original = history.scrollRestoration;
		history.scrollRestoration = "manual";
		return () => {
			history.scrollRestoration = original;
		};
	}, []);

	// The answer to a touch cannot wait for the browser to tell it from a scroll.
	useEffect(() => {
		document.addEventListener("pointerdown", pressDown);
		document.addEventListener("pointerup", pressUp);
		document.addEventListener("pointercancel", pressUp);
		return () => {
			document.removeEventListener("pointerdown", pressDown);
			document.removeEventListener("pointerup", pressUp);
			document.removeEventListener("pointercancel", pressUp);
		};
	}, []);

	// While the pictures of a transition cover the page, a click lands on them and is
	// lost. End the transition and hand it to what is under the pointer.
	useEffect(() => {
		function passOn({ target, clientX, clientY }: MouseEvent) {
			if (!running.current) return;
			// Chromium gives it to the root; Firefox, to what is behind the pictures.
			if (
				target instanceof Element &&
				target.closest("a, button, input, select, summary, label")
			)
				return;
			// A link back to where it came from turns it around instead.
			const wayBack =
				!landing.current &&
				[...document.querySelectorAll("a")].find((link) => {
					if (
						link.origin !== location.origin ||
						pathOf(plainPath(link.pathname)) !== origin.current.path
					)
						return false;
					const box = link.getBoundingClientRect();
					return (
						clientX >= box.left &&
						clientX <= box.right &&
						clientY >= box.top &&
						clientY <= box.bottom
					);
				});
			if (wayBack) {
				wayBack.click();
				return;
			}
			landing.current?.();
			running.current?.skipTransition();
			document
				.elementFromPoint(clientX, clientY)
				?.closest<HTMLElement>("a, button")
				?.click();
		}
		document.addEventListener("click", passOn);
		return () => document.removeEventListener("click", passOn);
	}, []);

	// Fetched while the visitor looks at the list, so the first card opens at once.
	useEffect(() => {
		if (Detail) return;
		const idle = window.requestIdleCallback ?? ((run) => setTimeout(run, 1500));
		const cancel = window.cancelIdleCallback ?? clearTimeout;
		const id = idle(
			() => void import("../pages/project-detail").catch(() => {}),
		);
		return () => cancel(id);
	}, [Detail]);

	useLayoutEffect(() => {
		if (requested === display) return;
		const next = pathOf(requested.pathname);
		let cancelled = false;
		const slug = caseAt(next);
		press(slug ? findMorph(slug) : null);
		function carry(el?: HTMLElement) {
			nameMorph(named.current, false);
			named.current = el;
			nameMorph(el, true);
		}
		async function prepare() {
			// Load the destination before taking a snapshot. A Suspense fallback would
			// otherwise become the entire incoming frame on a cold navigation.
			const updated = { ...pages };
			if (next === "/projects" && !Projects)
				updated.Projects = (await import("../pages/projects")).ProjectsPage;
			if (next === "/" && !Home)
				updated.Home = (await import("../pages/home")).Home;
			if (next.startsWith("/projects/") && !Detail)
				updated.Detail = (
					await import("../pages/project-detail")
				).ProjectDetail;
			if (cancelled) return;
			const opened = caseAt(next);
			const morphing = next === path ? null : (opened ?? caseAt(path));
			const isProject = (at: string) => at.startsWith("/projects/");
			// Projects without a case page still dissolve, with nothing to carry.
			const dissolving = next !== path && (isProject(next) || isProject(path));
			const forward = path === "/" && next === "/projects";
			const back = path === "/projects" && next === "/";
			const directReturn = back && !Home;
			if (path === "/" && next !== "/") {
				homeEntry.current = display.key;
				positions.current.home = window.scrollY;
				previous.current =
					document.activeElement instanceof HTMLAnchorElement
						? document.activeElement
						: document.querySelector<HTMLAnchorElement>(
								`.flow-origin a[href="${CSS.escape(localePath(next, i18n.language))}"]`,
							);
			}
			if (path === "/projects") positions.current.projects = window.scrollY;
			if (caseAt(path)) caseTops.current.set(display.key, window.scrollY);
			let caseTop =
				(navigationType === "POP" && caseTops.current.get(requested.key)) || 0;
			const projectsTop =
				forward && navigationType === "PUSH" ? 0 : positions.current.projects;
			function swap() {
				if (cancelled) return;
				press();
				if (directReturn && requested.hash)
					handledAnchor.current = requested.key;
				flushSync(() => {
					setPages(updated);
					setDisplay(requested);
					if (path === "/" || path === "/projects") setList(path);
				});
				if (isProject(next) && next !== path) {
					window.scrollTo({ top: caseTop, behavior: "instant" });
					document
						.querySelector<HTMLElement>(".case-navigation .portfolio-home")
						?.focus({ preventScroll: true });
				}
				if (next === "/projects" || next === "/") {
					const y = next === "/projects" ? projectsTop : positions.current.home;
					const restoring = next === "/" && requested.key === homeEntry.current;
					if (directReturn && requested.hash) {
						const anchor = document.getElementById(requested.hash.slice(1));
						anchor?.scrollIntoView({ behavior: "instant" });
						anchor?.focus({ preventScroll: true });
					} else if (
						!requested.hash ||
						next === "/projects" ||
						back ||
						restoring
					) {
						window.scrollTo({ top: y, behavior: "instant" });
					}
					// First time on this list: show the card of the project just left.
					if (caseAt(path) && !(next === "/" ? Home : Projects))
						[
							...document.querySelectorAll<HTMLElement>(
								`[data-morph="${CSS.escape(caseAt(path) ?? "")}"]`,
							),
						]
							.find((el) => el.getClientRects().length > 0)
							?.scrollIntoView({ block: "center", behavior: "instant" });
					if (forward)
						document
							.querySelector<HTMLElement>(".portfolio-home")
							?.focus({ preventScroll: true });
					if (next === "/projects" && caseAt(path))
						[
							...document.querySelectorAll<HTMLElement>(
								`a[href="${localePath(path, i18n.language)}"]`,
							),
						]
							.find((link) => link.getClientRects().length > 0)
							?.focus({ preventScroll: true });
					if (
						(back && !directReturn) ||
						restoring ||
						(next === "/" && caseAt(path) && previous.current)
					)
						(
							previous.current?.closest("a") ??
							document.getElementById("all-projects")
						)?.focus({ preventScroll: true });
				}
			}
			const flight = running.current;
			if (flight && landing.current && next === path) {
				// Changed their mind twice: on to the page that was opening.
				landing.current(false);
				turn(1);
				setDisplay(requested);
				return;
			}
			landing.current?.(false);
			const elapsed =
				flight && next === origin.current.path ? turn(-1) : undefined;
			if (flight && elapsed !== undefined) {
				const held = hold();
				caseTop = caseTops.current.get(origin.current.key) ?? 0;
				let frame = 0;
				const land = (arrive = true) => {
					cancelAnimationFrame(frame);
					landing.current = null;
					if (arrive) {
						// Once hidden, the picture of a card is no longer found.
						carry();
						swap();
						flight.skipTransition();
					}
					held.cancel();
				};
				landing.current = land;
				const end = performance.now() + elapsed;
				const step = () => {
					if (performance.now() >= end) land();
					else frame = requestAnimationFrame(step);
				};
				step();
				return;
			}
			carry();
			flight?.skipTransition();
			origin.current = { path, key: display.key };
			if (
				!(forward || back || dissolving) ||
				!document.startViewTransition ||
				matchMedia("(prefers-reduced-motion: reduce)").matches
			) {
				swap();
				return;
			}
			if (dissolving) {
				// Between two cases, the shared card is the next one, or, going back,
				// the one being left.
				let shared = morphing ?? "";
				let source = findMorph(shared);
				const left = caseAt(path);
				if (!source && left) {
					shared = left;
					source = findMorph(left);
				}
				// The page of a row of the archive opens out of it, and nothing travels.
				const bare = !(isProject(next) && isProject(path)) && inArchive(shared);
				if (!bare) carry(source);
				// The text of an open preview leaves with it: its title is far from where
				// the page has it, and would cross the rest.
				const preview = !!source?.closest("[role=dialog]");
				const shape = preview ? 0 : titleShape(source);
				const sameDemo = source && mediaOf(source)?.matches(".demo-wrap");
				delete root.dataset.box;
				delete root.dataset.swap;
				delete root.dataset.plain;
				delete root.dataset.fold;
				delete root.dataset.text;
				root.dataset.portfolioMotion = "case";
				nameBars(true);
				// The page opens out of the card, or folds back into it.
				const opening = shared === opened;
				let clip = source && opening ? clipOf(source) : "";
				const card = source?.getBoundingClientRect();
				const title = source
					?.querySelector("[data-morph-title]")
					?.getBoundingClientRect();
				let glide: string[] | undefined;
				const motion = document.startViewTransition(() => {
					// A newer navigation already named its own parts.
					if (cancelled) return;
					carry();
					swap();
					nameBars(true);
					const target = source && findMorph(shared);
					if (!bare) carry(target || undefined);
					// Broken into other lines, the title cannot turn into itself; and if it
					// stayed in the card on the first page, it stays on the second.
					if (!shape || Math.abs(titleShape(target) / shape - 1) > 0.35) {
						target
							?.querySelector<HTMLElement>("[data-morph-title]")
							?.style.removeProperty("view-transition-name");
						root.dataset.plain = preview ? "preview" : "";
					}
					if (source && target && (opening || !bare)) {
						root.dataset.fold = opening ? "out" : "in";
						if (!opening) {
							clip = clipOf(target);
							// A title that will not travel still leaves with its card.
							if (shape && "plain" in root.dataset && card && title)
								glide = titlePath(card, title, target.getBoundingClientRect());
						}
					} else clip = "";
					// A row has no box of its own, so none may show up around it.
					if (target && !isRow(source) && !isRow(target)) root.dataset.box = "";
					// The end of the card whose text is in sight, to uncover it from there.
					const words = target
						?.querySelector("[data-morph-title]")
						?.getBoundingClientRect();
					const picture = target && mediaOf(target)?.getBoundingClientRect();
					if (words && picture)
						root.dataset.text =
							words.top < picture.top && words.bottom > 0 ? "top" : "bottom";
					// Different pictures each keep their own proportions.
					if (
						source &&
						target &&
						!(sameDemo && mediaOf(target)?.matches(".demo-wrap"))
					)
						root.dataset.swap = "";
					// Showing a hidden page restarts its demos; land on the final state.
					// What follows the scroll or never ends is left alone.
					const shown = isProject(next) ? target : document.body;
					for (const animation of shown?.getAnimations({ subtree: true }) ?? [])
						if (
							animation.timeline === document.timeline &&
							animation.effect?.getComputedTiming().endTime !== Infinity
						)
							animation.finish();
				});
				running.current = motion;
				const moves: Animation[] = [];
				motion.ready
					.then(() => {
						if (!clip) return;
						const move = (keyframes: PropertyIndexedKeyframes, part: string) =>
							moves.push(
								root.animate(keyframes, {
									duration: 420,
									easing: "cubic-bezier(0.22, 1, 0.36, 1)",
									fill: "both",
									pseudoElement: `::view-transition-${part}`,
								}),
							);
						move(
							{ clipPath: opening ? [clip, "inset(0)"] : ["inset(0)", clip] },
							`${opening ? "new" : "old"}(root)`,
						);
						if (glide) move({ transform: glide }, "group(case-title)");
					})
					.catch(() => {});
				motion.finished.finally(() => {
					// They hold their last frame, and would reach the next transition too.
					for (const move of moves) move.cancel();
					if (running.current !== motion) return;
					nameBars(false);
					carry();
					running.current = null;
					delete root.dataset.portfolioMotion;
					delete root.dataset.box;
					delete root.dataset.swap;
					delete root.dataset.plain;
					delete root.dataset.fold;
					delete root.dataset.text;
				});
				return;
			}
			if (forward) connected.current = setOrigin();
			root.dataset.portfolioMotion = "b2";
			root.dataset.direction = forward ? "forward" : "back";
			root.toggleAttribute(
				"data-connect",
				connected.current &&
					projectsTop < 80 &&
					(!Projects || !!document.getElementById("tier-highlights")),
			);
			nameBars(true);
			const motion = document.startViewTransition(() => {
				if (cancelled) return;
				swap();
				nameBars(true);
			});
			running.current = motion;
			motion.finished.finally(() => {
				if (running.current !== motion) return;
				nameBars(false);
				running.current = null;
				delete root.dataset.portfolioMotion;
				delete root.dataset.direction;
				delete root.dataset.connect;
			});
		}
		void Promise.resolve()
			.then(prepare)
			.catch(() => {
				if (!cancelled) location.reload();
			});
		return () => {
			cancelled = true;
		};
	}, [requested, display, path, pages, Home, Projects, Detail, navigationType]);

	return (
		<ListContext value={list}>
			{Home && (
				<div className="flow-origin" hidden={path !== "/"}>
					<Home
						active={path === "/"}
						restore={
							display.key === homeEntry.current ||
							display.key === handledAnchor.current
						}
					/>
				</div>
			)}
			{Projects && (
				<div className="flow-destination" hidden={path !== "/projects"}>
					<Projects active={path === "/projects"} fromHome={!!Home} />
				</div>
			)}
			{path !== "/" && path !== "/projects" && (
				<div
					key={path}
					className={
						display.key === "default" || path.startsWith("/projects/")
							? undefined
							: "route-fade"
					}
				>
					<Routes location={display}>
						{Detail && <Route path="/projects/:slug" element={<Detail />} />}
						{children}
					</Routes>
				</div>
			)}
		</ListContext>
	);
}
