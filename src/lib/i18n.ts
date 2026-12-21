import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

const resources = {
	en: {
		translation: {
			nav: {
				about: "About",
				experience: "Experience",
				education: "Education",
				stack: "Stack",
				projects: "Projects",
				blog: "Blog",
				menu: "Menu",
				contact: "Contact",
			},
			common: {
				backHome: "Home",
				backFeed: "Feed",
				exploreMore: "Explore more",
				endOfEntry: "End of entry",
				goHome: "Go home",
				readFullStory: "Read full story",
				latestStory: "Latest story",
				searchPosts: "Search posts...",
				searchTags: "Search tags...",
				allTags: "All Tags",
				noResults: "No results found",
				clearFilters: "Clear all filters",
				minRead: "{{count}} MIN READ",
				shareStory: "Share story",
				copyEmail: "Email copied to clipboard",
				backToTop: "Back to top",
				close: "Close",
				toggleTheme: "Toggle theme",
				toggleLanguage: "Toggle language",
				clearSearch: "Clear search",
				copyEmailAction: "Copy email",
				copied: "Copied",
				copyEmailFallback: "Select the address to copy",
				enlargedImage: "Enlarged image",
				zoomImage: "Enlarge image",
				previousImage: "Previous image",
				nextImage: "Next image",
			},
			hero: {
				replay: "Replay animations",
				role: "Full-stack with .NET and React",
				introFluid:
					"I build web applications, connect devices, and automate repetitive tasks. I also run the infrastructure behind my own projects.",
				bio: "I integrated electronic invoicing into <pos>Parió</pos> and automated data collection for <office>Eloo Perícias</office>.",
				introduction:
					"I develop web systems, integrations, and automations for businesses.",
				taglines: ["Full-Stack Developer", ".NET + React", "Above and Beyond"],
				location: "Location",
				localTime: "Local Time",
				currentRole: "Working as",
				currentRoleValue: "Full-Stack Developer",
				currentRoleWhere: "2M/MPE and freelance",
				timezoneHint: "same timezone as you",
				ahead: "h ahead",
				behind: "h behind",
			},
			about: {
				title: "About",
				p1: "I build complete systems: the code together with the deployment, infrastructure, and security around it, not just isolated features. Currently a <role>Full-Stack Developer</role> at <company>2M/MPE</company>, working with <dotnet>.NET</dotnet> and <react>React</react> to build production-ready systems, integrate IoT devices, and manage complex data flows. I also freelance for clients outside work hours, using tools like Vue, Astro, and Python.",
				p2: "Graduated in <course>Analysis and Systems Development</course> from <uni>PUCRS</uni>.",
				p3: "I also manage infrastructure for my projects, automate releases and monitor service availability.",
				p4: "In my free time, I'm usually iterating on new ideas, watching anime, or gaming; always driven by the curiosity of creating practical solutions.",
			},
			experience: {
				title: "Experience",
				types: {
					clt: "Full-time",
					freelance: "Freelance",
					contract: "Contract (ad-hoc)",
				},
				current: "Current",
				years_one: "{{count}} yr",
				years_other: "{{count}} yrs",
				months_one: "{{count}} mo",
				months_other: "{{count}} mos",
				items: [
					{
						company: "2M/MPE",
						roles: [
							{
								title: "Full-Stack Developer",
								period: "04.2026 — Present",
								current: true,
								description:
									"Working with .NET, React, and IoT integrations. Focused on scalable monitoring, real-time events, and high-performance infrastructure.",
							},
							{
								title: "Full-Stack Trainee",
								period: "12.2025 — 04.2026",
								description:
									"Started building security monitoring modules and real-time visualization tools for internal and customer-facing workflows.",
							},
						],
					},
					{
						company: "Self-employed",
						roles: [
							{
								title: "Full-Stack Developer",
								period: "12.2024 — Present",
								current: true,
								description:
									"Custom web systems for clients, such as a restaurant POS with NFC-e invoicing, alongside my job at 2M/MPE.",
							},
						],
					},
					{
						company: "Eloo Perícias",
						roles: [
							{
								title: "Independent Developer",
								period: "05.2022 — Present",
								current: true,
								description:
									"Software projects for Eloo Perícias, a forensic accounting firm: automation tools for data collection, reporting and financial workflows, web systems, VBA scripts and, more recently, Rust desktop apps.",
							},
						],
					},
				],
			},
			education: {
				title: "Education",
				inProgress: "In progress",
				toggleDetails: "Toggle details for {{institution}}",
				items: [
					{
						institution: "PUCRS",
						fullName: "Pontifical Catholic University of Rio Grande do Sul",
						course: "Analysis and Systems Development",
						description:
							"Full-stack curriculum centered on end-to-end delivery: React/Vite/MUI on the front-end, Node.js/TypeScript REST APIs with Docker and Prisma/SQL on the back-end, and microservices architecture with API Gateway, RabbitMQ, and cache strategies. Also covered secure engineering with cryptography fundamentals, STRIDE threat modeling, and LGPD-oriented practices.",
						period: "02.2024 — 08.2026",
					},
					{
						institution: "UFSM",
						fullName: "Federal University of Santa Maria",
						course: "Technical Degree in Informatics",
						description:
							"Built a strong technical foundation in relational modeling and SQL with PostgreSQL, plus practical web development using HTML/CSS, Bulma/Sass, and Django/Python integrations. Delivered a Java prototype for credit recovery workflows, studied networking fundamentals, and completed a capstone focused on designing and implementing a REST API with Django REST Framework.",
						period: "05.2021 — 12.2023",
					},
				],
			},
			stack: {
				title: "Stack",
				categories: {
					languages: "Languages & Runtimes",
					frameworks: "Frameworks & Libraries",
					infrastructure: "Infrastructure & Ecosystem",
				},
			},
			projects: {
				title: "Projects",
				present: "Present",
				viewDetails: "View details",
				viewLive: "View live",
				viewRepo: "Repository",
				timeline: "Timeline",
				status: "Status",
				links: "Links",
				references: "References",
				viewAllCount: "View all projects ({{total}})",
				empty: "No projects yet.",
				searchPlaceholder: "Search projects...",
				privateBadge: "Private repository",
				inProduction: "In production",
				myPart: "My part:",
				publicBadge: "Public",
				noPublicLink:
					"No public repository or demo. This page is the only reference available.",
				back: "Back to projects",
				highlights: "Highlights",
				forClients: "For clients",
				onMyOwn: "On my own",
				archive: "Archive",
				showArchive: "Show archive ({{count}})",
				hideArchive: "Hide archive",
				caseStudy: "Case study",
				quickLook: "Quick look",
				delivers: "What it delivers",
				openCase: "Open full case",
				previousProject: "Previous project",
				nextProject: "Next project",
				sections: "Sections",
				year: "Year",
				project: "Project",
				type: "Type",
				builtWith: "Built with",
				link: "Link",
			},
			contact: {
				title: "Contact",
				description:
					"Need to build or improve a system, or want to discuss an opportunity? Tell me what you have in mind.",
				sendEmail: "Send an email",
			},
			footer: {
				builtBy: "Built by",
			},
		},
	},
	pt: {
		translation: {
			nav: {
				about: "Sobre",
				experience: "Experiência",
				education: "Formação",
				stack: "Stack",
				projects: "Projetos",
				blog: "Blog",
				menu: "Menu",
				contact: "Contato",
			},
			common: {
				backHome: "Início",
				backFeed: "Feed",
				exploreMore: "Explore mais",
				endOfEntry: "Fim da entrada",
				goHome: "Voltar ao início",
				readFullStory: "Ler história completa",
				latestStory: "Última história",
				searchPosts: "Buscar posts...",
				searchTags: "Buscar tags...",
				allTags: "Todas as Tags",
				noResults: "Nenhum resultado encontrado",
				clearFilters: "Limpar todos os filtros",
				minRead: "{{count}} MIN DE LEITURA",
				shareStory: "Compartilhar",
				copyEmail: "E-mail copiado!",
				backToTop: "Voltar ao topo",
				close: "Fechar",
				toggleTheme: "Alternar tema",
				toggleLanguage: "Alternar idioma",
				clearSearch: "Limpar busca",
				copyEmailAction: "Copiar e-mail",
				copied: "Copiado",
				copyEmailFallback: "Selecione o e-mail para copiar",
				enlargedImage: "Imagem ampliada",
				zoomImage: "Ampliar imagem",
				previousImage: "Imagem anterior",
				nextImage: "Próxima imagem",
			},
			hero: {
				replay: "Repetir animações",
				role: "Full-stack com .NET e React",
				introFluid:
					"Crio sistemas web, conecto dispositivos e automatizo tarefas repetitivas. Nos meus projetos, também cuido da infraestrutura.",
				bio: "No <pos>Parió</pos>, integrei a emissão de notas fiscais. Na <office>Eloo Perícias</office>, automatizei a coleta de dados.",
				taglines: ["Full-Stack Developer", ".NET + React", "Above and Beyond"],
				introduction:
					"Desenvolvo sistemas web, integrações e automações para empresas.",
				location: "Localização",
				localTime: "Hora Local",
				currentRole: "Atuação",
				currentRoleValue: "Desenvolvedor Full-Stack",
				currentRoleWhere: "2M/MPE e freelance",
				timezoneHint: "mesmo fuso horário que você",
				ahead: "h à frente",
				behind: "h atrás",
			},
			about: {
				title: "Sobre",
				p1: "Construo sistemas completos: o código junto com o deploy, a infraestrutura e a segurança em volta, não só features isoladas. Atualmente <role>Desenvolvedor Full-Stack</role> na <company>2M/MPE</company>, com <dotnet>.NET</dotnet> e <react>React</react>, construindo sistemas prontos para produção, integrando dispositivos IoT e gerenciando fluxos de dados complexos. Fora do expediente, também atendo clientes como freelancer, com ferramentas como Vue, Astro e Python.",
				p2: "Formado em <course>Análise e Desenvolvimento de Sistemas</course> pela <uni>PUCRS</uni>.",
				p3: "Também cuido da infraestrutura dos meus projetos, automatizo publicações e acompanho a disponibilidade dos serviços.",
				p4: "No meu tempo livre, costumo iterar em novas ideias, assistir anime ou jogar; sempre movido pela curiosidade de criar soluções práticas.",
			},
			experience: {
				title: "Experiência",
				types: {
					clt: "Tempo Integral",
					freelance: "Freelance",
					contract: "Contrato (ad-hoc)",
				},
				current: "Atual",
				years_one: "{{count}} ano",
				years_other: "{{count}} anos",
				months_one: "{{count}} mês",
				months_other: "{{count}} meses",
				items: [
					{
						company: "2M/MPE",
						roles: [
							{
								title: "Desenvolvedor Full-Stack",
								period: "04.2026 — Presente",
								current: true,
								description:
									"Trabalhando com .NET, React e integrações IoT. Focado em monitoramento escalável, eventos em tempo real e infraestrutura de alta performance.",
							},
							{
								title: "Full-Stack Trainee",
								period: "12.2025 — 04.2026",
								description:
									"Iniciei a construção de módulos de monitoramento de segurança e ferramentas de visualização em tempo real para fluxos de trabalho internos e voltados ao cliente.",
							},
						],
					},
					{
						company: "Autônomo",
						roles: [
							{
								title: "Desenvolvedor Full-Stack",
								period: "12.2024 — Presente",
								current: true,
								description:
									"Sistemas web sob medida para clientes, como um PDV de restaurante com emissão de NFC-e, em paralelo ao trabalho na 2M/MPE.",
							},
						],
					},
					{
						company: "Eloo Perícias",
						roles: [
							{
								title: "Desenvolvedor independente",
								period: "05.2022 — Presente",
								current: true,
								description:
									"Projetos de software para a Eloo Perícias, firma de perícia contábil: ferramentas de automação para coleta de dados, relatórios e fluxos financeiros, sistemas web, scripts VBA e, mais recentemente, aplicativos desktop em Rust.",
							},
						],
					},
				],
			},
			education: {
				title: "Formação",
				inProgress: "Em andamento",
				toggleDetails: "Alternar detalhes para {{institution}}",
				items: [
					{
						institution: "PUCRS",
						fullName: "Pontifícia Universidade Católica do Rio Grande do Sul",
						course: "Análise e Desenvolvimento de Sistemas",
						description:
							"Currículo full-stack centrado na entrega de ponta a ponta: React/Vite/MUI no front-end, APIs REST Node.js/TypeScript com Docker e Prisma/SQL no back-end, e arquitetura de microserviços com API Gateway, RabbitMQ e estratégias de cache. Também cobriu engenharia segura com fundamentos de criptografia, modelagem de ameaças STRIDE e práticas orientadas à LGPD.",
						period: "02.2024 — 08.2026",
					},
					{
						institution: "UFSM",
						fullName: "Universidade Federal de Santa Maria",
						course: "Técnico em Informática",
						description:
							"Construção de uma base técnica sólida em modelagem relacional e SQL com PostgreSQL, além de desenvolvimento web prático usando HTML/CSS, Bulma/Sass e integrações Django/Python. Entreguei um protótipo Java para fluxos de recuperação de crédito, estudei fundamentos de redes e completei um TCC focado no design e implementação de uma API REST com Django REST Framework.",
						period: "05.2021 — 12.2023",
					},
				],
			},
			stack: {
				title: "Stack",
				categories: {
					languages: "Linguagens & Runtimes",
					frameworks: "Frameworks & Bibliotecas",
					infrastructure: "Infraestrutura & Ecossistema",
				},
			},
			projects: {
				title: "Projetos",
				present: "Presente",
				viewDetails: "Ver detalhes",
				viewLive: "Ver ao vivo",
				viewRepo: "Repositório",
				timeline: "Linha do tempo",
				status: "Status",
				links: "Links",
				references: "Referências",
				viewAllCount: "Ver todos os projetos ({{total}})",
				empty: "Nenhum projeto ainda.",
				searchPlaceholder: "Buscar projetos...",
				privateBadge: "Repositório privado",
				inProduction: "Em produção",
				myPart: "Minha parte:",
				publicBadge: "Público",
				noPublicLink:
					"Sem repositório ou demo pública. Esta página é a única referência disponível.",
				back: "Voltar pra projetos",
				highlights: "Destaques",
				forClients: "Para clientes",
				onMyOwn: "Por conta própria",
				archive: "Arquivo",
				showArchive: "Ver arquivo ({{count}})",
				hideArchive: "Fechar arquivo",
				caseStudy: "Estudo de caso",
				quickLook: "Visualização rápida",
				delivers: "O que entrega",
				openCase: "Abrir estudo completo",
				previousProject: "Projeto anterior",
				nextProject: "Próximo projeto",
				sections: "Seções",
				year: "Ano",
				project: "Projeto",
				type: "Tipo",
				builtWith: "Feito com",
				link: "Link",
			},
			contact: {
				title: "Contato",
				description:
					"Precisa criar ou evoluir um sistema, ou quer conversar sobre uma oportunidade? Me conte o que você tem em mente.",
				sendEmail: "Enviar um e-mail",
			},
			footer: {
				builtBy: "Desenvolvido por",
			},
		},
	},
};

// lng is pinned to the prerendered fallback so the client's first hydration
// pass matches the static HTML exactly (dist/ ships pre-rendered English
// per scripts/prerender.mjs). The visitor's real language is detected and
// applied afterward, from a client-only effect (see applyDetectedLanguage
// below) so it's a normal post-hydration update instead of a mismatch
// React has to reconcile on mount.
i18n.use(initReactI18next).init({
	resources,
	lng: "en",
	fallbackLng: "en",
	interpolation: {
		escapeValue: false,
	},
});

export function applyDetectedLanguage() {
	if (typeof window === "undefined") return;

	const detector = new LanguageDetector();
	detector.init(
		{ languageUtils: i18n.services.languageUtils },
		{
			order: ["querystring", "localStorage", "navigator"],
			caches: ["localStorage"],
		},
	);

	// Replicates what wiring LanguageDetector as an i18next plugin does
	// automatically, since it's used standalone here to keep it out of
	// the init/hydration path (see comment above).
	i18n.on("languageChanged", (lng) => {
		detector.cacheUserLanguage(lng);
		document.documentElement.lang = lng.startsWith("pt") ? "pt-BR" : "en";
	});

	const detected = detector.detect();
	const lng = Array.isArray(detected) ? detected[0] : detected;
	if (!lng) return;

	const normalized = lng.startsWith("pt") ? "pt" : "en";
	if (normalized !== i18n.language) {
		i18n.changeLanguage(normalized);
	}
}

export default i18n;
