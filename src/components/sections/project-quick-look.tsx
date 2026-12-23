import {
	ArrowRight,
	BadgeCheck,
	ChevronLeft,
	ChevronRight,
	ExternalLink,
	SquareArrowOutUpRight,
	X,
} from "lucide-react";
import {
	AnimatePresence,
	animate,
	motion,
	useDragControls,
	useMotionValue,
	useTransform,
	type Variants,
} from "motion/react";
import { Dialog } from "radix-ui";
import {
	type ComponentType,
	useLayoutEffect,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { accentStyle, formatPeriod, ProjectThumbnail } from "./project-cards";
import { hasDemo, ProjectDemo } from "./project-demo";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const SHEET_MEDIA = "(width < 640px)";
const REST = { opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1 };
const SHEET_SPRING = { type: "spring", stiffness: 500, damping: 40 } as const;

function subscribeToSheetSize(update: () => void) {
	const media = matchMedia(SHEET_MEDIA);
	media.addEventListener("change", update);
	return () => media.removeEventListener("change", update);
}

function cardOrigin(trigger: HTMLElement | null, panel: HTMLElement | null) {
	const card = trigger?.getBoundingClientRect();
	if (!card || !trigger?.isConnected) return null;
	const left = Math.max(0, card.left);
	const top = Math.max(0, card.top);
	const right = Math.min(innerWidth, card.right);
	const bottom = Math.min(innerHeight, card.bottom);
	if (right <= left || bottom <= top) return null;
	return {
		x: (left + right - innerWidth) / 2,
		y: (top + bottom - innerHeight) / 2,
		scaleX: (right - left) / (panel?.offsetWidth ?? Math.min(innerWidth, 672)),
		scaleY:
			(bottom - top) /
			(panel?.offsetHeight ?? Math.min(innerHeight * 0.88, 820)),
	};
}

function Body({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();
	return (
		<>
			<div className="overflow-hidden border-b border-border">
				{hasDemo(project.slug) ? (
					<ProjectDemo slug={project.slug} play={0} />
				) : (
					<ProjectThumbnail project={project} aspectClassName="aspect-video" />
				)}
			</div>
			<div className="flex flex-col gap-6 p-5 sm:p-7">
				<div className="flex flex-col gap-2">
					<span className="font-mono text-[11px] text-muted-foreground">
						{`${project.type} · ${formatPeriod(project, t("projects.present"))}`}
					</span>
					<Dialog.Title className="text-2xl font-semibold tracking-[-0.03em]">
						{project.title}
					</Dialog.Title>
					<Dialog.Description className="text-base leading-relaxed text-foreground/85">
						{project.outcome ?? project.summary}
					</Dialog.Description>
					{project.proof && (
						<p className="flex items-start gap-1.5 text-sm text-muted-foreground">
							<BadgeCheck aria-hidden className="mt-0.5 size-3.5 shrink-0" />
							{project.proof}
						</p>
					)}
				</div>

				{project.delivers.length > 0 && (
					<div className="flex flex-col gap-2.5">
						<h3 className="text-sm font-medium text-muted-foreground">
							{t("projects.delivers")}
						</h3>
						<ul className="flex flex-col gap-2 text-sm leading-relaxed text-foreground/85">
							{project.delivers.map((point) => (
								<li key={point} className="flex gap-2.5">
									<span
										aria-hidden
										className="mt-2 size-1 shrink-0 rounded-full bg-[var(--card-accent,var(--muted-foreground))]"
									/>
									<span className="line-clamp-3">{point}</span>
								</li>
							))}
						</ul>
					</div>
				)}

				{project.shots.length > 0 && (
					<div className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:thin] sm:-mx-7 sm:px-7">
						{project.shots.map((shot) => (
							<figure
								key={shot.src}
								className="w-[78%] shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-muted sm:w-[60%]"
							>
								<img
									src={shot.src}
									alt={shot.alt}
									loading="lazy"
									className="aspect-video w-full object-cover object-top"
								/>
							</figure>
						))}
					</div>
				)}

				<div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-5">
					<Link
						to={`/projects/${project.slug}`}
						className="group inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
					>
						{t("projects.openCase")}
						<ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none" />
					</Link>
					{project.demo && (
						<a
							href={project.demo}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
						>
							<SquareArrowOutUpRight className="size-3.5" />
							{t("projects.viewLive")}
						</a>
					)}
					{project.repo && (
						<a
							href={project.repo}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
						>
							<ExternalLink className="size-3.5" />
							{t("projects.viewRepo")}
						</a>
					)}
				</div>
			</div>
		</>
	);
}

/** In-place preview of a project: bigger demo, the outcome, what it delivers,
 *  screenshots and the way into the full case. Arrows step through the
 *  projects in page order. */
export function ProjectQuickLook({
	projects,
	slug,
	onSlugChange,
	returnFocus,
	Content = Body,
	Footer,
}: {
	Content?: ComponentType<{ project: ProjectMeta }>;
	Footer?: ComponentType<{ project: ProjectMeta }>;
	projects: ProjectMeta[];
	slug: string | null;
	onSlugChange: (slug: string | null) => void;
	/** The card that opened the quick look. */
	returnFocus: HTMLElement | null;
}) {
	const { t } = useTranslation();
	const reduce = usePrefersReducedMotion();
	const sheet = useSyncExternalStore(
		subscribeToSheetSize,
		() => matchMedia(SHEET_MEDIA).matches,
		() => false,
	);
	const drag = useDragControls();
	const sheetY = useMotionValue(0);
	const index = projects.findIndex((p) => p.slug === slug);
	const project = index === -1 ? null : projects[index];
	// Set while the panel animates out, so its last key handler stays inert.
	const closing = useRef(false);
	const panel = useRef<HTMLDivElement>(null);
	const viewport = useRef<HTMLDivElement>(null);
	const previousButton = useRef<HTMLButtonElement>(null);
	const nextButton = useRef<HTMLButtonElement>(null);
	const focusAfterStep = useRef<HTMLButtonElement | null>(null);
	const [stepDirection, setStepDirection] = useState<1 | -1 | null>(null);
	const canGoBack = index > 0;
	const canGoForward = index >= 0 && index < projects.length - 1;
	const customPreview = Content !== Body;
	const isOpen = project !== null;
	const releaseVelocity = useRef<number | null>(null);
	const sheetHeight = () => panel.current?.offsetHeight ?? innerHeight * 0.92;
	const backdropOpacity = useTransform(sheetY, (y) =>
		Math.max(0, Math.min(1, 1 - y / sheetHeight())),
	);
	const animatedSheet = sheet && !reduce;
	const close = () => {
		closing.current = true;
		setStepDirection(null);
		onSlugChange(null);
	};
	const collapsed = () => {
		if (reduce) return { ...REST, opacity: 0 };
		if (sheet) return { ...REST, y: sheetHeight() };
		return {
			...REST,
			opacity: 0,
			...(customPreview ? cardOrigin(returnFocus, panel.current) : null),
		};
	};
	const variants: Variants = {
		enter: collapsed,
		open: REST,
		exit: () => ({
			...collapsed(),
			...(animatedSheet && releaseVelocity.current !== null
				? { transition: { ...SHEET_SPRING, velocity: releaseVelocity.current } }
				: {}),
		}),
	};
	useLayoutEffect(() => {
		if (!isOpen) return;
		// Reopening during exit reuses the portal, so Radix will not autofocus it again.
		if (closing.current)
			panel.current?.querySelector("button")?.focus({ preventScroll: true });
		closing.current = false;
		releaseVelocity.current = null;
	}, [isOpen]);
	useLayoutEffect(() => {
		if (slug && viewport.current) viewport.current.scrollTop = 0;
		focusAfterStep.current?.focus({ preventScroll: true });
		focusAfterStep.current = null;
	}, [slug]);
	const step = (direction: 1 | -1) => {
		if (closing.current || (direction === -1 ? !canGoBack : !canGoForward))
			return;
		const nextIndex = index + direction;
		if (nextIndex === 0 && document.activeElement === previousButton.current)
			focusAfterStep.current = nextButton.current;
		if (
			nextIndex === projects.length - 1 &&
			document.activeElement === nextButton.current
		)
			focusAfterStep.current = previousButton.current;
		setStepDirection(direction);
		onSlugChange(projects[nextIndex].slug);
	};

	return (
		<Dialog.Root
			open={project !== null}
			onOpenChange={(open) => {
				if (!open) close();
			}}
		>
			<AnimatePresence>
				{project && (
					<Dialog.Portal forceMount>
						<Dialog.Overlay asChild forceMount>
							<motion.div
								initial={animatedSheet ? false : { opacity: 0 }}
								animate={animatedSheet ? undefined : { opacity: 1 }}
								exit={animatedSheet ? undefined : { opacity: 0 }}
								style={animatedSheet ? { opacity: backdropOpacity } : undefined}
								transition={{ duration: reduce ? 0 : 0.2, ease: EASE_OUT }}
								data-preview-overlay=""
								className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm"
							/>
						</Dialog.Overlay>
						<Dialog.Content
							asChild
							forceMount
							onInteractOutside={(event) => {
								// Radix can deliver the original outside pointer event after the card click has reopened this dialog.
								if (
									closing.current ||
									(event.target instanceof Node &&
										returnFocus?.contains(event.target))
								)
									event.preventDefault();
							}}
							onCloseAutoFocus={(e) => {
								// There is no Radix trigger: focus goes back to the card
								// that opened it instead.
								e.preventDefault();
								if (document.activeElement === document.body)
									returnFocus?.focus({ preventScroll: true });
							}}
							onEscapeKeyDown={(event) => {
								const zoomClose = document.querySelector<HTMLButtonElement>(
									'[role="dialog"][data-detail-zoom-layer][data-state="open"] [data-detail-zoom-close]',
								);
								if (!zoomClose) return;
								event.preventDefault();
								zoomClose.click();
							}}
							onKeyDown={(e) => {
								// Alt+arrows are browser back and forward; a closing panel
								// must not step (and so reopen) either.
								if (closing.current || e.altKey || e.ctrlKey || e.metaKey)
									return;
								if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
								e.preventDefault();
								step(e.key === "ArrowRight" ? 1 : -1);
							}}
						>
							<motion.div
								variants={variants}
								initial="enter"
								animate="open"
								exit="exit"
								transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
								drag={animatedSheet ? "y" : false}
								dragControls={drag}
								dragListener={false}
								dragConstraints={{ top: 0 }}
								dragElastic={0.2}
								dragMomentum={false}
								onDragEnd={(event, info) => {
									if (closing.current) return;
									if (
										event.type !== "pointercancel" &&
										(sheetY.get() > sheetHeight() * 0.4 ||
											(info.offset.y > 24 && info.velocity.y > 500))
									) {
										releaseVelocity.current = Math.max(info.velocity.y, 0);
										close();
									} else {
										animate(sheetY, 0, {
											...SHEET_SPRING,
											velocity: info.velocity.y,
										});
									}
								}}
								style={{ ...accentStyle(project), y: sheetY }}
								ref={panel}
								data-preview-panel=""
								data-morph={project.slug}
								data-preview-detail={customPreview ? "" : undefined}
								className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl outline-none sm:inset-y-0 sm:my-auto sm:h-fit sm:max-h-[88dvh] sm:rounded-2xl"
							>
								{animatedSheet && (
									<motion.div
										aria-hidden="true"
										className="absolute top-0 left-1/2 z-10 flex h-8 w-18 -translate-x-1/2 touch-none cursor-grab items-start justify-center pt-2 active:cursor-grabbing sm:hidden"
										onPointerDown={(event) => {
											if (event.button === 0 && !closing.current)
												drag.start(event);
										}}
									>
										<span className="h-1 w-8 rounded-full bg-muted-foreground/50" />
									</motion.div>
								)}
								<div className="flex shrink-0 items-center gap-1 border-b border-border py-1.5 pr-1.5 pl-5">
									<span className="mr-auto font-mono text-[11px] text-muted-foreground">
										{`${index + 1} / ${projects.length}`}
									</span>
									{projects.length > 1 && (
										<>
											<button
												ref={previousButton}
												type="button"
												disabled={!canGoBack}
												onClick={() => step(-1)}
												aria-label={t("projects.previousProject")}
												className="grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors enabled:hover:bg-muted enabled:hover:text-foreground disabled:cursor-default disabled:opacity-35"
											>
												<ChevronLeft className="size-4" />
											</button>
											<button
												ref={nextButton}
												type="button"
												disabled={!canGoForward}
												onClick={() => step(1)}
												aria-label={t("projects.nextProject")}
												className="grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors enabled:hover:bg-muted enabled:hover:text-foreground disabled:cursor-default disabled:opacity-35"
											>
												<ChevronRight className="size-4" />
											</button>
										</>
									)}
									<Dialog.Close
										aria-label={t("common.close")}
										className="grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
									>
										<X className="size-4" />
									</Dialog.Close>
								</div>
								<div
									ref={viewport}
									className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain [scrollbar-gutter:stable]"
								>
									<motion.div
										key={project.slug}
										initial={
											stepDirection && !reduce
												? { opacity: 0.55, x: stepDirection * 8 }
												: false
										}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: reduce ? 0 : 0.18, ease: EASE_OUT }}
									>
										<Content project={project} />
									</motion.div>
								</div>
								{Footer && <Footer key={project.slug} project={project} />}
							</motion.div>
						</Dialog.Content>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	);
}
