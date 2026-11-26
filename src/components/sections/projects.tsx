import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { CompactCard, FeaturedCard } from "@/components/sections/project-cards";
import { LanguageReveal } from "@/components/ui/language-reveal";
import {
	SectionReveal,
	Stagger,
	StaggerItem,
} from "@/components/ui/section-reveal";
import { getAllProjects } from "@/lib/projects";

const HOME_LIMIT = 5;

export function Projects() {
	const { t, i18n } = useTranslation();
	const lang = i18n.language.startsWith("pt") ? "pt" : "en";
	const allProjects = useMemo(() => getAllProjects(lang), [lang]);

	if (allProjects.length === 0) return null;

	const featured = allProjects.find((p) => p.featured) ?? allProjects[0];
	const rest = allProjects
		.filter((p) => p.slug !== featured.slug)
		.slice(0, HOME_LIMIT - 1);
	const hasMore = allProjects.length > HOME_LIMIT;

	return (
		<SectionReveal delay={0.15}>
			<section className="flex flex-col gap-6">
				<div className="flex items-center justify-between gap-3">
					<h2 className="text-2xl font-semibold tracking-tight">
						<LanguageReveal inline>{t("projects.title")}</LanguageReveal>
					</h2>
					{hasMore && (
						<Link
							to="/projects"
							className="group flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
						>
							<LanguageReveal inline>{t("projects.viewAll")}</LanguageReveal>
							<ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
						</Link>
					)}
				</div>

				<Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2" delay={0.05}>
					<StaggerItem className="sm:col-span-2">
						<FeaturedCard project={featured} />
					</StaggerItem>
					{rest.map((project) => (
						<StaggerItem key={project.slug}>
							<CompactCard project={project} />
						</StaggerItem>
					))}
				</Stagger>

				{hasMore && (
					<div className="flex justify-end border-t border-border pt-2">
						<Link
							id="all-projects"
							to="/projects"
							className="group inline-flex min-h-11 scroll-mt-6 items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							<LanguageReveal inline>{t("projects.viewAll")}</LanguageReveal>
							<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
						</Link>
					</div>
				)}
			</section>
		</SectionReveal>
	);
}
