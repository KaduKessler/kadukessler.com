import {
	ArrowUpRight,
	BadgeCheck,
	BookOpen,
	ChevronDown,
	ExternalLink,
	Lock,
	RotateCcw,
	SquareArrowOutUpRight,
} from "lucide-react";
import {
	AnimatePresence,
	LayoutGroup,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
} from "motion/react";
import {
	createContext,
	useContext,
	useEffect,
	useId,
	useLayoutEffect,
	useRef,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ArchiveTable, accentStyle, ProjectThumbnail } from "./project-cards";
import { hasDemo, ProjectDemo } from "./project-demo";
import { ProjectQuickLook } from "./project-quick-look";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const layoutSpring = { type: "spring", duration: 0.35, bounce: 0 } as const;

/** The highlight shown large at the top: the client system in daily use. */
const LEAD_SLUG = "pdv-fiscal";

// Client work and tools built for a client go under "For clients".
const CLIENT_TYPES = [
	"Client project",
	"Projeto de cliente",
	"Tool",
	"Ferramenta",
];
const isClient = (p: ProjectMeta) => CLIENT_TYPES.includes(p.type);

const line = (p: ProjectMeta) => p.outcome ?? p.cardSummary ?? p.summary;
const yearOf = (p: ProjectMeta) => p.periodStart.slice(-4);

export type TierLink = { id: string; label: string; count: number };

/** Sorts projects into the page's tiers; the nav and the list share it. */
export function splitTiers(
	projects: ProjectMeta[],
	t: (key: string) => string,
) {
	const highlights = projects
		.filter((p) => p.highlight && !p.archived)
		.sort(
			(a, b) => Number(b.slug === LEAD_SLUG) - Number(a.slug === LEAD_SLUG),
		);
	const more = projects.filter((p) => !p.highlight && !p.archived);
	const archive = projects
		.filter((p) => p.archived)
		.sort((a, b) => yearOf(b).localeCompare(yearOf(a)));
	const groups = [
		{
			id: "tier-clients",
			label: t("projects.forClients"),
			items: more.filter(isClient),
		},
		{
			id: "tier-own",
			label: t("projects.onMyOwn"),
			items: more.filter((p) => !isClient(p)),
		},
	];
	const tiers: TierLink[] = [
		{
			id: "tier-highlights",
			label: t("projects.highlights"),
			count: highlights.length,
		},
		...groups.map((g) => ({ id: g.id, label: g.label, count: g.items.length })),
		{
			id: "tier-archive",
			label: t("projects.archive"),
			count: archive.length,
		},
	].filter((tier) => tier.count > 0);
	return { highlights, groups, archive, tiers };
}

/* ------------------------------------------------------------------ */
/* Tier nav                                                            */
/* ------------------------------------------------------------------ */

/** Jump links, one per tier, lit while its section is on screen. */
export function TierNav({
	tiers,
	className,
}: {
	tiers: TierLink[];
	className?: string;
}) {
	const { t } = useTranslation();
	const reduce = useReducedMotion();
	const ref = useRef<HTMLElement>(null);
	const [active, setActive] = useState(tiers[0]?.id);
	// Fades the right edge while more pills hide past it.
	const [clipped, setClipped] = useState(false);
	const key = tiers.map((tier) => tier.id).join();

	useEffect(() => {
		const sections = key
			.split(",")
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(entry.target.id);
				}
			},
			// A thin band a third of the way down decides the current tier.
			{ rootMargin: "-30% 0px -65% 0px" },
		);
		for (const section of sections) observer.observe(section);
		return () => observer.disconnect();
	}, [key]);

	useEffect(() => {
		const nav = ref.current;
		if (!nav) return;
		const update = () =>
			setClipped(nav.scrollLeft + nav.clientWidth < nav.scrollWidth - 1);
		update();
		const observer = new ResizeObserver(update);
		observer.observe(nav);
		nav.addEventListener("scroll", update, { passive: true });
		return () => {
			observer.disconnect();
			nav.removeEventListener("scroll", update);
		};
	}, []);

	if (tiers.length < 2) return null;
	// A search can drop the tier that was lit; fall back to the first one.
	const current = tiers.some((tier) => tier.id === active)
		? active
		: tiers[0]?.id;
	return (
		<nav
			ref={ref}
			aria-label={t("projects.sections")}
			className={cn(
				"flex min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:none]",
				clipped &&
					"[mask-image:linear-gradient(to_right,black_calc(100%-2.5rem),transparent)]",
				className,
			)}
		>
			{tiers.map((tier) => (
				<button
					key={tier.id}
					type="button"
					aria-current={current === tier.id ? "true" : undefined}
					onClick={() =>
						document.getElementById(tier.id)?.scrollIntoView({
							behavior: reduce ? "auto" : "smooth",
							block: "start",
						})
					}
					className={cn(
						"relative cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-200",
						current === tier.id
							? "text-foreground"
							: "text-muted-foreground hover:text-foreground",
					)}
				>
					{current === tier.id && (
						<motion.span
							layoutId="tier-pill"
							transition={reduce ? { duration: 0 } : layoutSpring}
							className="absolute inset-0 -z-10 rounded-full bg-muted"
						/>
					)}
					{tier.label}
					<span className="ml-1.5 font-mono text-[10px] text-muted-foreground">
						{tier.count}
					</span>
				</button>
			))}
		</nav>
	);
}

/* ------------------------------------------------------------------ */
/* Layout pieces                                                       */
/* ------------------------------------------------------------------ */

/** Grid cell that fades out when a search drops it and slides to its new
 *  place when the grid reflows. Not animated on first render, so the
 *  prerendered page shows every card. */
function Cell({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	const reduce = useReducedMotion();
	return (
		<motion.div
			layout={!reduce}
			initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
			animate={{ opacity: 1, scale: 1 }}
			exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
			transition={{
				layout: layoutSpring,
				opacity: { duration: 0.2, ease: EASE_OUT },
				scale: { duration: 0.2, ease: EASE_OUT },
			}}
			className={cn("h-full", className)}
		>
			{children}
		</motion.div>
	);
}

function Tier({
	id,
	title,
	children,
}: {
	id: string;
	title: string;
	children: React.ReactNode;
}) {
	const reduce = useReducedMotion();
	return (
		<motion.section
			id={id}
			aria-labelledby={`${id}-title`}
			layout={reduce ? false : "position"}
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.2, ease: EASE_OUT, layout: layoutSpring }}
			className="flex scroll-mt-20 flex-col gap-4"
		>
			<h2
				id={`${id}-title`}
				className="text-sm font-medium text-muted-foreground"
			>
				{title}
			</h2>
			{children}
		</motion.section>
	);
}

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

// One hover for every card: the border takes the project accent and the
// arrow nudges toward the corner. Colour and a 2px move only.
const cardHover =
	"transition-[border-color,background-color] duration-200 ease-[var(--ease-out)] hover:border-[color-mix(in_oklab,var(--card-accent,var(--muted-foreground))_45%,transparent)] hover:bg-muted/20";

/** Opens the quick look for a card; set by TieredProjects. */
const QuickLookContext = createContext<
	(slug: string, trigger: HTMLElement) => void
>(() => {});

/** Plain clicks open the quick look; modified clicks (new tab, etc.) still
 *  follow the link to the case page. */
function useQuickLookClick(slug: string) {
	const open = useContext(QuickLookContext);
	return (e: React.MouseEvent) => {
		if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
			return;
		e.preventDefault();
		open(slug, e.currentTarget as HTMLElement);
	};
}

/** Replays a card's demo when a mouse comes back to it. A short cooldown keeps
 *  a cursor resting on the edge from restarting it. */
function useHoverReplay() {
	const reduce = useReducedMotion();
	const [play, setPlay] = useState(0);
	const last = useRef(Number.NEGATIVE_INFINITY);
	const onPointerEnter = (e: React.PointerEvent) => {
		// A page changing under a still mouse is not someone pointing at it.
		if (reduce || e.pointerType !== "mouse" || !(e.movementX || e.movementY))
			return;
		const now = performance.now();
		if (now - last.current < 2500) return;
		last.current = now;
		setPlay((n) => n + 1);
	};
	return { play, replay: () => setPlay((n) => n + 1), onPointerEnter };
}

function CardArrow() {
	return (
		<ArrowUpRight
			aria-hidden
			className="size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transform-none"
		/>
	);
}

function ProductionDot() {
	const { t } = useTranslation();
	return (
		<span
			role="img"
			aria-label={t("projects.inProduction")}
			title={t("projects.inProduction")}
			className="size-1.5 shrink-0 rounded-full bg-emerald-500"
		/>
	);
}

function CaseStudyMark() {
	const { t } = useTranslation();
	return (
		<span className="inline-flex shrink-0 items-center gap-1">
			<BookOpen aria-hidden className="size-3" />
			{t("projects.caseStudy")}
		</span>
	);
}

/** The single strongest piece of evidence a highlight can show: the proof,
 *  else a public link, else that the code is private. */
function Evidence({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();
	const link = project.demo
		? {
				href: project.demo,
				icon: SquareArrowOutUpRight,
				label: t("projects.viewLive"),
			}
		: project.repo
			? {
					href: project.repo,
					icon: ExternalLink,
					label: t("projects.viewRepo"),
				}
			: null;
	if (project.proof)
		return (
			<span className="flex min-w-0 items-start gap-1">
				<BadgeCheck aria-hidden className="mt-px size-3 shrink-0" />
				<span>{project.proof}</span>
			</span>
		);
	if (link)
		return (
			<a
				href={link.href}
				target="_blank"
				rel="noopener noreferrer"
				className="relative z-20 inline-flex items-center gap-1 hover:text-foreground hover:underline"
			>
				<link.icon aria-hidden className="size-3" />
				{link.label}
			</a>
		);
	if (project.status === "private")
		return (
			<span className="inline-flex items-center gap-1">
				<Lock aria-hidden className="size-3" />
				{t("projects.privateBadge")}
			</span>
		);
	return null;
}

/** Highlight: live demo, then fixed slots (title, type and year, outcome,
 *  evidence) so every card carries the same amount of information. Every
 *  highlight has a full case page, so they carry no case study mark. The demo
 *  plays once in view and again when a mouse comes back; a click opens the
 *  quick look. */
function HighlightCard({
	project,
	lead = false,
}: {
	project: ProjectMeta;
	lead?: boolean;
}) {
	const { t } = useTranslation();
	const reduce = useReducedMotion();
	const { play, replay, onPointerEnter } = useHoverReplay();
	const onClick = useQuickLookClick(project.slug);
	const demo = hasDemo(project.slug);
	return (
		<article
			style={accentStyle(project)}
			onPointerEnter={onPointerEnter}
			className={cn(
				"group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card",
				cardHover,
				lead && "sm:grid sm:grid-cols-[3fr_2fr]",
			)}
		>
			<Link
				to={`/projects/${project.slug}`}
				onClick={onClick}
				aria-haspopup="dialog"
				className="absolute inset-0 z-10 rounded-xl"
				aria-label={`${project.title}: ${t("projects.quickLook")}`}
			/>
			<div>
				{demo ? (
					<ProjectDemo slug={project.slug} play={play} />
				) : (
					<ProjectThumbnail project={project} aspectClassName="aspect-video" />
				)}
			</div>
			<div
				className={cn(
					"flex flex-1 flex-col gap-3 p-4",
					lead && "sm:justify-center sm:p-6",
				)}
			>
				<div className="flex flex-col gap-0.5">
					<div className="flex items-center gap-2">
						<h3 className="truncate text-[15px] font-semibold">
							{project.title}
						</h3>
						{project.inProduction && <ProductionDot />}
						<span className="ml-auto">
							<CardArrow />
						</span>
					</div>
					<span className="truncate font-mono text-[11px] text-muted-foreground">
						{`${project.type} · ${yearOf(project)}`}
					</span>
				</div>
				<p
					className={cn(
						"leading-relaxed text-foreground/85",
						lead ? "text-base sm:text-lg" : "line-clamp-3 flex-1 text-sm",
					)}
				>
					{line(project)}
				</p>
				<div className="flex min-h-9 items-center justify-between gap-3 border-t border-border/60 pt-2 text-[11px] text-muted-foreground">
					<Evidence project={project} />
					{demo && !reduce && (
						<button
							type="button"
							className="relative z-20 -mr-2 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground/80 transition-colors hover:text-foreground"
							aria-label={`${t("hero.replay")} ${project.title}`}
							onClick={replay}
						>
							<RotateCcw aria-hidden size={13} />
						</button>
					)}
				</div>
			</div>
		</article>
	);
}

/** Card for the projects outside the highlights: its demo, title, outcome,
 *  and type and year. A click opens the quick look. */
function CompactCard({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();
	const { play, onPointerEnter } = useHoverReplay();
	const onClick = useQuickLookClick(project.slug);
	return (
		<Link
			to={`/projects/${project.slug}`}
			onClick={onClick}
			onPointerEnter={onPointerEnter}
			aria-haspopup="dialog"
			aria-label={`${project.title}: ${t("projects.quickLook")}`}
			style={accentStyle(project)}
			className={cn(
				"group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card",
				cardHover,
			)}
		>
			{hasDemo(project.slug) ? (
				<ProjectDemo slug={project.slug} play={play} />
			) : (
				<ProjectThumbnail project={project} aspectClassName="aspect-video" />
			)}
			<span className="flex flex-1 flex-col gap-1.5 p-3.5">
				<span className="flex items-center gap-2">
					<span className="truncate text-sm font-semibold">
						{project.title}
					</span>
					{project.inProduction && <ProductionDot />}
					<span className="ml-auto">
						<CardArrow />
					</span>
				</span>
				<span className="line-clamp-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">
					{line(project)}
				</span>
				<span className="flex items-center justify-between gap-2 pt-1 text-[11px] text-muted-foreground">
					<span className="truncate">{`${project.type} · ${yearOf(project)}`}</span>
					{project.caseStudy && <CaseStudyMark />}
				</span>
			</span>
		</Link>
	);
}

/* ------------------------------------------------------------------ */
/* Archive                                                             */
/* ------------------------------------------------------------------ */

/** Archive table with a cover preview that follows a mouse over the rows. */
function PreviewTable({
	projects,
	active,
}: {
	projects: ProjectMeta[];
	active: boolean;
}) {
	const reduce = useReducedMotion();
	const [slug, setSlug] = useState<string | null>(null);
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const sx = useSpring(x, { stiffness: 500, damping: 40 });
	const sy = useSpring(y, { stiffness: 500, damping: 40 });
	const project = active ? projects.find((p) => p.slug === slug) : undefined;
	useEffect(() => {
		if (!active) setSlug(null);
	}, [active]);
	return (
		<div
			onPointerMove={(e) => {
				if (e.pointerType !== "mouse") return;
				const row = (e.target as HTMLElement).closest<HTMLElement>(
					"tr[data-slug]",
				);
				const next = row?.dataset.slug ?? null;
				const gap = 18;
				const width = 224;
				const height = 128;
				const left = Math.max(
					8,
					e.clientX + gap + width <= innerWidth - 8
						? e.clientX + gap
						: e.clientX - gap - width,
				);
				const top = Math.max(
					8,
					e.clientY + gap + height <= innerHeight - 8
						? e.clientY + gap
						: e.clientY - gap - height,
				);
				x.set(left);
				y.set(top);
				// Opening: start at the cursor instead of springing in from 0,0.
				if (next && !slug) {
					sx.jump(left);
					sy.jump(top);
				}
				setSlug(next);
			}}
			onPointerLeave={() => setSlug(null)}
		>
			<ArchiveTable projects={projects} />
			<AnimatePresence>
				{project && (
					<motion.div
						key="preview"
						aria-hidden
						style={reduce ? { x, y } : { x: sx, y: sy }}
						initial={{ opacity: 0, scale: 0.96 }}
						animate={{ opacity: 1, scale: 1 }}
						exit={{ opacity: 0, scale: 0.96 }}
						transition={{ duration: 0.15, ease: EASE_OUT }}
						className="row-preview pointer-events-none fixed top-0 left-0 z-40 w-56 overflow-hidden rounded-lg border border-border bg-card shadow-xl"
					>
						<ProjectThumbnail
							key={project.slug}
							project={project}
							aspectClassName="aspect-video"
						/>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}

/** Collapsed by default; a search that matches archived projects opens it. */
function Archive({
	projects,
	searching,
}: {
	projects: ProjectMeta[];
	searching: boolean;
}) {
	const { t } = useTranslation();
	const [opened, setOpened] = useState(false);
	const [searchClosed, setSearchClosed] = useState(false);
	const open = searching ? !searchClosed : opened;
	useEffect(() => {
		if (!searching) setSearchClosed(false);
	}, [searching]);
	const id = useId();
	const trigger = useRef<HTMLButtonElement>(null);
	const region = useRef<HTMLDivElement>(null);
	const tableContent = useRef<HTMLDivElement>(null);
	const [contentHeight, setContentHeight] = useState<number>();
	useLayoutEffect(() => {
		const content = tableContent.current;
		if (!content) return;
		// Behind a project page the list has no height, and the return needs the last one.
		const measure = () => {
			if (content.offsetHeight) setContentHeight(content.offsetHeight);
		};
		measure();
		const resize = new ResizeObserver(measure);
		resize.observe(content);
		return () => resize.disconnect();
	}, []);
	const framePending = useRef(false);
	const framing = useRef(false);
	const frameArchive = () => {
		if (
			!framePending.current ||
			!region.current ||
			trigger.current?.getAttribute("aria-expanded") !== "true"
		)
			return;
		framePending.current = false;
		const inset =
			(document.querySelector(".project-navigation")?.getBoundingClientRect()
				.bottom ?? 52) + 12;
		const overflow =
			region.current.getBoundingClientRect().bottom - innerHeight + 12;
		const heading = trigger.current.closest("section") ?? trigger.current;
		const available = heading.getBoundingClientRect().top - inset;
		const distance = Math.min(overflow, available);
		if (distance <= 0) return;
		const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		framing.current = !reduced;
		window.scrollBy({
			top: distance,
			behavior: reduced ? "instant" : "smooth",
		});
	};
	useEffect(() => {
		if (!open) return;
		const cancel = () => {
			framePending.current = false;
			framing.current = false;
		};
		const endScroll = () => {
			framing.current = false;
		};
		window.addEventListener("wheel", cancel, { passive: true });
		window.addEventListener("touchmove", cancel, { passive: true });
		window.addEventListener("scrollend", endScroll);
		return () => {
			window.removeEventListener("wheel", cancel);
			window.removeEventListener("touchmove", cancel);
			window.removeEventListener("scrollend", endScroll);
		};
	}, [open]);
	const close = () => {
		framePending.current = false;
		if (framing.current) {
			window.scrollTo({ top: window.scrollY, behavior: "instant" });
			framing.current = false;
		}
		if (region.current?.contains(document.activeElement))
			trigger.current?.focus();
		if (searching) setSearchClosed(true);
		else setOpened(false);
	};
	return (
		<fieldset
			aria-labelledby="tier-archive-title"
			className="flex min-w-0 flex-col"
			onKeyDown={(event) => {
				if (!open || event.key !== "Escape") return;
				event.preventDefault();
				close();
			}}
		>
			<button
				ref={trigger}
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={() => {
					if (open) close();
					else {
						framePending.current = true;
						if (searching) setSearchClosed(false);
						else setOpened(true);
						if (matchMedia("(prefers-reduced-motion: reduce)").matches)
							requestAnimationFrame(frameArchive);
					}
				}}
				className="flex min-h-12 cursor-pointer items-center justify-between rounded-xl border border-dashed border-border px-4 text-sm text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:text-foreground"
			>
				{open
					? t("projects.hideArchive")
					: t("projects.showArchive", { count: projects.length })}
				<ChevronDown
					className={cn(
						"size-4 transition-transform duration-200 motion-reduce:transition-none",
						open && "rotate-180",
					)}
				/>
			</button>
			<div
				id={id}
				ref={region}
				inert={!open}
				style={{ height: open ? (contentHeight ?? "auto") : 0 }}
				onTransitionEnd={(event) => {
					if (
						event.target === event.currentTarget &&
						event.propertyName === "height"
					)
						frameArchive();
				}}
				className={cn(
					"overflow-hidden transition-[height,opacity] duration-[250ms] ease-out motion-reduce:transition-none",
					open ? "opacity-100" : "opacity-0",
				)}
			>
				<div ref={tableContent} className="pt-3">
					<PreviewTable projects={projects} active={open} />
				</div>
			</div>
		</fieldset>
	);
}

/* ------------------------------------------------------------------ */

/** The projects page list: highlights, other work split by who it was for,
 *  and a collapsed archive. */
export function TieredProjects({
	projects,
	searching,
}: {
	projects: ProjectMeta[];
	searching: boolean;
}) {
	const { t } = useTranslation();
	const { highlights, groups, archive } = splitTiers(projects, t);
	const [quickLook, setQuickLook] = useState<string | null>(null);
	const [trigger, setTrigger] = useState<HTMLElement | null>(null);
	const openQuickLook = (slug: string, from: HTMLElement) => {
		setTrigger(from);
		setQuickLook(slug);
	};
	// The quick look steps through the cards in the order they appear.
	const ordered = [...highlights, ...groups.flatMap((g) => g.items)];
	return (
		<QuickLookContext.Provider value={openQuickLook}>
			<ProjectQuickLook
				projects={ordered}
				slug={quickLook}
				onSlugChange={setQuickLook}
				returnFocus={trigger}
			/>
			<LayoutGroup>
				<div className="flex flex-col gap-12">
					<AnimatePresence initial={false} mode="popLayout">
						{highlights.length > 0 && (
							<Tier
								key="tier-highlights"
								id="tier-highlights"
								title={t("projects.highlights")}
							>
								<div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
									<AnimatePresence initial={false} mode="popLayout">
										{highlights.map((project, i) => {
											const lead = i === 0 && project.slug === LEAD_SLUG;
											return (
												<Cell
													key={project.slug}
													className={lead ? "sm:col-span-3" : undefined}
												>
													<HighlightCard project={project} lead={lead} />
												</Cell>
											);
										})}
									</AnimatePresence>
								</div>
							</Tier>
						)}
						{groups.map(
							(group) =>
								group.items.length > 0 && (
									<Tier key={group.id} id={group.id} title={group.label}>
										<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
											<AnimatePresence initial={false} mode="popLayout">
												{group.items.map((project) => (
													<Cell key={project.slug}>
														<CompactCard project={project} />
													</Cell>
												))}
											</AnimatePresence>
										</div>
									</Tier>
								),
						)}
						{archive.length > 0 && (
							<Tier
								key="tier-archive"
								id="tier-archive"
								title={t("projects.archive")}
							>
								<Archive projects={archive} searching={searching} />
							</Tier>
						)}
					</AnimatePresence>
				</div>
			</LayoutGroup>
		</QuickLookContext.Provider>
	);
}
