import { defineConfig, s } from "velite";
import rehypeHighlight from "rehype-highlight";

/** Words in a case page, images left out. */
function wordCount(markdown = "") {
	return markdown
		.replace(/!\[[^\]]*\]\([^)]*\)/g, "")
		.split(/\s+/)
		.filter(Boolean).length;
}

// Case pages at least this long are marked as full case studies on the cards.
const CASE_STUDY_WORDS = 300;

/** The local screenshots of a case page, for the quick look on the projects
 *  page. */
function caseDigest(markdown = "") {
	const shots = [...markdown.matchAll(/!\[([^\]]*)\]\((\/[^)\s]+)\)/g)].map(
		(match) => ({ src: match[2], alt: match[1] }),
	);
	return { shots };
}

export default defineConfig({
	root: ".",
	collections: {
		projects: {
			name: "Project",
			pattern: "projects/**/*.mdx",
			schema: s
				.object({
					title: s.object({ en: s.string(), pt: s.string() }),
					type: s.object({ en: s.string(), pt: s.string() }),
					summary: s.object({ en: s.string(), pt: s.string() }),
					cardSummary: s
						.object({ en: s.string(), pt: s.string() })
						.optional(),
					periodStart: s.string().min(1),
					periodEnd: s.string().min(1).optional(),
					status: s.enum(["public", "private"]),
					stack: s.array(s.string().max(40)).max(20),
					repo: s.string().optional(),
					demo: s.string().optional(),
					cover: s.string().optional(),
					coverAlt: s.object({ en: s.string(), pt: s.string() }).optional(),
					logo: s.string().optional(),
					logoDark: s.string().optional(),
					logoAlt: s.object({ en: s.string(), pt: s.string() }).optional(),
					wideMedia: s.boolean().default(false),
					// Cover only for the cards and previews, not repeated on the case page.
					coverCardOnly: s.boolean().default(false),
					screenFrame: s.boolean().default(false),
					references: s
						.array(s.object({ label: s.string(), url: s.string() }))
						.optional(),
					featured: s.boolean().default(false),
					// One line on what the project changed for the people using it.
					outcome: s.object({ en: s.string(), pt: s.string() }).optional(),
					// Evidence behind the outcome, shown on highlighted cards.
					proof: s.object({ en: s.string(), pt: s.string() }).optional(),
					// What the project delivers, in plain words, for the quick look.
					// Technical detail stays on the case page.
					delivers: s
						.object({ en: s.array(s.string()), pt: s.array(s.string()) })
						.optional(),
					// Top tier of the projects page.
					highlight: s.boolean().default(false),
					// Listed only in the archive table of the projects page.
					archived: s.boolean().default(false),
					inProduction: s.boolean().default(false),
					contribution: s
						.object({ en: s.string(), pt: s.string() })
						.optional(),
					draft: s.boolean().default(false),
					contentEn: s.mdx(),
					contentPt: s.mdx(),
				})
				.transform((data, { meta }) => {
					const fileName = meta.path.split(/[\\/]/).pop() ?? "";
					const slug = fileName.replace(/\.mdx$/, "").toLowerCase();
					// The raw frontmatter still holds the case text as markdown.
					const raw = meta.records as { contentEn?: string; contentPt?: string };
					return {
						...data,
						slug,
						caseStudy: wordCount(raw.contentPt) >= CASE_STUDY_WORDS,
						digest: {
							en: caseDigest(raw.contentEn),
							pt: caseDigest(raw.contentPt),
						},
						permalink: `/projects/${slug}`,
					};
				}),
		},
		posts: {
			name: "Post",
			pattern: "posts/**/*.mdx",
			schema: s
				.object({
					title: s.string(),
					date: s.isodate(),
					excerpt: s.excerpt(),
					tags: s.array(s.string()),
					cover: s.string().optional(),
					draft: s.boolean().default(false),
					metadata: s.metadata(),
					content: s.mdx(),
				})
				.transform((data, { meta }) => {
					// Pega apenas o nome do arquivo, independente do SO
					const fileName = meta.path.split(/[\\/]/).pop() ?? "";
					const slug = fileName
						.replace(/\.mdx$/, "")
						.replace(/^\d{4}-\d{2}-\d{2}-/, "")
						.toLowerCase();
					return {
						...data,
						slug,
						permalink: `/blog/${slug}`,
					};
				}),
		},
	},
	mdx: {
		rehypePlugins: [rehypeHighlight],
	},
});
