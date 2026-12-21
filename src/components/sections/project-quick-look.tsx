import {
	ArrowRight,
	BadgeCheck,
	ChevronLeft,
	ChevronRight,
	ExternalLink,
	SquareArrowOutUpRight,
	X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Dialog } from "radix-ui";
import { type ComponentType, useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import type { ProjectMeta } from "@/lib/projects";
import { accentStyle, formatPeriod, ProjectThumbnail } from "./project-cards";
import { hasDemo, ProjectDemo } from "./project-demo";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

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
}: {
	Content?: ComponentType<{ project: ProjectMeta }>;
	projects: ProjectMeta[];
	slug: string | null;
	onSlugChange: (slug: string | null) => void;
	/** The card that opened the quick look. */
	returnFocus: HTMLElement | null;
}) {
	const { t } = useTranslation();
	const reduce = useReducedMotion();
	const index = projects.findIndex((p) => p.slug === slug);
	const project = index === -1 ? null : projects[index];
	// Set while the panel animates out, so its last key handler stays inert.
	const closing = useRef(false);
	const panel = useRef<HTMLDivElement>(null);
	const isOpen = project !== null;
	useLayoutEffect(() => {
		if (!isOpen) return;
		// Reopening during exit reuses the portal, so Radix will not autofocus it again.
		if (closing.current)
			panel.current?.querySelector("button")?.focus({ preventScroll: true });
		closing.current = false;
	}, [isOpen]);
	const step = (direction: 1 | -1) => {
		if (projects.length < 2 || index === -1) return;
		onSlugChange(
			projects[(index + direction + projects.length) % projects.length].slug,
		);
	};

	return (
		<Dialog.Root
			open={project !== null}
			onOpenChange={(open) => {
				if (open) return;
				closing.current = true;
				onSlugChange(null);
			}}
		>
			<AnimatePresence>
				{project && (
					<Dialog.Portal forceMount>
						<Dialog.Overlay asChild forceMount>
							<motion.div
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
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
								initial={{
									opacity: 0,
									y: reduce ? 0 : 24,
									scale: reduce ? 1 : 0.98,
								}}
								animate={{ opacity: 1, y: 0, scale: 1 }}
								exit={{
									opacity: 0,
									y: reduce ? 0 : 12,
									scale: reduce ? 1 : 0.98,
								}}
								transition={{ duration: reduce ? 0 : 0.25, ease: EASE_OUT }}
								style={accentStyle(project)}
								ref={panel}
								data-preview-panel=""
								className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-border bg-card shadow-2xl outline-none sm:inset-y-0 sm:my-auto sm:h-fit sm:max-h-[88dvh] sm:rounded-2xl"
							>
								<div className="flex shrink-0 items-center gap-1 border-b border-border py-1.5 pr-1.5 pl-5">
									<span className="mr-auto font-mono text-[11px] text-muted-foreground">
										{`${index + 1} / ${projects.length}`}
									</span>
									{projects.length > 1 && (
										<>
											<button
												type="button"
												onClick={() => step(-1)}
												aria-label={t("projects.previousProject")}
												className="grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
											>
												<ChevronLeft className="size-4" />
											</button>
											<button
												type="button"
												onClick={() => step(1)}
												aria-label={t("projects.nextProject")}
												className="grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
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
									key={Content === Body ? "default" : project.slug}
									className="relative overflow-y-auto overscroll-contain"
								>
									{/* Stepping to another project swaps the body with a short
									    fade; the panel itself stays put. */}
									<AnimatePresence initial={false} mode="popLayout">
										<motion.div
											key={project.slug}
											initial={{ opacity: 0 }}
											animate={{ opacity: 1 }}
											exit={{ opacity: 0 }}
											transition={{
												duration: reduce ? 0 : 0.15,
												ease: EASE_OUT,
											}}
										>
											<Content project={project} />
										</motion.div>
									</AnimatePresence>
								</div>
							</motion.div>
						</Dialog.Content>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	);
}
