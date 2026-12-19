import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { MinimalCard } from "@/components/sections/project-cards";
import { LanguageReveal } from "@/components/ui/language-reveal";
import {
	SectionReveal,
	Stagger,
	StaggerItem,
} from "@/components/ui/section-reveal";
import { getAllProjects } from "@/lib/projects";

const HOME_LIMIT = 6;

export function Projects({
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

				{hasMore && (
					<Link
						id="all-projects"
						to="/projects"
						className="group flex min-h-14 scroll-mt-6 items-center justify-center gap-2 rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:bg-muted/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<LanguageReveal inline>
							{t("projects.viewAllCount", { total: allProjects.length })}
						</LanguageReveal>
						<ArrowRight
							aria-hidden="true"
							className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
						/>
					</Link>
				)}
			</section>
		</SectionReveal>
	);
}
