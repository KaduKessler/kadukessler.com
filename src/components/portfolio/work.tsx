import { Eye } from "lucide-react";
import type { ReactNode } from "react";
import { accentStyle } from "@/components/sections/project-cards";
import { ProjectDemo } from "@/components/sections/project-demo";
import { localePath } from "@/lib/locale";
import type { ProjectMeta } from "@/lib/projects";
import type { LayoutProps } from "./collection";
import { useCopy } from "./copy";
export function Media({ p, real = false }: { p: ProjectMeta; real?: boolean }) {
	if (!real || !p.shots.length) return <ProjectDemo slug={p.slug} play={0} />;
	const first =
		p.slug === "eloo-offices" || p.slug === "eloo-pericias-site"
			? p.cover
			: p.shots[0].src;
	const next = p.shots.find((s) => s.src !== first)?.src ?? p.cover;
	return (
		<div className="work-photo">
			<img loading="lazy" src={first} alt="" />
			{next && next !== first && <img loading="lazy" src={next} alt="" />}
		</div>
	);
}
export function WorkLink({
	p,
	open,
	children,
	card = false,
}: {
	/** The link is the whole card. */
	card?: boolean;
	p: ProjectMeta;
	open: LayoutProps["open"];
	children: ReactNode;
}) {
	const l = useCopy();
	return (
		<a
			href={localePath(`/projects/${p.slug}`, l("pt", "en"))}
			className="work-link"
			data-morph={card ? p.slug : undefined}
			style={accentStyle(p)}
			aria-label={`${l("Prévia de", "Quick look at")} ${p.title}`}
			title={l("Ver prévia", "Quick look")}
			aria-haspopup="dialog"
			onClick={(e) => {
				if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
				e.preventDefault();
				open(p.slug, e.currentTarget);
			}}
		>
			{children}
		</a>
	);
}
export function Caption({ p }: { p: ProjectMeta }) {
	return (
		<div className="work-caption">
			<h3>
				<span data-morph-title>{p.title}</span>
				<Eye size={17} />
			</h3>
			<p>{p.outcome}</p>
			<small>
				{p.type} · {p.periodStart.slice(-4)}
			</small>
		</div>
	);
}
