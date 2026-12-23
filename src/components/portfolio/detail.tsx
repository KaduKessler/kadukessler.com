import {
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	Copy,
	Expand,
	X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Dialog } from "radix-ui";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProjectDemo } from "@/components/sections/project-demo";
import type { ProjectMeta } from "@/lib/projects";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { useCopy } from "./copy";
import { englishStories, stories } from "./stories";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

function Screens({ p }: { p: ProjectMeta }) {
	const l = useCopy();
	const reduced = usePrefersReducedMotion();
	const [index, setIndex] = useState(0);
	const [shown, setShown] = useState(0);
	const [loaded, setLoaded] = useState<ReadonlySet<string>>(() => new Set());
	const [zoom, setZoom] = useState(false);
	const zoomTrigger = useRef<HTMLButtonElement>(null);
	const start = useRef<[number, number] | null>(null);
	const swiped = useRef(false);
	const shots =
		p.cover && ["eloo-offices", "eloo-pericias-site"].includes(p.slug)
			? [{ src: p.cover, alt: p.coverAlt || p.title }, ...p.shots]
			: p.shots;
	const selected = shots[index]?.src;
	useLayoutEffect(() => {
		if (selected && loaded.has(selected)) setShown(index);
	}, [index, selected, loaded]);
	if (!shots.length)
		return (
			<section className="detail-gallery" aria-label={l("Simulação", "Demo")}>
				<div className="detail-demo" data-morph-media="">
					<ProjectDemo slug={p.slug} play={0} />
				</div>
				<div className="detail-controls">
					<span>{l("Simulação", "Demo")}</span>
				</div>
			</section>
		);
	const shot = shots[shown];
	const images = () =>
		shots.map((item, i) => (
			<img
				key={item.src}
				src={item.src}
				alt={item.alt}
				aria-hidden={i !== shown}
				data-visible={i === shown}
				decoding="async"
				loading={i === index ? "eager" : "lazy"}
				onLoad={() =>
					setLoaded((current) =>
						current.has(item.src) ? current : new Set([...current, item.src]),
					)
				}
			/>
		));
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
				swiped.current = false;
				const t = e.touches[0];
				start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
			}}
			onTouchCancel={() => {
				start.current = null;
			}}
			onTouchEnd={(e) => {
				const origin = start.current;
				start.current = null;
				if (!origin) return;
				const t = e.changedTouches[0],
					dx = t.clientX - origin[0];
				if (
					Math.abs(dx) > Math.max(44, Math.abs(t.clientY - origin[1]) * 1.5)
				) {
					swiped.current = true;
					move(dx < 0 ? 1 : -1);
				}
			}}
		>
			{expanded ? (
				<div className="detail-images">{images()}</div>
			) : (
				<Dialog.Trigger
					ref={zoomTrigger}
					className="detail-expand"
					data-morph-media=""
					aria-label={l("Ampliar tela", "Enlarge screenshot")}
					onClick={(e) => {
						if (swiped.current && e.detail > 0) e.preventDefault();
						swiped.current = false;
					}}
				>
					<span className="detail-images">{images()}</span>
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
					{shown + 1} / {shots.length} · {shot.alt}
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
		<Dialog.Root open={zoom} onOpenChange={setZoom}>
			{gallery(false)}
			<AnimatePresence>
				{zoom && (
					<Dialog.Portal forceMount>
						<Dialog.Overlay asChild forceMount>
							<motion.div
								data-detail-zoom-layer=""
								className="fixed inset-0 z-[80] bg-black/95"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: reduced ? 0 : 0.18, ease: EASE_OUT }}
							/>
						</Dialog.Overlay>
						<Dialog.Content
							asChild
							forceMount
							onInteractOutside={(event) => {
								if (
									event.target instanceof Node &&
									zoomTrigger.current?.contains(event.target)
								)
									event.preventDefault();
							}}
							onKeyDown={(event) => {
								if (event.key === "Escape") {
									event.preventDefault();
									event.stopPropagation();
									setZoom(false);
									return;
								}
								navigate(event);
							}}
							aria-describedby={undefined}
						>
							<motion.div
								data-detail-zoom-layer=""
								className="detail-zoom"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: reduced ? 0 : 0.18, ease: EASE_OUT }}
							>
								<Dialog.Title className="sr-only">{p.title}</Dialog.Title>
								<Dialog.Close
									data-detail-zoom-close=""
									aria-label={l("Fechar ampliação", "Close enlarged view")}
								>
									<X />
								</Dialog.Close>
								<motion.div
									className="detail-zoom-media"
									initial={{ scale: reduced ? 1 : 0.97 }}
									animate={{ scale: 1 }}
									exit={{ scale: reduced ? 1 : 0.98 }}
									transition={{ duration: reduced ? 0 : 0.18, ease: EASE_OUT }}
								>
									{gallery(true)}
								</motion.div>
							</motion.div>
						</Dialog.Content>
					</Dialog.Portal>
				)}
			</AnimatePresence>
		</Dialog.Root>
	);
}

export function Detail({ project: p }: { project: ProjectMeta }) {
	const l = useCopy();
	const [problem, role] = (l("pt", "en") === "pt" ? stories : englishStories)[
		p.slug
	] ?? [p.outcome, p.summary];
	return (
		<div className="project-detail">
			<Screens p={p} />
			<div className="detail-copy">
				<Dialog.Title>
					<span data-morph-title>{p.title}</span>
				</Dialog.Title>
				<Dialog.Description>{problem}</Dialog.Description>
				<h3>{l("Minha contribuição", "My contribution")}</h3>
				<p>{role}</p>
				<h3>{l("O que entreguei", "What I delivered")}</h3>
				<ul>
					{p.delivers.map((line) => (
						<li key={line}>{line}</li>
					))}
				</ul>
			</div>
		</div>
	);
}

export function DetailActions({ project: p }: { project: ProjectMeta }) {
	const l = useCopy();
	const [copy, setCopy] = useState(l("Copiar link", "Copy link"));
	return (
		<footer className="detail-links">
			<Link
				to={`/projects/${p.slug}`}
				onClick={(e) => {
					if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
					// Coming back lands on the card, not on this preview again.
					const url = new URL(location.href);
					url.searchParams.delete("project");
					history.replaceState(history.state, "", url);
				}}
			>
				{l("Ver estudo completo", "View case study")} <ArrowUpRight size={15} />
			</Link>
			<div className="detail-secondary">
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
							setCopy(l("Falha ao copiar", "Copy failed"));
						}
					}}
				>
					<Copy size={15} />
					{copy}
				</button>
			</div>
		</footer>
	);
}
