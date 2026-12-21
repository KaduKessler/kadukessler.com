import { ArrowUpRight } from "lucide-react";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useCopy } from "@/components/portfolio/copy";
import { projects as highlights } from "@/components/portfolio/experience";
import { accentStyle } from "@/components/sections/project-cards";

import {
	AllProjectsLink,
	extra,
	HomeCard,
	outcomes,
	Projects,
} from "@/components/sections/projects";
import { getAllProjects, type ProjectMeta } from "@/lib/projects";
import "@/components/portfolio/gallery.css";
import "@/components/portfolio/refined.css";
import "./home-projects.css";

import { useMemo } from "react";

import { MinimalCard } from "@/components/sections/project-cards";
import { LanguageReveal } from "@/components/ui/language-reveal";
import {
	SectionReveal,
	Stagger,
	StaggerItem,
} from "@/components/ui/section-reveal";

const HOME_LIMIT = 6;
function OriginalProjects({
	demos = false,
	spotlight = false,
}: {
	spotlight?: boolean;
	demos?: boolean;
}) {
	const { t, i18n } = useTranslation();
	const lang = i18n.language.startsWith("pt") ? "pt" : "en";
	const allProjects = useMemo(() => getAllProjects(lang), [lang]);

	if (allProjects.length === 0) return null;

	const featured =
		((spotlight && allProjects.find((p) => p.slug === "pdv-fiscal")) ||
			allProjects.find((p) => p.featured)) ??
		allProjects[0];
	const shown = [
		featured,
		...allProjects.filter((p) => p.slug !== featured.slug),
	].slice(0, HOME_LIMIT);
	const hasMore = allProjects.length > HOME_LIMIT;

	return (
		<SectionReveal delay={0.15}>
			<section className="flex flex-col gap-6">
				<h2 className="text-2xl font-semibold tracking-tight">
					<LanguageReveal inline>{t("projects.title")}</LanguageReveal>
				</h2>

				<Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2" delay={0.05}>
					{shown.map((project) => (
						<StaggerItem key={project.slug}>
							<MinimalCard demos={demos} project={project} />
						</StaggerItem>
					))}
				</Stagger>

				{hasMore && <AllProjectsLink total={allProjects.length} />}
			</section>
		</SectionReveal>
	);
}

function Card({
	project: p,
	live,
	compact,
	mini,
}: {
	project: ProjectMeta;
	live: boolean;
	compact: boolean;
	mini: boolean;
}) {
	const l = useCopy();

	const feature = highlights.find((item) => item.slug === p.slug);
	const title = (
		<h3>
			{p.title}
			<ArrowUpRight size={16} aria-hidden />
		</h3>
	);
	const summary = <p>{l(...outcomes[p.slug])}</p>;
	const to = { pathname: `/projects/${p.slug}` };
	if (live && feature)
		return (
			<article className="hp-live" style={accentStyle(p)}>
				<div className="hp-story">
					<div>
						<small>{l("Simulação", "Simulation")}</small>
						{title}
						{summary}
					</div>
					<Link to={to}>
						{l("Ver estudo completo", "View case study")}
						<ArrowUpRight size={15} aria-hidden />
					</Link>
				</div>
				<div className="gallery hp-stage">
					<feature.Demo />
				</div>
			</article>
		);
	return <HomeCard project={p} compact={compact} mini={mini} />;
}
export default function HomeProjects() {
	const { i18n, t } = useTranslation();
	const l = useCopy();
	const all = getAllProjects(i18n.language.startsWith("pt") ? "pt" : "en");
	const [version, select] = useState(
		() => new URLSearchParams(location.search).get("homeProjects") || "A",
	);
	const slugs = highlights.map((p) => p.slug);
	if (version !== "B") slugs.push(...extra);
	function switchTo(next: string) {
		const url = new URL(location.href);
		url.searchParams.set("homeProjects", next);
		url.hash = "projects";
		history.replaceState(history.state, "", url);
		select(next);
	}
	return (
		<>
			<fieldset
				className="hp-picker"
				aria-label={l("Versão da seção", "Section version")}
			>
				{["original", "A", "A2", "B", "C", "C2", "C3"].map((key) => (
					<button
						type="button"
						key={key}
						aria-pressed={version === key}
						onClick={() => switchTo(key)}
					>
						{key === "original" ? l("Atual", "Current") : key}
					</button>
				))}
			</fieldset>{" "}
			{version === "original" ? (
				<OriginalProjects spotlight demos />
			) : version === "C3" ? (
				<Projects />
			) : (
				<section className="flex flex-col gap-6">
					<h2 className="text-2xl font-semibold tracking-tight">
						{t("projects.title")}
					</h2>
					<div key={version} className="hp-list" data-variant={version}>
						{slugs.map((slug, index) => {
							const p = all.find((item) => item.slug === slug);
							return (
								p && (
									<Card
										key={slug}
										project={p}
										mini={false}
										live={version === "B" || (version === "C" && index === 0)}
										compact={
											(version === "C" || version === "C2") && index >= 3
										}
									/>
								)
							);
						})}
					</div>
					<AllProjectsLink total={all.length} />
				</section>
			)}
		</>
	);
}
