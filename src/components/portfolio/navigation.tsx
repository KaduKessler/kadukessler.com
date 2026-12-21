import {
	type ComponentType,
	type ReactNode,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { flushSync } from "react-dom";
import { Routes, useLocation, useNavigationType } from "react-router-dom";
import "./transition.css";

type Pages = {
	Home?: ComponentType<{ active?: boolean; restore?: boolean }>;
	Projects?: ComponentType<{ active?: boolean; fromHome?: boolean }>;
};
const pathOf = (path: string) => path.replace(/\/+$/, "") || "/";
const root = document.documentElement;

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
	const { Home, Projects } = pages;
	const path = pathOf(display.pathname);
	const positions = useRef({ home: 0, projects: 0 });
	const homeEntry = useRef<string | null>(null);
	const handledAnchor = useRef<string | null>(null);
	const previous = useRef<HTMLElement | null>(null);
	const connected = useRef(false);
	const running = useRef<ViewTransition | null>(null);

	useLayoutEffect(() => {
		const original = history.scrollRestoration;
		history.scrollRestoration = "manual";
		return () => {
			history.scrollRestoration = original;
		};
	}, []);

	useLayoutEffect(() => {
		if (requested === display) return;
		const next = pathOf(requested.pathname);
		let cancelled = false;
		async function prepare() {
			// Load the destination before taking a snapshot. A Suspense fallback would
			// otherwise become the entire incoming frame on a cold navigation.
			const updated = { ...pages };
			if (next === "/projects" && !Projects)
				updated.Projects = (await import("../pages/projects")).ProjectsPage;
			if (next === "/" && !Home)
				updated.Home = (await import("../pages/home")).Home;
			if (cancelled) return;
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
								`.flow-origin a[href="${CSS.escape(next)}"]`,
							);
			}
			if (path === "/projects") positions.current.projects = window.scrollY;
			const projectsTop =
				forward && navigationType === "PUSH" ? 0 : positions.current.projects;
			function swap() {
				if (cancelled) return;
				if (directReturn && requested.hash)
					handledAnchor.current = requested.key;
				flushSync(() => {
					setPages(updated);
					setDisplay(requested);
				});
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
					if (forward)
						document
							.querySelector<HTMLElement>(".portfolio-home")
							?.focus({ preventScroll: true });
					if ((back && !directReturn) || restoring)
						(
							previous.current?.closest("a") ??
							document.getElementById("all-projects")
						)?.focus({ preventScroll: true });
				}
			}
			running.current?.skipTransition();
			if (
				!(forward || back) ||
				!document.startViewTransition ||
				matchMedia("(prefers-reduced-motion: reduce)").matches
			) {
				swap();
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
			const motion = document.startViewTransition(swap);
			running.current = motion;
			motion.finished.finally(() => {
				if (running.current !== motion) return;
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
	}, [requested, display, path, pages, Home, Projects, navigationType]);

	return (
		<>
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
					className={display.key === "default" ? undefined : "route-fade"}
				>
					<Routes location={display}>{children}</Routes>
				</div>
			)}
		</>
	);
}
