import { ArrowLeft, ArrowRight, ArrowUpRight, Expand } from "lucide-react";
import {
	type CSSProperties,
	lazy,
	type ReactNode,
	Suspense,
	useContext,
	useEffect,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { Ambient } from "@/components/dev/explore";
import { accentStyle } from "@/components/sections/project-cards";
import { hasDemo, ProjectDemo } from "@/components/sections/project-demo";
import { Background } from "@/components/ui/background";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { MDXContent } from "@/components/ui/mdx-content";
import { Monogram } from "@/components/ui/monogram";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import type { Project, ProjectMeta } from "@/lib/projects";
import { CaseDetails } from "./case-details";
import { CaseFlow } from "./case-flow";
import type { Case, Shot } from "./cases/types";
import { useCopy } from "./copy";
import { demos } from "./demos";
import { ContactLink } from "./interactive";
import { ListContext } from "./list-context";
import { useSection } from "./use-section";
// The same list, in the same order, as the projects page: with a part missing,
// the build loads the shared files first and the rules override each other wrongly.
import "./gallery.css";
import "./page.css";
import "./collection.css";
import "./interactive.css";
import "./refined.css";
import "./finish.css";
import "./cards.css";
import "./site.css";
import "./case-study.css";

const ProjectLightbox = lazy(() =>
	import("@/components/ui/project-lightbox").then((module) => ({
		default: module.ProjectLightbox,
	})),
);

/** The screenshots are already on the page, beside the text they explain. */
const inDetails = { img: () => null, CaseFlow };

const SECTIONS = ["problema", "feito", "resultado"];

/** Where a whole desktop screen stops being readable. */
const PHONE = "(max-width: 560px)";

/** How much room a title takes, counting capitals as the wider letters they are. */
const wide = (title: string) =>
	title.length + 0.25 * (title.match(/\p{Lu}/gu)?.length ?? 0);

const host = (url: string) => new URL(url).host;

function cropStyle({ width, height, phone, crop, frame }: Shot) {
	const areas = {
		crop: [phone?.width ?? width, crop],
		frame: [width, frame ?? [0, 0, width, height]],
	} as const;
	return Object.fromEntries(
		Object.entries(areas).flatMap(([name, [full, [x, y, w, h]]]) => [
			[`--${name}-ratio`, `${w} / ${h}`],
			[`--${name}-width`, `${(full / w) * 100}%`],
			[`--${name}-left`, `${(-x / w) * 100}%`],
			[`--${name}-top`, `${(-y / h) * 100}%`],
		]),
	) as CSSProperties;
}

/** Whether a project page was already shown: the first one keeps the "default" key
 * of the address it was opened by, even when the visitor comes back to it. */
let visited = false;

export function CaseStudy({
	project: p,
	study,
	next,
	head,
}: {
	project: Project;
	study: Case;
	next: ProjectMeta;
	head: ReactNode;
}) {
	const l = useCopy();
	const { t } = useTranslation();
	const list = useContext(ListContext);
	// Coming from a card, the demo is already on its final state.
	const { key } = useLocation();
	const [arrived] = useState(() => visited || key !== "default");
	// Going back, the next card is where the visitor left it.
	const type = useNavigationType();
	const [returned] = useState(arrived && type === "POP");
	// Opening from a card, what is below the fold waits for the transition.
	const [settling, setSettling] = useState(arrived && type !== "POP");
	useEffect(() => {
		visited = true;
		const timer = setTimeout(() => setSettling(false), 900);
		return () => clearTimeout(timer);
	}, []);
	const [section, goTo] = useSection(SECTIONS, ".case-details");
	const [zoom, setZoom] = useState<number | null>(null);
	const [zoomed, setZoomed] = useState(false);
	const Demo = demos[p.slug];
	const screens = study.chapters.flatMap(({ media }) =>
		"demo" in media ? [] : [media],
	);
	const [onPhone, setOnPhone] = useState(false);
	const shots = screens.map(({ src, phone, alt }) => ({
		src: (onPhone && phone?.src) || src,
		alt: l(...alt),
	}));
	const labels = [
		l(...(study.problemLabel ?? (["Problema", "Problem"] as const))),
		l("O que fiz", "What I did"),
		l("Resultado", "Result"),
	];
	const back =
		list === "/"
			? l("Voltar à página inicial", "Back to home")
			: l("Voltar aos projetos", "Back to projects");

	return (
		<div
			className="case-page min-h-screen bg-background"
			style={accentStyle(p)}
		>
			<Background />
			<Ambient active />
			{head}
			{zoomed && (
				<Suspense fallback={null}>
					<ProjectLightbox
						images={zoom === null ? null : shots}
						index={zoom ?? 0}
						onIndexChange={setZoom}
						onClose={() => setZoom(null)}
					/>
				</Suspense>
			)}
			<main className="case" data-settling={settling || undefined}>
				<div className="project-navigation case-navigation sticky z-30 flex items-center rounded-full border border-border bg-background/90 p-1 text-xs font-medium shadow-sm backdrop-blur-md">
					<Link
						className="portfolio-home"
						to={list}
						aria-label={back}
						title={back}
					>
						<ArrowLeft className="portfolio-home-arrow" size={20} aria-hidden />
						<span className="portfolio-home-mark" aria-hidden="true">
							<Monogram />
						</span>
					</Link>
					<div className="case-sections">
						{SECTIONS.map((id, i) => (
							<button
								key={id}
								type="button"
								aria-current={section === id ? "location" : undefined}
								onClick={() => goTo(id)}
							>
								{labels[i]}
							</button>
						))}
					</div>
					<div className="project-controls flex shrink-0 items-center gap-1 border-l border-border/40 pl-1">
						<LanguageToggle />
						<ThemeToggle effect="fade" />
					</div>
				</div>

				<header className="case-hero" data-morph={p.slug}>
					<ProjectDemo slug={p.slug} play={0} still={arrived} />
					<div className="case-intro">
						<small>{p.type}</small>
						<h1 style={{ "--letters": wide(p.title) } as CSSProperties}>
							<span data-morph-title>{p.title}</span>
						</h1>
						<p>{l(...study.headline)}</p>
					</div>
				</header>

				<dl className="case-facts">
					<div>
						<dt>{t("projects.timeline")}</dt>
						<dd>
							{p.periodStart} — {p.periodEnd ?? t("projects.present")}
						</dd>
					</div>
					{p.inProduction && (
						<div>
							<dt>{t("projects.status")}</dt>
							<dd className="case-live">{t("projects.inProduction")}</dd>
						</div>
					)}
					{study.role && (
						<div>
							<dt>{l("Meu papel", "My role")}</dt>
							<dd>{l(...study.role)}</dd>
						</div>
					)}
					<div>
						<dt>{l("Feito com", "Built with")}</dt>
						<dd>{study.stack.join(" · ")}</dd>
					</div>
					{(p.demo || p.repo) && (
						<div>
							<dt>{p.demo ? l("No ar", "Live") : l("Código", "Code")}</dt>
							<dd className="case-links">
								{p.demo && (
									<a href={p.demo} target="_blank" rel="noreferrer">
										{host(p.demo)}
										<ArrowUpRight size={15} aria-hidden />
									</a>
								)}
								{p.repo && (
									<a href={p.repo} target="_blank" rel="noreferrer">
										GitHub
										<ArrowUpRight size={15} aria-hidden />
									</a>
								)}
							</dd>
						</div>
					)}
				</dl>

				<section id="problema" className="case-statement">
					<h2>{labels[0]}</h2>
					<p>{l(...study.problem)}</p>
				</section>

				<section id="feito" className="case-work">
					<h2>{labels[1]}</h2>
					{study.chapters.map((chapter) => {
						const { media } = chapter;
						return (
							<div key={chapter.title[0]} className="case-chapter">
								<div>
									<h3>{l(...chapter.title)}</h3>
									<p>{l(...chapter.body)}</p>
									{chapter.points && (
										<ul>
											{chapter.points.map((point) => (
												<li key={point[0]}>{l(...point)}</li>
											))}
										</ul>
									)}
								</div>
								{"demo" in media ? (
									<figure>
										<div className="case-demo">
											<Demo />
										</div>
										<figcaption>{l(...media.demo)}</figcaption>
									</figure>
								) : (
									<figure>
										<button
											type="button"
											aria-label={`${l("Ampliar tela", "Enlarge screenshot")}: ${l(...media.alt)}`}
											onClick={() => {
												setZoomed(true);
												setOnPhone(matchMedia(PHONE).matches);
												setZoom(screens.indexOf(media));
											}}
										>
											<span className="case-frame" style={cropStyle(media)}>
												<picture>
													{media.phone && (
														<source media={PHONE} srcSet={media.phone.src} />
													)}
													<img
														src={media.src}
														alt={l(...media.alt)}
														width={media.width}
														height={media.height}
														loading="lazy"
													/>
												</picture>
											</span>
											<Expand size={16} aria-hidden />
										</button>
										<figcaption>{l(...media.alt)}</figcaption>
									</figure>
								)}
							</div>
						);
					})}
					{study.care && (
						<div className="case-care">
							<h3>{l(...study.care.title)}</h3>
							<ul>
								{study.care.items.map((item) => (
									<li key={item.title[0]}>
										<strong>{l(...item.title)}</strong>
										<p>{l(...item.body)}</p>
									</li>
								))}
							</ul>
						</div>
					)}
				</section>

				<section id="resultado" className="case-result">
					<h2>{labels[2]}</h2>
					<strong>{l(...study.result.title)}</strong>
					<p>{l(...study.result.body)}</p>
				</section>

				<CaseDetails title={l("Detalhes técnicos", "Technical details")}>
					<div className="prose prose-neutral dark:prose-invert max-w-none">
						<p>
							<strong>{l("Tecnologias", "Technologies")}:</strong>{" "}
							{p.stack.join(", ")}.
						</p>
						<MDXContent code={p.content} components={inDetails} />
					</div>
				</CaseDetails>

				<Link
					to={`/projects/${next.slug}`}
					className="case-next"
					data-morph={next.slug}
					style={accentStyle(next) as CSSProperties}
				>
					<div>
						<small>{l("Próximo projeto", "Next project")}</small>
						<strong>
							<span data-morph-title>{next.title}</span>
						</strong>
						<p>{next.cardSummary ?? next.summary}</p>
						<ArrowRight aria-hidden />
					</div>
					{hasDemo(next.slug) && (
						<ProjectDemo slug={next.slug} play={0} still={returned} />
					)}
				</Link>
				<ContactLink project={p.title} />
			</main>
		</div>
	);
}
