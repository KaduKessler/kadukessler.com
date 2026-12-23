import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useCopy } from "@/components/portfolio/copy";

import { accentStyle } from "@/components/sections/project-cards";
import { ProjectDemo } from "@/components/sections/project-demo";
import { LanguageReveal } from "@/components/ui/language-reveal";
import { getAllProjects, type ProjectMeta } from "@/lib/projects";
import "./home-projects.css";
export const outcomes: Record<string, [string, string]> = {
	"pdv-fiscal": [
		"Integrei a emissão de notas fiscais ao caixa que o restaurante já usava.",
		"I added tax receipts to the restaurant’s existing checkout.",
	],
	saldin: [
		"Uma foto da conta vira cobranças por Pix para cada pessoa.",
		"A photo of the bill becomes a Pix request for each person.",
	],
	"nutri-adelaine": [
		"Pacientes conhecem a nutricionista e agendam pelo WhatsApp.",
		"Patients meet the nutritionist and book via WhatsApp.",
	],
	"bdk-hub": [
		"Amigos assistem juntos, e cada um ajusta o volume de quem transmite.",
		"Friends watch together, and each one sets the volume of every stream.",
	],
	"anthro-lab": [
		"A equipe importa a planilha sem redigitar cada registro no WHO Anthro.",
		"Teams import a spreadsheet without retyping each entry in WHO Anthro.",
	],
	"eloo-offices-agenda": [
		"A equipe evita reservas em conflito e acompanha os pagamentos.",
		"Staff prevent double bookings and track payments.",
	],
};
export const extra = ["bdk-hub", "anthro-lab", "eloo-offices-agenda"];

function Miniature({ slug }: { slug: string }) {
	const ref = useRef<SVGSVGElement>(null);
	const shown = useInView(ref, { once: true, amount: 0.55 });
	return (
		<svg
			ref={ref}
			aria-hidden="true"
			viewBox="0 0 160 92"
			className="hp-mini"
			data-shown={shown}
		>
			{slug === "bdk-hub" ? (
				<>
					<defs>
						<linearGradient id="hp-sunset" x2="0" y2="1">
							<stop stopColor="#4f3765" />
							<stop offset=".65" stopColor="#ec8355" />
							<stop offset="1" stopColor="#ffcc84" />
						</linearGradient>
					</defs>
					<rect width="160" height="92" fill="#1b151d" />
					<path fill="url(#hp-sunset)" d="M0 0H160V64H0Z" />
					<circle cx="110" cy="32" r="14" fill="#ffdf99" />
					<path
						fill="#a74f4c"
						d="M0 45 26 21 72 48 92 35 112 41 146 19 160 34V64H0Z"
					/>
					<path fill="#49283d" d="M0 29 46 45 73 36 103 52 160 26V64H0Z" />
					<path fill="#1b151d" d="M0 40 56 55 120 48 160 39V64H0Z" />
					<path stroke="#ffffff38" strokeWidth="3" d="M10 60H150" />
					<path
						className="hp-playback"
						stroke="#ffb167"
						strokeWidth="3"
						d="M10 60H104"
					/>
					{["#ffbb78", "#eae9ff", "#bda4ff"].map((color, i) => (
						<g key={color} transform={`translate(${20 + i * 18} 76)`}>
							<circle r="10" fill={color} stroke="#1b151d" strokeWidth="2" />
							<circle cy="-2" r="3" fill="#382538" />
							<path d="M-5 5Q0-3 5 5Q0 9-5 5" fill="#382538" />
						</g>
					))}
					<path
						stroke="#ffbd80"
						strokeWidth="3"
						strokeLinecap="round"
						d="M122 74V78M128 71V81M134 68V84M140 72V80M146 74V78"
					/>
				</>
			) : slug === "anthro-lab" ? (
				<>
					<rect width="160" height="92" fill="#102136" />
					{[0, 1, 2].map((i) => (
						<g key={i} transform={`translate(10 ${10 + i * 25})`}>
							<rect width="140" height="21" rx="5" fill="#203855" />
							<path
								stroke="#8ecaff"
								strokeWidth="5"
								strokeLinecap="round"
								d={`M11 10.5h${[31, 42, 36][i]} M72 10.5h22`}
							/>
							{i === 1 && (
								<g className="hp-missing">
									<rect x="63" width="77" height="21" rx="5" fill="#503644" />
									<path
										stroke="#ffad88"
										strokeWidth="2.5"
										strokeLinecap="round"
										d="M77 11h12 M123 5v6m0 4v.1"
									/>
								</g>
							)}
							<path
								className={i === 1 ? "hp-fixed" : undefined}
								fill="none"
								stroke="#78e8bd"
								strokeWidth="3"
								strokeLinejoin="round"
								strokeLinecap="round"
								d="M117 10l4 4 8-8"
							/>
						</g>
					))}
				</>
			) : (
				<>
					<rect width="160" height="92" fill="#211d1d" />
					<path
						stroke="#534342"
						fill="none"
						d="M10 24H150M10 44H150M10 64H150M38 8V84M66 8V84M94 8V84M122 8V84"
					/>
					{[24, 52, 80, 108, 136].map((x) => (
						<circle
							key={x}
							cx={x}
							cy="14"
							r="3"
							fill={x === 80 ? "#ffad63" : "#998888"}
						/>
					))}
					<rect
						className="hp-slot"
						x="11"
						y="27"
						rx="4"
						width="53"
						height="14"
						fill="#739ed9"
					/>
					<rect
						className="hp-slot"
						x="68"
						y="47"
						rx="4"
						width="52"
						height="14"
						fill="#ffac68"
					/>
					<rect
						className="hp-slot"
						x="96"
						y="67"
						rx="4"
						width="53"
						height="14"
						fill="#739ed9"
					/>
				</>
			)}
		</svg>
	);
}
export function HomeCard({
	project: p,

	compact,
	mini,
}: {
	project: ProjectMeta;

	compact: boolean;
	mini: boolean;
}) {
	const l = useCopy();
	const card = useRef<HTMLElement>(null);
	const [play, setPlay] = useState(0);
	// A replay never cuts off a demo that is still running.
	const replay = () => {
		const running = card.current
			?.querySelector(".demo-wrap")
			?.getAnimations({ subtree: true })
			.some((animation) => animation.playState === "running");
		if (!running) setPlay((previous) => previous + 1);
	};
	// Without a mouse, the demo replays after the card leaves the screen.
	useEffect(() => {
		const element = card.current;
		if (mini || !element || matchMedia("(hover: hover)").matches) return;
		let seen = false;
		let left = false;
		const observer = new IntersectionObserver(
			([entry]) => {
				// Opening another page hides the card; that is not scrolling past it.
				if (!entry.isIntersecting)
					left = seen && element.getClientRects().length > 0;
				else if (entry.intersectionRatio >= 0.45) {
					if (left) setPlay((previous) => previous + 1);
					seen = true;
					left = false;
				}
			},
			{ threshold: [0, 0.45] },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [mini]);
	const title = (
		<h3>
			<span data-morph-title>{p.title}</span>
			<ArrowUpRight size={16} aria-hidden />
		</h3>
	);
	const summary = <p>{l(...outcomes[p.slug])}</p>;
	const to = { pathname: `/projects/${p.slug}` };

	return (
		<article
			ref={card}
			data-morph={p.slug}
			className={compact ? "hp-row" : "hp-card"}
			style={accentStyle(p)}
		>
			<Link
				to={to}
				onPointerEnter={(e) => {
					// A page changing under a still mouse is not someone pointing at it.
					const moved = e.movementX || e.movementY;
					if (!mini && moved && e.pointerType === "mouse") replay();
				}}
				onFocus={(e) => {
					if (!mini && e.currentTarget.matches(":focus-visible")) replay();
				}}
			>
				{mini ? (
					<Miniature slug={p.slug} />
				) : (
					<ProjectDemo slug={p.slug} play={play} />
				)}
				<div>
					<span className="sr-only">
						{l("Ver estudo de ", "View case study for ")}
					</span>
					{title}
					{summary}
				</div>
			</Link>
		</article>
	);
}

function preloadPortfolio() {
	void import("@/components/pages/projects").catch(() => {
		// Navigation will retry the import if the network was unavailable.
	});
}

export function Projects() {
	const { t, i18n } = useTranslation();
	const all = getAllProjects(i18n.language.startsWith("pt") ? "pt" : "en");
	const slugs = ["pdv-fiscal", "saldin", "nutri-adelaine", ...extra];
	if (!all.length) return null;
	return (
		<section className="flex flex-col gap-6">
			<h2 className="text-2xl font-semibold tracking-tight">
				<LanguageReveal inline>{t("projects.title")}</LanguageReveal>
			</h2>
			<div className="hp-list" data-variant="C3">
				{slugs.map((slug) => {
					const project = all.find((item) => item.slug === slug);
					const compact = extra.includes(slug);
					return (
						project && (
							<HomeCard
								key={slug}
								project={project}
								compact={compact}
								mini={compact}
							/>
						)
					);
				})}
			</div>
			<AllProjectsLink total={all.length} />
		</section>
	);
}
export function AllProjectsLink({ total }: { total: number }) {
	const { t } = useTranslation();
	const ref = useRef<HTMLAnchorElement>(null);
	const near = useInView(ref, { once: true, margin: "300px 0px" });
	useEffect(() => {
		if (
			near &&
			!(navigator as Navigator & { connection?: { saveData?: boolean } })
				.connection?.saveData
		)
			preloadPortfolio();
	}, [near]);
	return (
		<Link
			ref={ref}
			id="all-projects"
			onPointerEnter={preloadPortfolio}
			onFocus={preloadPortfolio}
			to="/projects"
			className="group flex min-h-14 scroll-mt-6 items-center justify-center gap-2 rounded-xl border border-dashed border-border text-sm font-medium text-muted-foreground transition-colors hover:border-muted-foreground/40 hover:bg-muted/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
		>
			<LanguageReveal inline>
				{t("projects.viewAllCount", { total })}
			</LanguageReveal>
			<ArrowRight
				aria-hidden="true"
				className="size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
			/>
		</Link>
	);
}
