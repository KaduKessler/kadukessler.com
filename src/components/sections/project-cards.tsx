import {
	ExternalLink,
	FolderGit2,
	Lock,
	RotateCcw,
	SquareArrowOutUpRight,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FadeInImage } from "@/components/ui/fade-in-image";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { projectAccent } from "@/lib/project-accents";
import type { ProjectMeta } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { hasDemo, ProjectDemo } from "./project-demo";

export function formatPeriod(project: ProjectMeta, present: string) {
	return `${project.periodStart} — ${project.periodEnd ?? present}`;
}

/** Per-card hover accent, passed as a custom property set once per card. */
export function accentStyle(project: ProjectMeta) {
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

export function ProjectThumbnail({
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

/** Home card: cover, title and one line. Tags, type, period and badges stay
 *  on the project page and the full list. */
export function MinimalCard({
	project,
	demos = false,
}: {
	project: ProjectMeta;
	demos?: boolean;
}) {
	const { t } = useTranslation();

	const [play, replay] = useState(0);
	const reduced = usePrefersReducedMotion();
	const animated = demos && hasDemo(project.slug);
	return (
		<div className="card-shell relative h-full">
			<Link
				to={`/projects/${project.slug}`}
				style={accentStyle(project)}
				className="card-elevated group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card"
			>
				{animated ? (
					<ProjectDemo slug={project.slug} play={play} />
				) : (
					<ProjectThumbnail
						project={project}
						aspectClassName="aspect-video"
						logoPadding="p-6"
					/>
				)}

				<div className="flex flex-1 flex-col gap-1 p-4">
					<span
						title={project.title}
						className={cn(
							"line-clamp-1 break-words text-[15px] font-semibold text-foreground",
							animated && !reduced && "pr-7",
						)}
					>
						{project.title}
					</span>
					<p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
						{project.cardSummary ?? project.summary}
					</p>
					<span className="sr-only">
						<LanguageReveal inline>{t("projects.viewDetails")}</LanguageReveal>
					</span>
				</div>
			</Link>
			{animated && !reduced && (
				<button
					type="button"
					className="absolute right-1 top-0 mt-[56.25%] grid size-11 cursor-pointer place-items-center rounded-full text-muted-foreground hover:text-foreground"
					aria-label={`${t("hero.replay")} ${project.title}`}
					onClick={() => replay((n) => n + 1)}
				>
					<RotateCcw size={14} />
				</button>
			)}
		</div>
	);
}

/** Archive row link: the live site when there is one, else the repository. */
function ArchiveLink({ project }: { project: ProjectMeta }) {
	const { t } = useTranslation();
	const href = project.demo ?? project.repo;
	if (!href) return null;
	const label = project.demo ? t("projects.viewLive") : t("projects.viewRepo");
	const Icon = project.demo ? SquareArrowOutUpRight : ExternalLink;
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${label}: ${project.title}`}
			title={label}
			className="inline-grid size-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
		>
			<Icon className="size-3.5" />
		</a>
	);
}

/** Older and smaller projects as a plain table: year, name, type, stack. */
export function ArchiveTable({ projects }: { projects: ProjectMeta[] }) {
	const { t } = useTranslation();
	return (
		<table className="w-full table-fixed border-collapse text-left text-sm">
			<thead className="font-mono text-[11px] text-muted-foreground">
				<tr className="border-b border-border">
					<th scope="col" className="w-14 py-2 font-normal">
						{t("projects.year")}
					</th>
					<th scope="col" className="py-2 font-normal">
						{t("projects.project")}
					</th>
					<th scope="col" className="hidden py-2 font-normal sm:table-cell">
						{t("projects.type")}
					</th>
					<th scope="col" className="hidden py-2 font-normal md:table-cell">
						{t("projects.builtWith")}
					</th>
					<th scope="col" className="w-10 py-2 font-normal">
						<span className="sr-only">{t("projects.link")}</span>
					</th>
				</tr>
			</thead>
			<tbody>
				{projects.map((project) => (
					<tr
						key={project.slug}
						data-slug={project.slug}
						data-morph={project.slug}
						className="border-b border-border/60 transition-colors hover:bg-muted/40"
					>
						<td className="py-2.5 font-mono text-xs text-muted-foreground">
							{project.periodStart.slice(-4)}
						</td>
						<td className="py-2.5 pr-3">
							<Link
								to={`/projects/${project.slug}`}
								className="font-medium text-foreground underline-offset-4 hover:underline"
							>
								<span data-morph-title>{project.title}</span>
							</Link>
						</td>
						<td className="hidden truncate py-2.5 pr-3 text-muted-foreground sm:table-cell">
							{project.type}
						</td>
						<td className="hidden truncate py-2.5 pr-3 font-mono text-xs text-muted-foreground md:table-cell">
							{project.stack.slice(0, 3).join(" · ")}
						</td>
						<td className="py-1 text-right">
							<ArchiveLink project={project} />
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
