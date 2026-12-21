import {
	Activity,
	ArrowUpRight,
	Calculator,
	CalendarDays,
	Check,
	Download,
	Eye,
	Files,
	Images,
	Music2,
	Pause,
	Play,
	RotateCcw,
	Ruler,
	Volume2,
	VolumeX,
} from "lucide-react";
import { useState } from "react";
import { accentStyle } from "@/components/sections/project-cards";
import type { LayoutProps } from "./collection";
import { useCopy } from "./copy";
import { Anthro, Transcriber } from "./samples";
import { Caption, Media, WorkLink } from "./work";

const hours = ["09:00", "10:00", "11:00"];
const occupied = new Set([1, 3, 8]);
function Booking() {
	const l = useCopy();
	const days = [
		l("Seg 12", "Mon 12"),
		l("Ter 13", "Tue 13"),
		l("Qua 14", "Wed 14"),
	];
	const [slot, setSlot] = useState<number | null>(null);
	const [confirmed, confirm] = useState(false);
	const selected =
		slot !== null
			? `${days[slot % 3]} · ${hours[Math.floor(slot / 3)]}`
			: l("Escolha um horário", "Pick a time");
	return (
		<div className="booking-sample">
			<div className="booking-heading">
				<CalendarDays size={18} /> {l("Sala de reuniões", "Meeting room")}{" "}
				<small>{l("Simulação", "Demo")}</small>
			</div>
			<div className="booking-slots">
				{days.map((d) => (
					<span key={d}>{d}</span>
				))}
				{hours.flatMap((hour, i) =>
					days.map((day, j) => {
						const id = i * 3 + j;
						const busy = occupied.has(id);
						return (
							<button
								key={id}
								type="button"
								disabled={busy || confirmed}
								aria-label={`${day}, ${hour}${busy ? l(", ocupado", ", booked") : ""}`}
								aria-pressed={slot === id}
								onClick={() => setSlot(id)}
							>
								{busy ? (
									l("Ocupado", "Booked")
								) : confirmed && slot === id ? (
									<Check size={17} />
								) : (
									hour
								)}
							</button>
						);
					}),
				)}
			</div>
			<div className="booking-footer">
				<div role="status">
					<strong>
						{confirmed
							? l("Reserva confirmada", "Booking confirmed")
							: l("Horário", "Time")}
					</strong>
					{selected}
				</div>
				<button
					type="button"
					disabled={slot === null}
					onClick={() => {
						if (confirmed) setSlot(null);
						confirm(!confirmed);
					}}
				>
					{confirmed ? (
						<>
							<RotateCcw size={14} /> {l("Reiniciar", "Reset")}
						</>
					) : (
						l("Reservar", "Book")
					)}
				</button>
			</div>
		</div>
	);
}

type CardProps = { p: LayoutProps["items"][number]; open: LayoutProps["open"] };
function PairCard({ p, open }: CardProps) {
	const l = useCopy();
	const [alternate, toggle] = useState(false);
	const site = p.slug.startsWith("eloo-");
	const real = site !== alternate;
	const Demo = p.slug === "transcritor" ? Transcriber : Anthro;
	return (
		<article className="paired-card" style={accentStyle(p)}>
			{!site && (
				<div className="sample-window">
					<div inert={real} className="scene-swap">
						<Demo visible={!real} />
					</div>
					<div inert={!real} className="scene-swap">
						<Media p={p} real />
					</div>
				</div>
			)}
			<WorkLink p={p} open={open}>
				{site && (
					<div className="site-layers">
						<div className="scene-swap" inert={!real}>
							<Media p={p} real />
						</div>
						<div className="scene-swap" inert={real}>
							<Media p={p} />
						</div>
					</div>
				)}
				<Caption p={p} />
			</WorkLink>
			<button
				type="button"
				className="change-media"
				aria-label={`${real ? l("Ver demonstração de", "Show demo of") : l("Ver tela real de", "Show screenshot of")} ${p.title}`}
				onClick={() => toggle(!alternate)}
			>
				{real ? (
					<>
						<Play size={14} /> {l("Ver demo", "Demo")}
					</>
				) : (
					<>
						<Images size={14} /> {l("Tela real", "Screenshot")}
					</>
				)}
			</button>
		</article>
	);
}
function WatchRoom({ active }: { active: boolean }) {
	const l = useCopy();
	const [paused, pause] = useState(false);
	const [volume, setVolume] = useState(65);
	return (
		<div className="watch-room scene-swap" inert={!active}>
			<header>
				{l("Cinema de sexta", "Friday cinema")}{" "}
				<small>{l("Simulação · 3 na sala", "Demo · 3 watching")}</small>
			</header>
			<div className="cinema" data-paused={paused || !active}>
				<i />
			</div>
			<div>
				<button
					type="button"
					onClick={() => pause(!paused)}
					aria-label={paused ? l("Reproduzir", "Play") : l("Pausar", "Pause")}
				>
					{paused ? <Play size={17} /> : <Pause size={17} />}
				</button>
				<label>
					{volume ? <Volume2 size={16} /> : <VolumeX size={16} />} Ana
					<input
						type="range"
						aria-label={l(
							"Volume de Ana na simulação",
							"Ana’s volume in the demo",
						)}
						value={volume}
						onChange={(e) => setVolume(Number(e.target.value))}
					/>
					<output>{volume}%</output>
				</label>
			</div>
		</div>
	);
}
function Cinema({ p, open }: CardProps) {
	const l = useCopy();
	const [index, setIndex] = useState(0);

	return (
		<article className="cinema-card">
			<div className="cinema-stills">
				<div className="cinema-tabs">
					{[
						l("Assistir", "Watch"),
						l("Sala", "Room"),
						l("Perfil", "Profile"),
						"Minecraft",
					].map((label, i) => (
						<button
							key={label}
							type="button"
							aria-pressed={index === i}
							onClick={() => setIndex(i)}
						>
							{label}
						</button>
					))}
				</div>
				<div className="cinema-layers">
					<WatchRoom active={index === 0} />
					{p.shots.map((shot, i) => (
						<img
							key={shot.src}
							inert={index !== i + 1}
							className="scene-swap"
							src={shot.src}
							alt={shot.alt}
							loading="lazy"
						/>
					))}
				</div>
			</div>
			<WorkLink p={p} open={open}>
				<div className="lead-copy">
					<small>{l("Comunidade no Discord", "Discord community")}</small>
					<h3>{p.title}</h3>
					<p>
						{l(
							"Criei salas para assistir a vídeos com amigos do Discord. Cada pessoa escolhe quais telas acompanhar e ajusta o volume de cada participante.",
							"I built rooms for watching videos with friends on Discord. Everyone can pick which streams to watch and adjust the volume for each person.",
						)}
					</p>
					<span>
						{l("Ver prévia", "Quick look")} <Eye size={16} />
					</span>
				</div>
			</WorkLink>
		</article>
	);
}
const compactIcons = {
	"medidas-pessoais": Ruler,
	imediato: Activity,
	"mvp-honorarios": Calculator,
	"extrator-autos": Download,
	"eloo-contracheques": Files,
	"spotify-widget": Music2,
};

function CompactCard({ p, open }: CardProps) {
	const Icon = compactIcons[p.slug as keyof typeof compactIcons] ?? Files;
	return (
		<WorkLink p={p} open={open}>
			<div className="compact-preview">
				<Media p={p} />
			</div>
			<div
				className="compact-mobile-preview"
				aria-hidden="true"
				data-project={p.slug}
			>
				<Icon size={20} strokeWidth={1.7} />
				<span>
					<i />
					<i />
					<i />
				</span>
			</div>
			<Caption p={p} />
		</WorkLink>
	);
}
export function Interactive({ items, open }: LayoutProps) {
	const l = useCopy();
	const pair = items.filter((p) =>
		[
			"eloo-offices",
			"eloo-pericias-site",
			"transcritor",
			"anthro-lab",
		].includes(p.slug),
	);
	const agenda = items.find((p) => p.slug === "eloo-offices-agenda");
	const hub = items.find((p) => p.slug === "bdk-hub");
	const rows = items.filter(
		(p) => !pair.includes(p) && p !== agenda && p !== hub,
	);
	return (
		<>
			{pair.length > 0 && (
				<div className="paired-grid">
					{pair.map((p) => (
						<PairCard key={p.slug} p={p} open={open} />
					))}
				</div>
			)}
			{agenda && (
				<article className="agenda-feature">
					<WorkLink p={agenda} open={open}>
						<div className="lead-copy">
							<small>
								{l("Gestão de coworking", "Coworking management")} ·{" "}
								{agenda.periodStart.slice(-4)}
							</small>
							<h3>{agenda.title}</h3>
							<p>{agenda.outcome}</p>
							<span>
								{l("Ver prévia", "Quick look")} <Eye size={16} />
							</span>
						</div>
					</WorkLink>
					<Booking />
				</article>
			)}
			{hub && <Cinema p={hub} open={open} />}
			{rows.length > 0 && (
				<div className="compact-grid">
					{rows.map((p) => (
						<CompactCard key={p.slug} p={p} open={open} />
					))}
				</div>
			)}
		</>
	);
}
export function ContactLink() {
	const l = useCopy();
	return (
		<footer className="end-contact">
			<h2>{l("Tem um projeto em mente?", "Have a project in mind?")}</h2>
			<a href="mailto:kadukessler@gmail.com">
				{l("Vamos conversar", "Get in touch")} <ArrowUpRight size={18} />
			</a>
		</footer>
	);
}
