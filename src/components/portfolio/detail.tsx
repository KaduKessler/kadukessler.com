import {
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	Copy,
	Expand,
	X,
} from "lucide-react";
import { Dialog } from "radix-ui";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectDemo } from "@/components/sections/project-demo";
import type { ProjectMeta } from "@/lib/projects";
import { useCopy } from "./copy";
import { englishStories, stories } from "./stories";

function Screens({ p }: { p: ProjectMeta }) {
	const l = useCopy();
	const [index, setIndex] = useState(0);
	const start = useRef<[number, number] | null>(null);
	const shots =
		p.cover && ["eloo-offices", "eloo-pericias-site"].includes(p.slug)
			? [{ src: p.cover, alt: p.coverAlt || p.title }, ...p.shots]
			: p.shots;
	if (!shots.length)
		return (
			<div className="detail-demo">
				<ProjectDemo slug={p.slug} play={0} />
				<small>{l("Simulação", "Demo")}</small>
			</div>
		);
	const shot = shots[index];
	const move = (d: number) =>
		setIndex((i) => (i + d + shots.length) % shots.length);
	const navigate = (e: React.KeyboardEvent) => {
		if (
			e.altKey ||
			e.metaKey ||
			e.ctrlKey ||
			!["ArrowLeft", "ArrowRight"].includes(e.key)
		)
			return;
		e.stopPropagation();
		e.preventDefault();
		move(e.key === "ArrowLeft" ? -1 : 1);
	};
	const gallery = (expanded: boolean) => (
		<section
			aria-label={l("Telas do projeto", "Project screenshots")}
			className="detail-gallery"
			onKeyDown={navigate}
			onTouchStart={(e) => {
				const t = e.touches[0];
				start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
			}}
			onTouchEnd={(e) => {
				const origin = start.current;
				start.current = null;
				if (!origin) return;
				const t = e.changedTouches[0],
					dx = t.clientX - origin[0];
				if (Math.abs(dx) > Math.max(44, Math.abs(t.clientY - origin[1]) * 1.5))
					move(dx < 0 ? 1 : -1);
			}}
		>
			{expanded ? (
				<img src={shot.src} alt={shot.alt} />
			) : (
				<Dialog.Trigger
					className="detail-expand"
					aria-label={l("Ampliar tela", "Enlarge screenshot")}
				>
					<img src={shot.src} alt={shot.alt} />
					<Expand size={18} />
				</Dialog.Trigger>
			)}
			<div className="detail-controls">
				{shots.length > 1 && (
					<button
						type="button"
						aria-label={l("Tela anterior", "Previous screenshot")}
						onClick={() => move(-1)}
					>
						<ChevronLeft />
					</button>
				)}
				<span aria-live="polite">
					{index + 1} / {shots.length} · {shot.alt}
				</span>
				{shots.length > 1 && (
					<button
						type="button"
						aria-label={l("Próxima tela", "Next screenshot")}
						onClick={() => move(1)}
					>
						<ChevronRight />
					</button>
				)}
			</div>
		</section>
	);
	return (
		<Dialog.Root>
			{gallery(false)}
			<Dialog.Portal>
				<Dialog.Overlay className="fixed inset-0 z-[80] bg-black/95" />
				<Dialog.Content
					className="detail-zoom"
					onKeyDown={navigate}
					aria-describedby={undefined}
				>
					<Dialog.Title className="sr-only">{p.title}</Dialog.Title>
					<Dialog.Close
						aria-label={l("Fechar ampliação", "Close enlarged view")}
					>
						<X />
					</Dialog.Close>
					{gallery(true)}
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}

export function Detail({ project: p }: { project: ProjectMeta }) {
	const l = useCopy();
	const [copy, setCopy] = useState(l("Copiar link", "Copy link"));
	const [problem, role] = (l("pt", "en") === "pt" ? stories : englishStories)[
		p.slug
	] ?? [p.outcome, p.summary];
	return (
		<div className="project-detail">
			<Screens p={p} />
			<div className="detail-copy">
				<Dialog.Title>{p.title}</Dialog.Title>
				<Dialog.Description>{problem}</Dialog.Description>
				<h3>{l("Minha contribuição", "My contribution")}</h3>
				<p>{role}</p>
				<h3>{l("O que entreguei", "What I delivered")}</h3>
				<ul>
					{p.delivers.map((line) => (
						<li key={line}>{line}</li>
					))}
				</ul>
				<div className="detail-links">
					<Link to={`/projects/${p.slug}`}>
						{l("Ver estudo completo", "View case study")}{" "}
						<ArrowUpRight size={15} />
					</Link>
					{p.demo && (
						<a href={p.demo} target="_blank" rel="noreferrer">
							{l("Visitar site", "Visit site")}
						</a>
					)}
					{p.repo && (
						<a href={p.repo} target="_blank" rel="noreferrer">
							{l("Repositório", "Repository")}
						</a>
					)}
					<button
						type="button"
						aria-live="polite"
						onClick={async () => {
							try {
								await navigator.clipboard.writeText(location.href);
								setCopy(l("Link copiado", "Link copied"));
							} catch {
								setCopy(
									l(
										"Copie o endereço no navegador",
										"Copy the URL from the address bar",
									),
								);
							}
						}}
					>
						<Copy size={15} />
						{copy}
					</button>
				</div>
			</div>
		</div>
	);
}
