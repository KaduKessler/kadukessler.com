import {
	ArrowLeft,
	ChevronLeft,
	ChevronRight,
	ExternalLink,
	Lock,
	SquareArrowOutUpRight,
	ZoomIn,
} from "lucide-react";
import {
	Children,
	cloneElement,
	isValidElement,
	lazy,
	Suspense,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { Background } from "@/components/ui/background";
import { FadeInImage } from "@/components/ui/fade-in-image";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { MDXContent } from "@/components/ui/mdx-content";
import { PageMetadata } from "@/components/ui/page-metadata";
import type { LightboxImage } from "@/components/ui/project-lightbox";
import { SectionReveal } from "@/components/ui/section-reveal";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

import "highlight.js/styles/github-dark.css";

const ProjectLightbox = lazy(() =>
	import("@/components/ui/project-lightbox").then((module) => ({
		default: module.ProjectLightbox,
	})),
);

function ZoomHint({ label }: { label: string }) {
	// Visible by default (touch has no cursor to hint it); desktop reveals it on hover or focus.
	return (
		<span
			title={label}
			className="pointer-events-none absolute right-2 bottom-2 flex size-7 items-center justify-center rounded-full border border-border bg-background/80 text-muted-foreground backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
		>
			<ZoomIn aria-hidden="true" className="size-3.5" />
		</span>
	);
}

function SidebarLabel({ children }: { children: React.ReactNode }) {
	return (
		<span className="font-mono text-[11px] font-medium text-muted-foreground">
			{children}
		</span>
	);
}

export function ProjectDetail() {
	const { t, i18n } = useTranslation();
	const { slug } = useParams();
	const navigate = useNavigate();
	const lang = i18n.language.startsWith("pt") ? "pt" : "en";
	const [lightbox, setLightbox] = useState<{
		images: LightboxImage[];
		index: number;
	} | null>(null);

	const [lightboxRequested, setLightboxRequested] = useState(false);

	const openLightbox = useCallback((images: LightboxImage[], index = 0) => {
		setLightboxRequested(true);
		setLightbox({ images, index });
	}, []);

	const project = useMemo(
		() => (slug ? getProjectBySlug(slug, lang) : null),
		[slug, lang],
	);

	// Cover plus every image in the case, so the viewer can page through them.
	const gallery = useMemo<LightboxImage[]>(() => {
		if (!project) return [];
		const images: LightboxImage[] = [];
		if (project.cover && !project.coverCardOnly) {
			images.push({ src: project.cover, alt: project.coverAlt });
		}
		// `content` is compiled MDX, where each image is `i.img,{src:"…",alt:"…"}`.
		for (const match of project.content.matchAll(/\.img,\{([^}]*)\}/g)) {
			const src = /src:("(?:[^"\\]|\\.)*")/.exec(match[1])?.[1];
			const alt = /alt:("(?:[^"\\]|\\.)*")/.exec(match[1])?.[1];
			if (src) {
				images.push({
					src: JSON.parse(src),
					alt: alt ? JSON.parse(alt) : undefined,
				});
			}
		}
		return images;
	}, [project]);

	const mdxComponents = useMemo(
		() => ({
			a: ({
				children,
				href,
				...props
			}: {
				children?: React.ReactNode;
				href?: string;
				[key: string]: unknown;
			}) => {
				const isExternal = href?.startsWith("http");
				return (
					<a
						href={href}
						className="font-medium text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
						target={isExternal ? "_blank" : undefined}
						rel={isExternal ? "noopener noreferrer" : undefined}
						{...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
					>
						{children}
					</a>
				);
			},
			img: ({
				src,
				alt,
				grid,
			}: React.ImgHTMLAttributes<HTMLImageElement> & { grid?: boolean }) => {
				if (!src || typeof src !== "string") return null;
				const isExternal = /^https?:\/\//.test(src);
				const framed = project?.screenFrame === true;
				const shot = (
					<button
						type="button"
						onClick={() => {
							const at = gallery.findIndex((image) => image.src === src);
							if (at >= 0) openLightbox(gallery, at);
							else openLightbox([{ src, alt }]);
						}}
						className={`group relative block w-full appearance-none cursor-zoom-in overflow-hidden rounded-xl border border-border ${framed || grid ? "" : project?.wideMedia ? "max-w-2xl" : "max-w-md"}`}
					>
						<FadeInImage
							src={src}
							alt={alt ?? ""}
							containerClassName={
								grid ? "aspect-video" : isExternal ? "min-h-0" : undefined
							}
							imgClassName={
								grid ? "h-full w-full object-cover object-top" : "w-full"
							}
						/>
						<ZoomHint label={t("common.zoomImage")} />
					</button>
				);
				if (!framed) return shot;
				return (
					<figure
						className={`m-0! flex w-full flex-col gap-1.5 ${grid ? "" : project?.wideMedia ? "max-w-2xl" : "max-w-md"}`}
					>
						{shot}
						{alt && (
							<figcaption className="text-xs text-muted-foreground">
								{alt}
							</figcaption>
						)}
					</figure>
				);
			},
			p: ({ children }: { children?: React.ReactNode }) => {
				const meaningful = Children.toArray(children).filter(
					(child) => !(typeof child === "string" && child.trim() === ""),
				);
				const images = meaningful.filter(
					(child) =>
						isValidElement(child) &&
						"src" in (child.props as Record<string, unknown>),
				);
				const isImageParagraph =
					images.length > 0 && images.length === meaningful.length;

				if (isImageParagraph && images.length > 1) {
					return (
						<div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
							{images.map((child, i) =>
								isValidElement(child)
									? cloneElement(
											child as React.ReactElement<{ grid?: boolean }>,
											{
												key:
													(child.props as { src?: string }).src ?? `image-${i}`,
												grid: true,
											},
										)
									: child,
							)}
						</div>
					);
				}
				if (isImageParagraph) {
					return <div className="my-6">{children}</div>;
				}
				return <p>{children}</p>;
			},
		}),
		[openLightbox, gallery, project?.wideMedia, project?.screenFrame, t],
	);

	const allProjects = useMemo(() => getAllProjects(lang), [lang]);
	const projectIndex = allProjects.findIndex((p) => p.slug === slug);

	const prevProject =
		projectIndex >= 0 && allProjects.length > 1
			? allProjects[
					(projectIndex - 1 + allProjects.length) % allProjects.length
				]
			: null;
	const nextProject =
		projectIndex >= 0 && allProjects.length > 1
			? allProjects[(projectIndex + 1) % allProjects.length]
			: null;

	useEffect(() => {
		if (!project && slug) {
			navigate("/projects", { replace: true });
			return;
		}
		window.scrollTo(0, 0);
	}, [project, slug, navigate]);

	if (!project) return null;

	// The cover shows before the facts sidebar on small screens and inside the
	// main column on large ones, so it is built once and rendered twice.
	const coverButton =
		project.cover && !project.coverCardOnly ? (
			<button
				type="button"
				onClick={() => openLightbox(gallery, 0)}
				className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-border shadow-sm ${project.wideMedia ? "max-w-2xl" : "max-w-sm"}`}
			>
				<FadeInImage
					src={project.cover}
					priority
					alt={project.coverAlt ?? project.title}
					containerClassName={project.wideMedia ? "" : "aspect-video"}
					imgClassName={
						project.wideMedia
							? "w-full h-auto"
							: "h-full w-full object-cover object-top"
					}
				/>
				<ZoomHint label={t("common.zoomImage")} />
			</button>
		) : null;

	const periodLabel = `${project.periodStart} — ${project.periodEnd ?? t("projects.present")}`;
	const showNoLinkNote =
		project.status === "private" && !project.repo && !project.demo;

	return (
		<div className="min-h-screen bg-background">
			<Background />
			<PageMetadata
				title={`${project.title} | Kadu Kessler`}
				description={project.summary}
				pathname={`/projects/${project.slug}`}
				image={`/images/og/${project.slug}.jpg`}
				imageAlt={project.coverAlt ?? project.title}
			/>
			{project.cover && (
				<link
					rel="preload"
					as="image"
					href={project.cover}
					fetchPriority="high"
				/>
			)}
			<script type="application/ld+json">
				{JSON.stringify({
					"@context": "https://schema.org",
					"@type": "CreativeWork",
					name: project.title,
					description: project.summary,
					url: `https://kadukessler.com/projects/${project.slug}`,
					image: project.logo
						? `https://kadukessler.com${project.logo}`
						: undefined,
					creator: {
						"@type": "Person",
						name: "Kadu Kessler",
						url: "https://kadukessler.com",
					},
				})}
			</script>

			{lightboxRequested && (
				<Suspense fallback={null}>
					<ProjectLightbox
						images={lightbox?.images ?? null}
						index={lightbox?.index ?? 0}
						onIndexChange={(index) =>
							setLightbox((current) =>
								current ? { ...current, index } : current,
							)
						}
						onClose={() => setLightbox(null)}
					/>
				</Suspense>
			)}

			<main className="relative mx-auto flex max-w-2xl flex-col gap-10 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:max-w-5xl">
				<SectionReveal immediate>
					<nav className="flex items-center justify-between">
						<Link
							to="/projects"
							className="group flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
						>
							<ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
							<LanguageReveal inline>{t("projects.back")}</LanguageReveal>
						</Link>
						<div className="flex items-center gap-1">
							<LanguageToggle />
							<ThemeToggle />
						</div>
					</nav>
				</SectionReveal>

				<SectionReveal immediate>
					<div className="relative flex flex-col gap-4">
						{projectIndex >= 0 && (
							<span
								aria-hidden
								className="pointer-events-none absolute -top-6 right-0 -z-10 select-none font-mono text-[6rem] font-bold leading-none tracking-tighter text-foreground/[0.05] sm:-top-10 sm:text-[8rem]"
							>
								{String(projectIndex + 1).padStart(2, "0")}
							</span>
						)}

						<div className="flex items-center gap-3">
							{project.logo && (
								<button
									type="button"
									onClick={() => {
										const isDark =
											document.documentElement.classList.contains("dark");
										const src = (isDark && project.logoDark) || project.logo;
										if (src) {
											openLightbox([
												{ src, alt: project.logoAlt, variant: "logo" },
											]);
										}
									}}
									className="flex h-6 shrink-0 cursor-zoom-in items-center opacity-80 transition-opacity hover:opacity-100"
								>
									<img
										src={project.logo}
										alt={project.logoAlt ?? ""}
										className={
											project.logoDark
												? "h-full w-auto max-w-28 object-contain dark:hidden"
												: "h-full w-auto max-w-28 object-contain"
										}
									/>
									{project.logoDark && (
										<img
											src={project.logoDark}
											alt={project.logoAlt ?? ""}
											className="hidden h-full w-auto max-w-28 object-contain dark:block"
										/>
									)}
								</button>
							)}
							<SidebarLabel>{project.type}</SidebarLabel>
							<span className="h-px flex-1 bg-border" />
							{prevProject && nextProject && (
								<div className="flex items-center gap-1">
									<Link
										to={`/projects/${prevProject.slug}`}
										aria-label={prevProject.title}
										className="relative flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground after:absolute after:-inset-3 after:content-['']"
									>
										<ChevronLeft className="size-3.5" />
									</Link>
									<span className="font-mono text-[10px] text-muted-foreground/50">
										{`${String(projectIndex + 1).padStart(2, "0")}/${String(allProjects.length).padStart(2, "0")}`}
									</span>
									<Link
										to={`/projects/${nextProject.slug}`}
										aria-label={nextProject.title}
										className="relative flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground after:absolute after:-inset-3 after:content-['']"
									>
										<ChevronRight className="size-3.5" />
									</Link>
								</div>
							)}
						</div>

						<h1 className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
							{project.title}
						</h1>
						<p className="max-w-prose text-sm leading-relaxed text-foreground/80">
							{project.summary}
						</p>
					</div>
				</SectionReveal>

				{coverButton && <div className="lg:hidden">{coverButton}</div>}

				<div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
					<SectionReveal
						delay={0.08}
						className="flex flex-col gap-5 rounded-xl border border-border bg-card p-4 lg:sticky lg:top-28"
					>
						<div className="flex flex-col gap-1.5">
							<SidebarLabel>
								<LanguageReveal inline>{t("projects.timeline")}</LanguageReveal>
							</SidebarLabel>
							<span className="font-mono text-[13px] text-foreground">
								{periodLabel}
							</span>
						</div>

						<div className="flex flex-col gap-1.5">
							<SidebarLabel>
								<LanguageReveal inline>{t("projects.status")}</LanguageReveal>
							</SidebarLabel>
							<span className="flex flex-col gap-1.5 text-[13px] text-foreground">
								{project.inProduction && (
									<span className="flex items-center gap-1.5">
										<span className="size-1.5 rounded-full bg-emerald-500" />
										<LanguageReveal inline>
											{t("projects.inProduction")}
										</LanguageReveal>
									</span>
								)}
								<span className="flex items-center gap-1.5">
									{project.status === "private" ? (
										<>
											<Lock className="size-3 text-muted-foreground" />
											<LanguageReveal inline>
												{t("projects.privateBadge")}
											</LanguageReveal>
										</>
									) : (
										<>
											<span className="size-1.5 rounded-full bg-foreground/60" />
											<LanguageReveal inline>
												{t("projects.publicBadge")}
											</LanguageReveal>
										</>
									)}
								</span>
							</span>
						</div>

						{(project.demo || project.repo) && (
							<div className="flex flex-col gap-1.5">
								<SidebarLabel>
									<LanguageReveal inline>{t("projects.links")}</LanguageReveal>
								</SidebarLabel>
								<div className="flex flex-col gap-1.5">
									{project.demo && (
										<a
											href={project.demo}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-muted-foreground"
										>
											<SquareArrowOutUpRight className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
											<LanguageReveal inline>
												{t("projects.viewLive")}
											</LanguageReveal>
										</a>
									)}
									{project.repo && (
										<a
											href={project.repo}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-muted-foreground"
										>
											<ExternalLink className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
											<LanguageReveal inline>
												{t("projects.viewRepo")}
											</LanguageReveal>
										</a>
									)}
								</div>
							</div>
						)}

						<div className="flex flex-col gap-1.5">
							<SidebarLabel>
								<LanguageReveal inline>{t("stack.title")}</LanguageReveal>
							</SidebarLabel>
							<div className="flex flex-wrap gap-1.5">
								{project.stack.map((tech) => (
									<span
										key={tech}
										className="rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-foreground/70 transition-colors duration-150 hover:border-muted-foreground/40 hover:text-foreground"
									>
										{tech}
									</span>
								))}
							</div>
						</div>

						{project.references && project.references.length > 0 && (
							<div className="flex flex-col gap-1.5">
								<SidebarLabel>
									<LanguageReveal inline>
										{t("projects.references")}
									</LanguageReveal>
								</SidebarLabel>
								<div className="flex flex-col gap-1.5">
									{project.references.map((ref) => (
										<a
											key={ref.url}
											href={ref.url}
											target="_blank"
											rel="noopener noreferrer"
											className="group flex items-center gap-1.5 text-[13px] font-medium text-foreground transition-colors hover:text-muted-foreground"
										>
											<ExternalLink className="size-3.5 text-muted-foreground transition-colors group-hover:text-foreground" />
											{ref.label}
										</a>
									))}
								</div>
							</div>
						)}

						{showNoLinkNote && (
							<div className="flex items-start gap-2 rounded-r-md border-l-2 border-foreground/25 bg-muted/50 py-2.5 pl-3 pr-3 text-[11px] leading-relaxed text-muted-foreground">
								<Lock className="mt-0.5 size-3 shrink-0" />
								<LanguageReveal inline>
									{t("projects.noPublicLink")}
								</LanguageReveal>
							</div>
						)}
					</SectionReveal>

					<SectionReveal immediate className="flex min-w-0 flex-col gap-8">
						{coverButton && (
							<div className="hidden lg:block">{coverButton}</div>
						)}

						<div
							className="project-case-study prose prose-neutral dark:prose-invert max-w-none
							prose-headings:text-foreground prose-headings:tracking-tight prose-headings:font-semibold
							prose-h2:text-lg prose-h2:mt-0
							prose-p:text-foreground/80 prose-p:text-sm prose-p:leading-relaxed
							prose-li:text-foreground/80 prose-li:text-sm
							prose-strong:text-foreground
							prose-a:text-foreground
							prose-img:my-0
							prose-code:rounded-md prose-code:border prose-code:border-border prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[13px] prose-code:font-medium prose-code:font-mono prose-code:text-foreground/70 prose-code:before:content-none prose-code:after:content-none"
						>
							<MDXContent code={project.content} components={mdxComponents} />
						</div>
					</SectionReveal>
				</div>

				<Contact />
				<Footer />
			</main>
		</div>
	);
}
