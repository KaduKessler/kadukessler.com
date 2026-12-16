import {
	ArrowRight,
	ExternalLink,
	FolderGit2,
	Lock,
	SquareArrowOutUpRight,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FadeInImage } from "@/components/ui/fade-in-image";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { Stagger, StaggerItem } from "@/components/ui/section-reveal";
import { projectAccent } from "@/lib/project-accents";
import type { ProjectMeta } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function formatPeriod(project: ProjectMeta, present: string) {
	return `${project.periodStart} — ${project.periodEnd ?? present}`;
}

/** Per-card hover accent, passed as a custom property set once per card. */
function accentStyle(project: ProjectMeta) {
	const accent = projectAccent(project.slug);
	return accent
		? ({ "--card-accent": accent } as React.CSSProperties)
		: undefined;
}

export function TechPill({ name }: { name: string }) {
	return (
		<span
			title={name}
			className="max-w-full truncate rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-xs text-foreground/70 transition-colors duration-150 group-hover:border-muted-foreground/40 group-hover:text-foreground"
		>
			{name}
		</span>
	);
}

/** "+N" pill for the technologies a compact card does not list. */
function MoreTech({ count }: { count: number }) {
	if (count <= 0) return null;
	return (
		<span className="rounded-md border border-dashed border-border px-2 py-0.5 font-mono text-xs text-muted-foreground">
			{`+${count}`}
		</span>
	);
}

function ExternalLinkBadge({
	href,
	icon: Icon,
	label,
}: {
	href: string;
	icon: typeof SquareArrowOutUpRight;
	label: string;
}) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className="relative z-20 -my-1 -mr-1 inline-flex items-center gap-1 rounded px-1 py-1 text-[11px] text-muted-foreground/70 transition-colors hover:text-foreground hover:underline"
		>
			<Icon className="size-3" />
			<LanguageReveal inline>{label}</LanguageReveal>
		</a>
	);
}

function ProjectThumbnail({
	project,
	aspectClassName,
	logoPadding = "p-5",
}: {
	project: ProjectMeta;
	aspectClassName: string;
	logoPadding?: string;
}) {
	const { t } = useTranslation();
	// A missing file would otherwise leave an empty skeleton box; fall through
	// to the next option (cover, then logo, then the placeholder).
	const [coverFailed, setCoverFailed] = useState(false);
	const [lightLogoFailed, setLightLogoFailed] = useState(false);
	const [darkLogoFailed, setDarkLogoFailed] = useState(false);
	// Both variants must fail before the placeholder takes over.
	const logoFailed = lightLogoFailed && (!project.logoDark || darkLogoFailed);

	return (
		<div
			className={cn(
				"isolate w-full overflow-hidden bg-gradient-to-br from-muted to-card",
				aspectClassName,
			)}
		>
			{project.cover && !coverFailed ? (
				<FadeInImage
					src={project.cover}
					alt={project.coverAlt ?? project.title}
					containerClassName="h-full"
					imgClassName="h-full w-full object-cover object-top"
					onError={() => setCoverFailed(true)}
				/>
			) : project.logo && !logoFailed ? (
				<div
					className={cn(
						"flex h-full w-full items-center justify-center",
						logoPadding,
					)}
				>
					<FadeInImage
						src={project.logo}
						alt={project.logoAlt ?? project.title}
						containerClassName={cn(
							"min-h-[60px]",
							project.logoDark && "dark:hidden",
						)}
						imgClassName="mx-auto block max-h-16 w-auto object-contain"
						onError={() => setLightLogoFailed(true)}
					/>
					{project.logoDark && !darkLogoFailed && (
						<FadeInImage
							src={project.logoDark}
							alt={project.logoAlt ?? project.title}
							containerClassName="hidden min-h-[60px] dark:block"
							imgClassName="mx-auto block max-h-16 w-auto object-contain"
							onError={() => setDarkLogoFailed(true)}
						/>
					)}
				</div>
			) : (
				<div className="flex h-full w-full flex-col items-center justify-center gap-2">
					{project.status === "private" ? (
						<>
							<Lock className="size-6 text-muted-foreground/40" />
							<span className="font-mono text-[11px] text-muted-foreground">
								<LanguageReveal inline>
									{t("projects.privateBadge")}
								</LanguageReveal>
							</span>
						</>
					) : (
						<FolderGit2 className="size-8 text-muted-foreground/30" />
					)}
				</div>
			)}
		</div>
	);
}

export function FeaturedCard({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();

	return (
		<div
			style={accentStyle(project)}
			className="card-elevated group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card"
		>
			<Link
				to={`/projects/${project.slug}`}
				className="absolute inset-0 z-10 rounded-xl"
				aria-label={`${project.title}: ${t("projects.viewDetails")}`}
			/>

			<ProjectThumbnail project={project} aspectClassName="aspect-video" />

			<div className="flex flex-col gap-4 p-5 sm:p-6">
				<div className="flex items-start justify-between gap-3">
					<div className="flex min-w-0 flex-col gap-1">
						<span
							title={project.title}
							className="line-clamp-2 break-words font-medium text-foreground"
						>
							{project.title}
						</span>
						<span className="flex flex-wrap items-center gap-x-1.5 font-mono text-xs text-muted-foreground/70">
							<span className="break-words">{project.type}</span>
							<span className="text-muted-foreground/30">·</span>
							{formatPeriod(project, t("projects.present"))}
						</span>
					</div>
					{project.status === "private" && (
						<span className="flex items-center gap-1 whitespace-nowrap rounded-full border border-border px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
							<Lock className="size-2.5" />
							<LanguageReveal inline>
								{t("projects.privateBadge")}
							</LanguageReveal>
						</span>
					)}
				</div>

				<p className="text-sm leading-relaxed text-foreground/80">
					{project.summary}
				</p>

				{project.contribution && (
					<p className="text-sm leading-relaxed text-muted-foreground">
						<span className="font-medium text-foreground">
							<LanguageReveal inline>{t("projects.myPart")}</LanguageReveal>
						</span>{" "}
						{/* Wrapped in an element: two adjacent text nodes merge in the
						    pre-rendered HTML and then fail hydration (React #418). */}
						<span>{project.contribution}</span>
					</p>
				)}

				<Stagger className="flex flex-wrap gap-1.5" delay={0.04}>
					{project.stack.map((tech) => (
						<StaggerItem key={tech}>
							<TechPill name={tech} />
						</StaggerItem>
					))}
				</Stagger>

				<div className="mt-1 flex items-center justify-between">
					<span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">
						<LanguageReveal inline>{t("projects.viewDetails")}</LanguageReveal>
						<ArrowRight className="size-3.5 arrow-accent" />
					</span>
					{project.demo && (
						<ExternalLinkBadge
							href={project.demo}
							icon={SquareArrowOutUpRight}
							label={t("projects.viewLive")}
						/>
					)}
					{!project.demo && project.repo && (
						<ExternalLinkBadge
							href={project.repo}
							icon={ExternalLink}
							label={t("projects.viewRepo")}
						/>
					)}
				</div>
			</div>
		</div>
	);
}

export function CompactCard({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();

	return (
		<Link
			to={`/projects/${project.slug}`}
			style={accentStyle(project)}
			className="card-elevated group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
		>
			<ProjectThumbnail
				project={project}
				aspectClassName="aspect-video"
				logoPadding="p-6"
			/>

			<div className="flex flex-1 flex-col gap-2 p-4">
				<div className="flex items-start justify-between gap-2">
					<div className="flex min-w-0 flex-col gap-0.5">
						<span
							title={project.title}
							className="line-clamp-2 break-words text-[13.5px] font-semibold text-foreground"
						>
							{project.title}
						</span>
						<span
							title={project.type}
							className="line-clamp-1 break-words font-mono text-[11px] text-muted-foreground"
						>
							{project.type}
						</span>
					</div>
					<div className="flex shrink-0 items-center gap-1.5">
						{project.status === "private" && (
							<Lock
								role="img"
								aria-label={t("projects.privateBadge")}
								className="size-3 text-muted-foreground"
							/>
						)}
						<ArrowRight
							aria-hidden
							className="size-3.5 text-muted-foreground arrow-accent"
						/>
					</div>
				</div>
				<p className="line-clamp-2 text-[13px] leading-relaxed text-foreground/80">
					{project.cardSummary ?? project.summary}
				</p>
				<div className="mt-auto flex flex-wrap gap-1.5 pt-1">
					{project.stack.slice(0, 3).map((tech) => (
						<TechPill key={tech} name={tech} />
					))}
					<MoreTech count={project.stack.length - 3} />
				</div>
				<span className="sr-only">
					<LanguageReveal inline>{t("projects.viewDetails")}</LanguageReveal>
				</span>
			</div>
		</Link>
	);
}

export function GalleryCard({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();

	return (
		<div
			style={accentStyle(project)}
			className="card-elevated group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
		>
			<Link
				to={`/projects/${project.slug}`}
				className="absolute inset-0 z-10 rounded-xl"
				aria-label={`${project.title}: ${t("projects.viewDetails")}`}
			/>

			<ProjectThumbnail project={project} aspectClassName="aspect-video" />

			<div className="@container flex flex-1 flex-col gap-2.5 p-4">
				<div className="flex flex-col gap-0.5">
					<div className="flex items-start justify-between gap-2">
						<div className="flex min-w-0 flex-1 flex-col gap-0.5">
							<span
								title={project.title}
								className="line-clamp-2 break-words font-medium text-foreground"
							>
								{project.title}
							</span>
						</div>
						{project.inProduction ? (
							<span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[11px] text-muted-foreground">
								<span className="size-1.5 rounded-full bg-emerald-500" />
								<LanguageReveal inline>
									{t("projects.inProduction")}
								</LanguageReveal>
							</span>
						) : (
							project.status === "private" && (
								<Lock
									role="img"
									aria-label={t("projects.privateBadge")}
									className="mt-0.5 size-3 shrink-0 text-muted-foreground"
								/>
							)
						)}
					</div>
					{/* Narrow cards stack type and period (no separator dot) instead
						    of letting both wrap mid-phrase side by side. The query is on
						    the card body, not on this column, so private cards (lock
						    icon beside the title) and public ones switch together. The
						    270px threshold sits just above the longest PT line in its
						    one-line form (tight tracking, ~266px incl. the lock column). */}
					<span className="flex flex-col font-mono text-[11px] text-muted-foreground @[270px]:flex-row @[270px]:items-center @[270px]:gap-1">
						<span className="break-words">{project.type}</span>
						<span className="hidden text-muted-foreground/30 @[270px]:inline">
							·
						</span>
						<span className="break-words normal-case tracking-normal">
							{formatPeriod(project, t("projects.present"))}
						</span>
					</span>
				</div>

				<p className="line-clamp-2 text-[13px] leading-relaxed text-foreground/80">
					{project.cardSummary ?? project.summary}
				</p>

				<div className="flex flex-wrap gap-1.5">
					{project.stack.slice(0, 4).map((tech) => (
						<TechPill key={tech} name={tech} />
					))}
					<MoreTech count={project.stack.length - 4} />
				</div>

				<div className="mt-auto flex items-center justify-between pt-1">
					<span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground transition-colors group-hover:text-foreground">
						<LanguageReveal inline>{t("projects.viewDetails")}</LanguageReveal>
						<ArrowRight className="size-3 arrow-accent" />
					</span>
					{project.demo && (
						<ExternalLinkBadge
							href={project.demo}
							icon={SquareArrowOutUpRight}
							label={t("projects.viewLive")}
						/>
					)}
					{!project.demo && project.repo && (
						<ExternalLinkBadge
							href={project.repo}
							icon={ExternalLink}
							label={t("projects.viewRepo")}
						/>
					)}
				</div>
			</div>
		</div>
	);
}
