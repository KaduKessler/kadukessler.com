import { projects } from "content";
import {
	applyDataMode,
	applyDataModeToOne,
	getDataMode,
} from "@/lib/dev-fixtures";
import { projectOrder } from "@/lib/project-order";

export type ProjectLang = "en" | "pt";

export type ProjectReference = {
	label: string;
	url: string;
};

export type ProjectMeta = {
	slug: string;
	title: string;
	type: string;
	summary: string;
	/** Short line for gallery cards; falls back to `summary`. */
	cardSummary?: string;
	periodStart: string;
	periodEnd?: string;
	status: "public" | "private";
	stack: string[];
	repo?: string;
	demo?: string;
	cover?: string;
	coverAlt?: string;
	logo?: string;
	logoDark?: string;
	logoAlt?: string;
	wideMedia: boolean;
	/** Cover is used on cards and previews only, not on the case page. */
	coverCardOnly: boolean;
	/** Shows content images in a window frame, with their alt text as caption. */
	screenFrame: boolean;
	references?: ProjectReference[];
	featured: boolean;
	inProduction: boolean;
	/** What the author personally did; shown on the featured card. */
	contribution?: string;
	/** One line on what the project changed for the people using it. */
	outcome?: string;
	/** Evidence behind the outcome, shown on highlighted cards. */
	proof?: string;
	/** Top tier of the projects page. */
	highlight: boolean;
	/** Listed only in the archive table of the projects page. */
	archived: boolean;
	/** The case page is long enough to count as a full case study. */
	caseStudy: boolean;
	/** What the project delivers, in plain words, for the quick look. */
	delivers: string[];
	/** Local screenshots from the case page, for the quick look. */
	shots: { src: string; alt: string }[];
};

export type Project = ProjectMeta & {
	content: string;
};

function orderIndex(slug: string): number {
	const index = projectOrder.indexOf(slug);
	return index === -1 ? projectOrder.length : index;
}

const sortedProjects = [...projects]
	.filter((project) => !project.draft)
	.sort((a, b) => orderIndex(a.slug) - orderIndex(b.slug));

function toMeta(
	project: (typeof sortedProjects)[number],
	lang: ProjectLang,
): ProjectMeta {
	return {
		slug: project.slug,
		title: project.title[lang],
		type: project.type[lang],
		summary: project.summary[lang],
		cardSummary: project.cardSummary?.[lang],
		periodStart: project.periodStart,
		periodEnd: project.periodEnd,
		status: project.status,
		stack: project.stack,
		repo: project.repo,
		demo: project.demo,
		cover: project.cover,
		coverAlt: project.coverAlt?.[lang],
		logo: project.logo,
		logoDark: project.logoDark,
		logoAlt: project.logoAlt?.[lang],
		wideMedia: project.wideMedia,
		coverCardOnly: project.coverCardOnly,
		screenFrame: project.screenFrame,
		references: project.references,
		featured: project.featured,
		inProduction: project.inProduction,
		contribution: project.contribution?.[lang],
		outcome: project.outcome?.[lang],
		proof: project.proof?.[lang],
		highlight: project.highlight,
		archived: project.archived,
		caseStudy: project.caseStudy,
		delivers: project.delivers?.[lang] ?? [],
		shots: project.digest[lang].shots,
	};
}

function realProjects(lang: ProjectLang): ProjectMeta[] {
	return sortedProjects.map((project) => toMeta(project, lang));
}

export function getAllProjects(lang: ProjectLang): ProjectMeta[] {
	const projects = realProjects(lang);
	// Dev-only worst-case data (?data=worst); dead code in production builds.
	if (import.meta.env.DEV) return applyDataMode(projects, getDataMode());
	return projects;
}

export function getProjectBySlug(
	slug: string,
	lang: ProjectLang,
): Project | null {
	const project = sortedProjects.find((p) => p.slug === slug);
	if (!project) return null;

	const result: Project = {
		...toMeta(project, lang),
		content: lang === "pt" ? project.contentPt : project.contentEn,
	};
	if (import.meta.env.DEV) {
		return applyDataModeToOne(result, realProjects(lang), getDataMode());
	}
	return result;
}
