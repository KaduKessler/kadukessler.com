import { ChevronDown } from "lucide-react";
import {
	type ReactNode,
	useEffect,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { BLOG_ENABLED } from "@/lib/flags";
import { scrollBehavior } from "@/lib/scroll";

import { useTouchHaptics } from "@/lib/use-touch-haptics";
import { cn } from "@/lib/utils";
import { Monogram } from "./monogram";

/**
 * CSS-only replacement for this file's framer-motion usage (layout
 * animation, layoutId shared-element pill, spring-physics hover tilt,
 * AnimatePresence mount/unmount). None of those have an exact CSS
 * equivalent — springs become cubic-bezier transitions, the layoutId
 * pill becomes a manually-measured sliding indicator, AnimatePresence's
 * exit-before-unmount becomes a delayed-unmount hook. Close visually,
 * not identical, in exchange for not shipping the motion vendor chunk
 * on every page (this nav is always mounted).
 */

type NavItem = {
	key: string;
	href: string;
	type: "section" | "route";
};

const allNavItems = [
	{ key: "projects", href: "#projects", type: "section" },
	{ key: "about", href: "#about", type: "section" },
	{ key: "experience", href: "#experience", type: "section" },
	{ key: "education", href: "#education", type: "section" },
	{ key: "stack", href: "#stack", type: "section" },
	{ key: "contact", href: "#contact", type: "section" },
	{ key: "blog", href: "/blog", type: "route" },
] as const satisfies ReadonlyArray<NavItem>;

const navItems = allNavItems.filter(
	(item) => item.key !== "blog" || BLOG_ENABLED,
);

const NAV_PICK = "nav:pick";
const RELEASE_EVENTS = [
	"wheel",
	"touchstart",
	"pointerdown",
	"keydown",
] as const;

/** Scrolls to a section and keeps it selected in the nav on the way. */
function goToSection(href: string) {
	const targetId = href.replace("#", "");
	window.dispatchEvent(new CustomEvent(NAV_PICK, { detail: targetId }));
	document
		.getElementById(targetId)
		?.scrollIntoView({ behavior: scrollBehavior() });
}

export function FloatingNav({
	refined = false,
	action,
}: {
	refined?: boolean;
	action?: ReactNode;
} = {}) {
	const [isMobile, setIsMobile] = useState(false);
	const [hasScrolled, setHasScrolled] = useState(false);
	const [current, setActiveSection] = useState("");
	const activeSection = current;

	useEffect(() => {
		const mql = window.matchMedia("(max-width: 768px)");
		const checkMobile = () => setIsMobile(mql.matches);
		checkMobile();
		mql.addEventListener("change", checkMobile);

		const sections = navItems.flatMap((item) => {
			if (item.type !== "section") return [];
			const section = document.getElementById(item.key);
			return section ? [section] : [];
		});
		// A section picked in the nav stays selected while the page scrolls
		// to it, so the indicator moves once instead of passing every
		// section on the way. Any input from the visitor releases it.
		let picked = "";
		const update = () => {
			setHasScrolled(window.scrollY > 100);
			if (picked) {
				setActiveSection(picked);
				return;
			}
			const atEnd =
				window.scrollY > 0 &&
				window.innerHeight + window.scrollY >=
					document.documentElement.scrollHeight - 2;
			const marker = Math.max(100, window.innerHeight * 0.2);
			let active = "";
			for (const section of sections) {
				if (section.getBoundingClientRect().top > marker) break;
				active = section.id;
			}
			setActiveSection(atEnd ? "contact" : active);
		};
		const pick = (event: Event) => {
			picked = (event as CustomEvent<string>).detail;
			update();
		};
		const release = () => {
			if (!picked) return;
			picked = "";
			update();
		};
		const observer = new ResizeObserver(update);
		observer.observe(document.body);
		update();
		window.addEventListener(NAV_PICK, pick);
		window.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		for (const type of RELEASE_EVENTS) {
			window.addEventListener(type, release, { passive: true });
		}
		return () => {
			mql.removeEventListener("change", checkMobile);
			window.removeEventListener(NAV_PICK, pick);
			window.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
			for (const type of RELEASE_EVENTS) {
				window.removeEventListener(type, release);
			}
			observer.disconnect();
		};
	}, []);

	if (isMobile) {
		return (
			<MobileNav
				action={action}
				refined={refined}
				activeSection={activeSection}
				hasScrolled={hasScrolled}
			/>
		);
	}

	return (
		<DesktopNav
			action={action}
			refined={refined}
			activeSection={activeSection}
			hasScrolled={hasScrolled}
		/>
	);
}

function DesktopNav({
	activeSection,
	hasScrolled,
	action,
	refined,
}: {
	refined: boolean;
	action?: ReactNode;
	activeSection: string;
	hasScrolled: boolean;
}) {
	const { t } = useTranslation();
	const { triggerTap } = useTouchHaptics();
	const listRef = useRef<HTMLUListElement>(null);
	const itemRefs = useRef<Map<string, HTMLLIElement>>(new Map());
	const [pill, setPill] = useState<{ left: number; width: number } | null>(
		null,
	);

	const handleScroll = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		e.preventDefault();
		triggerTap?.();
		goToSection(href);
	};

	useLayoutEffect(() => {
		const activeEl = itemRefs.current.get(activeSection);
		const listEl = listRef.current;
		if (!activeEl || !listEl) {
			setPill(null);
			return;
		}
		const measure = () => {
			const listBox = listEl.getBoundingClientRect();
			const itemBox = activeEl.getBoundingClientRect();
			setPill({ left: itemBox.left - listBox.left, width: itemBox.width });
		};
		measure();
		const size = new ResizeObserver(measure);
		size.observe(listEl);
		size.observe(activeEl);
		return () => size.disconnect();
	}, [activeSection]);

	return (
		<nav className="fixed top-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-background/60 p-1.5 px-3 backdrop-blur-md">
			{refined ? (
				<DockMark />
			) : (
				<div
					className="grid transition-[grid-template-columns] duration-300 ease-out"
					style={{
						gridTemplateColumns: hasScrolled ? "1fr" : "0fr",
					}}
				>
					<div className="flex items-center justify-center overflow-hidden">
						<button
							type="button"
							onClick={() => {
								triggerTap?.();
								window.scrollTo({ top: 0, behavior: scrollBehavior() });
							}}
							style={{
								transform: `scale(${hasScrolled ? 1 : 0.9}) rotate(${hasScrolled ? 0 : -45}deg)`,
								opacity: hasScrolled ? 1 : 0,
							}}
							className="group flex cursor-pointer items-center justify-center rounded-lg px-2 py-1.5 [transition:transform_0.25s_cubic-bezier(0.16,1,0.3,1),opacity_0.2s_ease-out,scale_0.16s_ease-out] hover:bg-muted active:scale-95"
							aria-label={t("common.backToTop")}
						>
							<img
								src="/images/kadu_logo_white.svg"
								alt=""
								width={20}
								height={20}
								className="hidden dark:block max-w-none "
								style={{ width: "20px", height: "20px" }}
							/>
							<img
								src="/images/kadu_logo.svg"
								alt=""
								width={20}
								height={20}
								className="block dark:hidden max-w-none "
								style={{ width: "20px", height: "20px" }}
							/>
						</button>
					</div>
				</div>
			)}

			{/* The indicator sits beside the list, not inside it: a list may
			    only hold list items. Both start at the same left edge, so the
			    offsets measured against the list still line up. */}
			<div className="relative isolate">
				<span
					aria-hidden="true"
					className="absolute inset-y-0 left-0 origin-left z-[-1] rounded-full bg-muted shadow-sm transition-[transform,opacity] duration-200 ease-out"
					style={{
						opacity: pill ? 1 : 0,
						width: 80,
						transform: pill
							? `translateX(${pill.left}px) scaleX(${pill.width / 80})`
							: "translateX(0) scaleX(.95)",
					}}
				/>
				<ul ref={listRef} className="flex items-center gap-1">
					{navItems.map((item) => {
						const isActive =
							item.type === "section" &&
							activeSection === item.href.replace("#", "");
						return (
							<li
								key={item.key}
								ref={(el) => {
									if (el) itemRefs.current.set(item.href.replace("#", ""), el);
									else itemRefs.current.delete(item.href.replace("#", ""));
								}}
								className="flex items-center"
							>
								{item.type === "section" ? (
									<a
										href={item.href}
										aria-current={isActive ? "location" : undefined}
										onClick={(e) => handleScroll(e, item.href)}
										className={cn(
											"relative rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors",
											isActive
												? "text-foreground"
												: "text-muted-foreground hover:bg-muted hover:text-foreground",
										)}
									>
										<LanguageReveal inline>
											{t(`nav.${item.key}`)}
										</LanguageReveal>
									</a>
								) : (
									<Link
										to={item.href}
										onClick={triggerTap}
										className="relative rounded-full px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
									>
										<LanguageReveal inline>
											{t(`nav.${item.key}`)}
										</LanguageReveal>
									</Link>
								)}
							</li>
						);
					})}
				</ul>
			</div>

			<div className="flex items-center gap-1 ml-1 pl-1 border-l border-border/40">
				{action}
				<LanguageToggle />
				<ThemeToggle effect="fade" />
			</div>
		</nav>
	);
}

function MobileNav({
	activeSection,
	hasScrolled,
	action,
	refined,
}: {
	refined: boolean;
	action?: ReactNode;
	activeSection: string;
	hasScrolled: boolean;
}) {
	const { t } = useTranslation();
	const { triggerTap } = useTouchHaptics();
	const [isOpen, setIsOpen] = useState(false);
	const toggleRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return;
			setIsOpen(false);
			toggleRef.current?.focus();
		};
		document.addEventListener("keydown", onKey);
		return () => {
			document.removeEventListener("keydown", onKey);
		};
	}, [isOpen]);

	const handleScroll = (
		e: React.MouseEvent<HTMLAnchorElement>,
		href: string,
	) => {
		e.preventDefault();
		triggerTap?.();
		setIsOpen(false);
		goToSection(href);
	};

	const activeItem = navItems.find(
		(item) =>
			item.type === "section" && item.href.replace("#", "") === activeSection,
	);

	const activeLabel = activeItem ? t(`nav.${activeItem.key}`) : t("nav.menu");

	return (
		<div className="pointer-events-none fixed top-6 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2 px-4 w-full max-w-[340px]">
			<nav className="pointer-events-auto flex w-full items-center justify-between rounded-full border border-border bg-background/60 p-1.5 px-4 backdrop-blur-md shadow-lg">
				<div className="flex flex-1 items-center min-w-0">
					{refined ? (
						<DockMark />
					) : (
						<div
							style={{ gridTemplateColumns: hasScrolled ? "1fr" : "0fr" }}
							className="grid shrink-0 transition-[grid-template-columns] duration-300 ease-out"
						>
							<div
								style={{ opacity: hasScrolled ? 1 : 0 }}
								className="flex items-center justify-center overflow-hidden pr-4 transition-opacity duration-200 ease-out"
							>
								<button
									type="button"
									onClick={() => {
										triggerTap?.();
										window.scrollTo({ top: 0, behavior: scrollBehavior() });
									}}
									className="flex items-center justify-center py-1 active:scale-95 transition-transform"
									aria-label={t("common.backToTop")}
								>
									<img
										src="/images/kadu_logo_white.svg"
										alt=""
										width={20}
										height={20}
										className="hidden h-5 w-auto dark:block"
									/>
									<img
										src="/images/kadu_logo.svg"
										alt=""
										width={20}
										height={20}
										className="block h-5 w-auto dark:hidden"
									/>
								</button>
							</div>
						</div>
					)}

					<button
						ref={toggleRef}
						type="button"
						onClick={() => {
							triggerTap?.();
							setIsOpen(!isOpen);
						}}
						aria-label={activeLabel}
						aria-expanded={isOpen}
						aria-controls="mobile-nav-menu"
						className="flex items-center gap-2 text-xs font-medium text-foreground/80 active:opacity-60 transition-opacity truncate"
					>
						<span className="grid min-w-0 text-left">
							{[
								"menu",
								...navItems
									.filter((item) => item.type === "section")
									.map((item) => item.key),
							].map((key) => {
								const visible = key === (activeItem?.key ?? "menu");
								return (
									<span
										key={key}
										aria-hidden={!visible}
										className="col-start-1 row-start-1 truncate transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none"
										style={{
											opacity: visible ? 1 : 0,
											transform: visible ? "translateY(0)" : "translateY(4px)",
										}}
									>
										{t(`nav.${key}`)}
									</span>
								);
							})}
						</span>
						<div
							style={{
								transform: `rotate(${isOpen ? 180 : 0}deg)`,
							}}
							className="shrink-0 [transition:transform_0.25s_ease-out]"
						>
							<ChevronDown className="size-3 text-muted-foreground" />
						</div>
					</button>
				</div>

				<div className="flex items-center gap-1 pl-2 shrink-0 border-l border-border/40 ml-2">
					{action}
					<LanguageToggle />
					<ThemeToggle effect="fade" />
				</div>
			</nav>

			<ul
				id="mobile-nav-menu"
				inert={!isOpen}
				data-open={isOpen || undefined}
				className="flex w-full flex-col gap-1 overflow-hidden rounded-2xl border border-border bg-background/80 p-1.5 backdrop-blur-md shadow-xl"
			>
				{navItems.map((item) => {
					const isActive =
						item.type === "section" &&
						activeSection === item.href.replace("#", "");
					return (
						<li key={item.key}>
							{item.type === "section" ? (
								<a
									href={item.href}
									onClick={(e) => handleScroll(e, item.href)}
									className={cn(
										"flex w-full items-center justify-center rounded-xl px-4 py-3 text-xs font-medium transition-[color,background-color,scale] active:scale-[0.98]",
										isActive
											? "bg-muted text-foreground"
											: "text-muted-foreground hover:bg-muted/50",
									)}
								>
									<LanguageReveal inline>{t(`nav.${item.key}`)}</LanguageReveal>
								</a>
							) : (
								<Link
									to={item.href}
									onClick={() => {
										triggerTap?.();
										setIsOpen(false);
									}}
									className="flex w-full items-center justify-center rounded-xl px-4 py-3 text-xs font-medium text-muted-foreground transition-[color,background-color,scale] hover:bg-muted/50 active:scale-[0.98]"
								>
									<LanguageReveal inline>{t(`nav.${item.key}`)}</LanguageReveal>
								</Link>
							)}
						</li>
					);
				})}
			</ul>
		</div>
	);
}

function DockMark() {
	const { t } = useTranslation();
	return (
		<button
			type="button"
			className="dock-mark"
			aria-label={t("common.backToTop")}
			onClick={() => window.scrollTo({ top: 0, behavior: scrollBehavior() })}
		>
			<Monogram />
		</button>
	);
}
