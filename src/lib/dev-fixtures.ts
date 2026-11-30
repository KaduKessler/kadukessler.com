import type { ProjectMeta } from "@/lib/projects";

/**
 * Dev-only worst-case data for stress-testing the project screens.
 * Selected with `?data=worst|empty|one|many`; anything else (or a production
 * build, where `import.meta.env.DEV` is false) leaves the real data alone.
 */
export type DataMode = "demo" | "worst" | "empty" | "one" | "many";

export const DATA_MODES: DataMode[] = ["demo", "worst", "empty", "one", "many"];

export function getDataMode(): DataMode {
	if (!import.meta.env.DEV || typeof window === "undefined") return "demo";
	const value = new URLSearchParams(window.location.search).get("data");
	return DATA_MODES.includes(value as DataMode) ? (value as DataMode) : "demo";
}

const LONG_STACK = [
	"TypeScript",
	"React",
	"Next.js",
	"PostgreSQL",
	"Microsoft Azure Active Directory B2C",
	"Amazon Web Services Lambda",
	"Tailwind CSS",
	"Docker",
	"GitHub Actions",
	"Redis",
	"Prisma ORM",
	"OpenTelemetry",
	"Cloudflare Workers",
	"Playwright",
];

const LONG_SUMMARY =
	"Plataforma completa para gestão de perícias judiciais, com cadastro de processos, controle de prazos, geração de laudos, emissão de honorários e integração com os sistemas dos tribunais, atendendo escritórios de várias cidades ao mesmo tempo. O sistema também concentra o histórico de cada cliente, os documentos assinados, as comunicações enviadas e os relatórios mensais usados pela diretoria para acompanhar a carteira.";

/** Each variant breaks something different; they cycle across the list. */
const WORST: Partial<ProjectMeta>[] = [
	{
		title:
			"Plataforma de Gestão de Perícias Judiciais e Assistência Técnica Contábil",
		type: "Sistema de Gestão Empresarial (ERP) com Emissão Fiscal Multi-Filial",
		summary: LONG_SUMMARY,
		cardSummary: undefined,
		contribution:
			"Arquitetura, modelagem do banco, integração com os tribunais, painel de métricas, rotina de backup e toda a camada de autenticação corporativa.",
		stack: LONG_STACK,
		periodStart: "Janeiro de 2019",
		periodEnd: undefined,
		cover: "/images/projects/does-not-exist.jpg",
		coverAlt: undefined,
		inProduction: true,
		references: [
			{
				label:
					"Documentação técnica completa da integração com o sistema do tribunal regional",
				url: "https://docs.northwind-industries-holdings.example.com/integracoes/tribunais/regional/v2/especificacao-completa-da-api",
			},
		],
	},
	{
		title: "A",
		type: "App",
		summary: "Teste.",
		cardSummary: "Teste.",
		contribution: undefined,
		stack: [],
		periodStart: "2024",
		periodEnd: "2024",
		cover: undefined,
		logo: undefined,
		logoDark: undefined,
		repo: undefined,
		demo: undefined,
		references: undefined,
	},
	{
		title: "REDACTED-cli-v2.0.0-beta.3+build.20260412.hotfix-release-candidate",
		type: "CLI",
		summary: "Ferramenta de linha de comando.",
		cardSummary:
			"Ferramenta de linha de comando para consultar alertas, filtrar por severidade e exportar relatórios sem abrir o painel web, útil em servidores sem interface gráfica.",
		stack: ["Go", "Cobra", "SQLite"],
		periodStart: "Setembro de 2025",
		periodEnd: "Atualmente em desenvolvimento ativo",
		logo: "/images/projects/missing-logo.svg",
		logoDark: "/images/projects/missing-logo-dark.svg",
		logoAlt: undefined,
		cover: "/images/projects/does-not-exist.jpg",
	},
	{
		title: "Ana Luíza de Albuquerque Montgomery-Wiśniewska e Filhos Ltda.",
		type: "Site institucional",
		summary:
			"Site institucional com blog, formulário de contato e área do cliente.",
		cardSummary: undefined,
		stack: [
			"WordPress",
			"PHP",
			"MySQL",
			"Elementor",
			"WooCommerce",
			"Yoast SEO",
		],
		periodStart: "Mar 2021",
		periodEnd: "Dez 2023",
		cover: undefined,
		demo: "https://www.anaalbuquerquemontgomerywisniewskaefilhosltda.example.com.br/institucional",
	},
];

function worstFor(project: ProjectMeta, index: number): ProjectMeta {
	return { ...project, ...WORST[index % WORST.length] };
}

/** Transforms the real list at the data boundary (list screens). */
export function applyDataMode(
	projects: ProjectMeta[],
	mode: DataMode,
): ProjectMeta[] {
	switch (mode) {
		case "worst":
			return projects.map((p, i) => (i < WORST.length ? worstFor(p, i) : p));
		case "empty":
			return [];
		case "one":
			return projects.slice(0, 1);
		case "many":
			return Array.from({ length: 1000 }, (_, i) => {
				const base = projects[i % projects.length];
				return {
					...worstFor(base, i),
					slug: i < projects.length ? base.slug : `${base.slug}-${i}`,
					title: `${worstFor(base, i).title} ${i + 1}`,
				};
			});
		default:
			return projects;
	}
}

/** Same transform for the detail screen, which loads a single project. */
export function applyDataModeToOne<T extends ProjectMeta>(
	project: T,
	projects: ProjectMeta[],
	mode: DataMode,
): T | null {
	if (mode === "empty") return null;
	if (mode === "demo") return project;
	const index = projects.findIndex((p) => p.slug === project.slug);
	return mode === "worst" && index > -1 && index < WORST.length
		? ({ ...project, ...WORST[index % WORST.length] } as T)
		: project;
}
