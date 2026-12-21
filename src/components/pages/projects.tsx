import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import {
	splitTiers,
	TieredProjects,
	TierNav,
} from "@/components/sections/projects-tiers";
import { Background } from "@/components/ui/background";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Monogram } from "@/components/ui/monogram";
import { PageMetadata } from "@/components/ui/page-metadata";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { getAllProjects } from "@/lib/projects";
import { Collection, groupProjects } from "../portfolio/collection";
import { Experience, projects } from "../portfolio/experience";
import { ContactLink } from "../portfolio/interactive";
import "../portfolio/gallery.css";
import "../portfolio/page.css";
import "../portfolio/collection.css";
import "../portfolio/interactive.css";
import "../portfolio/refined.css";
import "../portfolio/finish.css";
import "../portfolio/cards.css";
import "../portfolio/site.css";

const normalize = (value: string) =>
	value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
export function ProjectsPage({
	active: shown = true,
	fromHome = false,
}: {
	active?: boolean;
	fromHome?: boolean;
}) {
	const { t, i18n } = useTranslation();
	const pt = i18n.language.startsWith("pt");
	const all = useMemo(
		() =>
			getAllProjects(pt ? "pt" : "en").map((p) => ({
				...p,
				highlight: projects.some((item) => item.slug === p.slug),
			})),
		[pt],
	);
	const [query, setQuery] = useState("");
	const navigate = useNavigate();
	useEffect(() => {
		if (!shown || !fromHome) return;
		function onEscape(event: KeyboardEvent) {
			if (
				event.key !== "Escape" ||
				event.defaultPrevented ||
				event.repeat ||
				document.querySelector(
					'[role="dialog"],dialog[open],.gallery .media-layer:not([inert]) .booking:not([inert])',
				) ||
				(event.target instanceof Element &&
					event.target.matches("input,select,textarea"))
			)
				return;
			navigate("/");
		}
		document.addEventListener("keydown", onEscape);
		return () => document.removeEventListener("keydown", onEscape);
	}, [fromHome, shown, navigate]);
	const [selected, select] = useState("");
	useEffect(() => {
		if (shown && location.hash) select(location.hash.slice(1));
	}, [shown]);
	const term = normalize(query.trim());
	const results = all.filter((p) =>
		[p.title, p.summary, p.outcome, ...p.delivers, ...p.stack].some(
			(value) => value && normalize(value).includes(term),
		),
	);
	const { tiers: original, highlights, archive } = splitTiers(results, t);
	const groups = groupProjects(
		results.filter((p) => !p.highlight && !p.archived),
		pt,
	);
	const tiers = [
		...original.filter((g) => g.id === "tier-highlights"),
		...groups.map((g) => ({
			id: g.id,
			label: g.id === "ferramentas" ? (pt ? "Ferramentas" : "Tools") : g.label,
			count: g.items.length,
		})),
		...original.filter((g) => g.id === "tier-archive"),
	];
	const featured = projects.filter((item) =>
		highlights.some((p) => p.slug === item.slug),
	);
	const active = featured.find((p) => p.slug === selected) ?? featured[0];
	function choose(slug: string) {
		select(slug);
		history.replaceState(history.state, "", `#${slug}`);
	}
	const itemListJsonLd = {
		"@context": "https://schema.org",
		"@type": "ItemList",
		itemListElement: all.map((project, index) => ({
			"@type": "ListItem",
			position: index + 1,
			url: `https://kadukessler.com/projects/${project.slug}`,
			name: project.title,
		})),
	};

	return (
		<div className="min-h-screen bg-background">
			{shown && (
				<>
					<PageMetadata
						title="Projects | Kadu Kessler"
						description="Client and personal projects built by Kadu Kessler: full-stack web systems, automation tools, and integrations."
						pathname="/projects"
					/>
					<script type="application/ld+json">
						{JSON.stringify(itemListJsonLd)}
					</script>
				</>
			)}
			<Background />
			<main
				data-refined=""
				className="portfolio-preview relative mx-auto flex flex-col px-4 sm:px-6"
			>
				<h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">
					{t("projects.title")}
					<span className="project-intro">
						{pt
							? "Experimente os projetos e veja o que desenvolvi em cada um."
							: "Try the projects and explore what I built for each one."}
					</span>
				</h1>
				<div className="project-navigation sticky top-3 z-30 flex items-center gap-1 rounded-full border border-border bg-background/90 p-1 text-xs font-medium shadow-sm backdrop-blur-md">
					<Link
						className="portfolio-home"
						to={fromHome ? "/" : "/#projects"}
						aria-label={t("common.backHome")}
						title={t("common.backHome")}
					>
						<Monogram />
					</Link>
					<TierNav tiers={tiers} className="hidden flex-1 md:flex" />
					<select
						aria-label={pt ? "Ir para seção" : "Go to section"}
						disabled={!tiers.length}
						className="w-2/5 rounded-full bg-muted px-2 py-2 md:hidden"
						value=""
						onChange={(e) =>
							document
								.getElementById(e.target.value)
								?.scrollIntoView({ block: "start" })
						}
					>
						<option value="" disabled>
							{pt ? "Seções" : "Sections"}
						</option>
						{tiers.map((tier) => (
							<option key={tier.id} value={tier.id}>
								{tier.label} ({tier.count})
							</option>
						))}
					</select>
					<div className="relative flex h-full min-w-0 flex-1 items-center rounded-full bg-muted/60 md:max-w-60">
						<Search
							size={15}
							className="absolute left-3 text-muted-foreground"
						/>
						<input
							type="search"
							placeholder={t("projects.searchPlaceholder")}
							aria-label={t("projects.searchPlaceholder")}
							value={query}
							onChange={(e) => {
								setQuery(e.target.value);
								e.currentTarget
									.closest("main")
									?.scrollIntoView({ block: "start", behavior: "instant" });
							}}
							onKeyDown={(e) => {
								if (e.key === "Escape") setQuery("");
							}}
							className="size-full rounded-full pr-8 pl-9 [&::-webkit-search-cancel-button]:hidden"
						/>
						{query && (
							<button
								type="button"
								aria-label={pt ? "Limpar busca" : "Clear search"}
								className="absolute right-2 p-1"
								onClick={() => setQuery("")}
							>
								<X size={14} />
							</button>
						)}
					</div>
					<LanguageToggle />
					<ThemeToggle />
				</div>
				<p role="status" className="sr-only">
					{results.length === 1
						? pt
							? "1 projeto encontrado"
							: "1 project found"
						: pt
							? `${results.length} projetos encontrados`
							: `${results.length} projects found`}
				</p>
				{active && (
					<section
						id="tier-highlights"
						aria-label={t("projects.highlights")}
						className="scroll-mt-20"
					>
						<div className="feature-choice">
							{projects.map((item) => (
								<button
									key={item.slug}
									type="button"
									aria-pressed={item === active}
									disabled={!featured.includes(item)}
									onClick={() => choose(item.slug)}
									style={{ "--tone": item.color } as React.CSSProperties}
								>
									<img
										alt=""
										src={all.find((p) => p.slug === item.slug)?.logo}
									/>
									{item.name}
								</button>
							))}
						</div>
						<div className="gallery">
							<Experience project={active} stable />
						</div>
					</section>
				)}
				{groups.length > 0 && <Collection groups={groups} active={shown} />}
				{archive.length > 0 && (
					<TieredProjects projects={archive} searching={!!term} />
				)}
				{!results.length && (
					<div>
						{t("projects.empty")}{" "}
						<button
							type="button"
							className="underline"
							onClick={() => setQuery("")}
						>
							{pt ? "Limpar busca" : "Clear search"}
						</button>
					</div>
				)}
				<ContactLink />
			</main>
		</div>
	);
}
