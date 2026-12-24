import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { CaseStudy } from "@/components/portfolio/case-study";
import { cases } from "@/components/portfolio/cases";
import { useCopy } from "@/components/portfolio/copy";
import { NotFoundPage } from "@/components/ui/not-found-context";
import { PageMetadata } from "@/components/ui/page-metadata";
import { localePath, SITE } from "@/lib/locale";
import {
	getAllProjects,
	getProjectBySlug,
	type ProjectMeta,
} from "@/lib/projects";

import "highlight.js/styles/github-dark.css";

function ProjectHead({ project }: { project: ProjectMeta }) {
	const { i18n } = useTranslation();
	const l = useCopy();
	return (
		<>
			<PageMetadata
				title={`${project.title} | Kadu Kessler`}
				description={project.summary}
				pathname={`/projects/${project.slug}`}
				image={`/images/og/${project.slug}${l("-pt", "")}.jpg`}
				imageAlt={`${project.title}: ${l(...cases[project.slug].headline)}`}
			/>
			<script type="application/ld+json">
				{JSON.stringify({
					"@context": "https://schema.org",
					"@type": "CreativeWork",
					name: project.title,
					description: project.summary,
					url: SITE + localePath(`/projects/${project.slug}`, i18n.language),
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
		</>
	);
}

export function ProjectDetail() {
	const notFound = useContext(NotFoundPage);
	const { i18n } = useTranslation();
	const { slug = "" } = useParams();
	const lang = i18n.language.startsWith("pt") ? "pt" : "en";
	const project = getProjectBySlug(slug, lang);
	if (!project) return notFound;
	const study = cases[slug];
	// Stops the build: every project needs its page in portfolio/cases.
	if (!study) throw new Error(`No case study for ${slug}`);
	const all = getAllProjects(lang);
	const index = all.findIndex((p) => p.slug === slug);
	return (
		<CaseStudy
			project={project}
			study={study}
			next={all[(index + 1) % all.length]}
			head={<ProjectHead project={project} />}
		/>
	);
}
