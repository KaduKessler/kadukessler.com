import { useEffect, useState } from "react";
import { ProjectQuickLook } from "@/components/sections/project-quick-look";
import type { ProjectMeta } from "@/lib/projects";
import { Detail, DetailActions } from "./detail";
import { Interactive } from "./interactive";
export type Group = { id: string; label: string; items: ProjectMeta[] };
export type LayoutProps = {
	items: ProjectMeta[];
	open: (slug: string, from: HTMLElement) => void;
};
export function groupProjects(items: ProjectMeta[], pt: boolean) {
	const categories = [
		[
			"sites",
			pt ? "Sites" : "Websites",
			["eloo-offices", "eloo-pericias-site"],
		],
		[
			"sistemas",
			pt ? "Sistemas" : "Systems",
			["eloo-offices-agenda", "bdk-hub", "medidas-pessoais", "imediato"],
		],
		[
			"ferramentas",
			pt ? "Ferramentas e automações" : "Tools and automation",
			[
				"transcritor",
				"anthro-lab",
				"mvp-honorarios",
				"extrator-autos",
				"eloo-contracheques",
				"spotify-widget",
			],
		],
	] as const;
	const groups: Group[] = categories
		.map(([id, label, slugs]) => ({
			id,
			label,
			items: slugs.flatMap((slug) => items.filter((p) => p.slug === slug)),
		}))
		.filter((g) => g.items.length);
	const rest = items.filter((p) => !groups.some((g) => g.items.includes(p)));
	if (rest.length)
		groups.push({
			id: "other",
			label: pt ? "Outros projetos" : "Other projects",
			items: rest,
		});
	return groups;
}
export function Collection({
	groups,
	active,
}: {
	groups: Group[];
	active: boolean;
}) {
	const projects = groups.flatMap((g) => g.items);
	const [slug, select] = useState<string | null>(null);
	useEffect(() => {
		select(active ? new URL(location.href).searchParams.get("project") : null);
	}, [active]);
	function setSlug(id: string | null) {
		select(id);

		const url = new URL(location.href);
		if (id) url.searchParams.set("project", id);
		else url.searchParams.delete("project");
		history.replaceState(history.state, "", url);
	}
	const [trigger, setTrigger] = useState<HTMLElement | null>(null);

	return (
		<div id="trabalhos" className="collection layout-3">
			{/* Leaves with the page: it must not close on top of the next one. */}
			{active && (
				<ProjectQuickLook
					slug={slug}
					projects={projects}
					Content={Detail}
					Footer={DetailActions}
					onSlugChange={setSlug}
					returnFocus={trigger}
				/>
			)}
			{groups.map((g, i) => (
				<section key={g.id} id={g.id} aria-label={g.label}>
					<h2>
						<span>0{i + 1}</span>
						{g.label}
					</h2>
					<Interactive
						items={g.items}
						open={(id, el) => {
							setTrigger(el);
							setSlug(id);
						}}
					/>
				</section>
			))}
		</div>
	);
}
