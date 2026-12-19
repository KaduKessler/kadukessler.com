import {
	ArrowUpRight,
	Gamepad2,
	Music2,
	Telescope,
	TvMinimal,
} from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getAllProjects } from "@/lib/projects";

import { SpotifyPreview, songHref, warmSong } from "./spotify-preview";

import "./personal-about.css";

function Artwork({ index }: { index: number }) {
	return (
		<svg viewBox="0 0 160 100" aria-hidden="true" className="interest-art">
			{index === 0 ? (
				<>
					<rect width="160" height="100" fill="#caa177" />
					<path fill="#ad5d47" d="M0 0h115L0 90z" />
					<g className="disc">
						<circle cx="85" cy="52" r="46" fill="#16171a" />
						{[23, 27, 33, 39, 42].map((r) => (
							<circle
								key={r}
								cx="85"
								cy="52"
								r={r}
								fill="none"
								stroke="#414144"
								strokeWidth=".8"
							/>
						))}
						<path fill="#ffffff20" d="M85 52 51 26 64 14zM85 52l34 26-13 12z" />
						<circle cx="85" cy="52" r="16" fill="#efa65f" />
						<path d="M69 52a16 16 0 0 1 32 0" fill="#ebdbb3" />
						<circle cx="85" cy="52" r="2" />
					</g>
					<path
						d="M144 17v36l-18 24"
						stroke="#322e29"
						strokeWidth="6"
						fill="none"
					/>
					<path
						d="M144 17v36l-18 24"
						stroke="#f9edd9"
						strokeWidth="3"
						fill="none"
					/>
					<circle cx="144" cy="17" r="6" fill="#282623" />
				</>
			) : index === 1 ? (
				<>
					<rect width="160" height="100" fill="#81cee3" />
					<circle cx="119" cy="29" r="19" fill="#ffedaa" />
					<path
						fill="#f9fcf0"
						d="M0 26h52Q46 18 37 21Q31 4 16 16Q8 12 0 19ZM100 53h60V42q-8-8-18-3-12-11-25 5-10 0-17 9"
					/>
					<path fill="#1685ac" d="M0 61h160v39H0z" />
					<path
						fill="#f7c66e"
						stroke="#533626"
						strokeWidth="2"
						d="M34 79q6-21 13-22 6-34 31-34t33 35q10 2 16 21z"
					/>
					<path fill="#c84136" d="M46 54q32 7 65 0l4 10q-37 9-73 0z" />
					<ellipse
						cx="80"
						cy="72"
						rx="63"
						ry="10"
						fill="#ffdb88"
						stroke="#784927"
						strokeWidth="2"
					/>
					<path fill="#075577" d="M0 74q18-7 43 5t52 2 65-5v24H0" />
					<path
						fill="none"
						stroke="#d5f8ef"
						strokeWidth="2"
						d="M0 74q18-7 43 5t52 2 65-5M15 88h24m71 3h23"
					/>
				</>
			) : index === 2 ? (
				<>
					<rect width="160" height="100" fill="#83999a" />
					<circle cx="98" cy="37" r="26" fill="#dce0ce" />
					<path
						fill="#516669"
						d="M0 67V39h14V26h5v14h8v20h16V47h12V15h5v32h6v18h39V46h11V21h6v24h18v25z"
					/>
					<path
						fill="#24373f"
						d="M0 100V51l15-11 22 16v19h9V63h17v13h9V46h5V29l5-19 5 19v17h5v34h26V59l16-12 26 12v41z"
					/>
					<path
						fill="#ffbd6c"
						d="M8 61h4v9H8zm10 0h4v9h-4zm109 4h3v8h-3zm9 0h3v8h-3zM80 34h4v10h-4z"
					/>
					<path
						stroke="#1b3034"
						fill="none"
						d="M0 19Q60 76 160 14M0 31Q96 65 160 23"
					/>
					<path fill="#14212a" d="M0 86h160v14H0z" />
					<path stroke="#789194" d="M32 89h28m-15 5h31m18-3h34" />
				</>
			) : (
				<>
					<rect width="160" height="100" fill="#26344c" />
					<circle cx="80" cy="50" r="20" fill="#81b2ef" />
					<g
						fill="none"
						stroke="#c9ddfa"
						strokeWidth="1.4"
						transform="rotate(-24 80 50)"
					>
						<ellipse cx="80" cy="50" rx="56" ry="10" />
						<ellipse cx="80" cy="50" rx="48" ry="7" />
					</g>
					<circle cx="122" cy="19" r="6" fill="#ffe6b6" />
					<path
						stroke="#fff"
						d="M30 17v10m-5-5h10m84 51v8m-4-4h8M44 78h3M104 10h2"
					/>
				</>
			)}
		</svg>
	);
}

function Desk() {
	const pt = useTranslation().i18n.language.startsWith("pt");
	const [active, set] = useState(0);
	const objects = [
		[
			29,
			30,
			"Monitor",
			"Monitor",
			"Da interface em React aos serviços em .NET, gosto de acompanhar o caminho de uma ação pela aplicação.",
			"From React interfaces to .NET services, I like tracing an action through the app.",
		],
		[
			12,
			61,
			"Fones",
			"Headphones",
			"Música, animes e jogos também têm espaço por aqui.",
			"There’s room here for music, anime and games too.",
		],
		[
			50,
			78,
			"Teclado",
			"Keyboard",
			"Quando uma tarefa começa a se repetir, procuro um jeito de automatizá-la.",
			"When a task starts repeating, I look for a way to automate it.",
		],
		[
			82,
			45,
			"Computador",
			"Computer",
			"Também cuido da publicação e do monitoramento dos meus projetos.",
			"I also handle releases and monitoring for my projects.",
		],
	] as const;
	return (
		<div className="desk">
			<div className="desk-scene">
				<svg viewBox="0 0 600 275" aria-hidden="true">
					<defs>
						<linearGradient id="dusk" x2="0" y2="1">
							<stop stopColor="#35334f" />
							<stop offset="1" stopColor="#e49a72" />
						</linearGradient>
						<pattern
							id="keys"
							width="12"
							height="7"
							patternUnits="userSpaceOnUse"
						>
							<rect x="1" y="1" width="10" height="5" rx="1.5" fill="#899098" />
						</pattern>
					</defs>
					<path d="M55 177H542L591 239H9Z" fill="#33363c" stroke="#75787e" />
					<path d="M9 239H591v9H9z" fill="#191c20" stroke="#54565c" />
					<path
						d="M265 140h27v44l24 6h-78l27-6z"
						fill="#696b71"
						stroke="#92949a"
					/>
					<rect
						x="144"
						y="27"
						width="270"
						height="133"
						rx="8"
						fill="#111317"
						stroke="#76767d"
						strokeWidth="2"
					/>
					<rect
						x="150"
						y="33"
						width="258"
						height="120"
						rx="4"
						fill="url(#dusk)"
					/>
					<circle cx="334" cy="92" r="27" fill="#ffe4be" />
					<path
						d="m150 112 54-32 71 40 33-13 38 11 62-29v64H150"
						fill="#5e5267"
					/>
					<path d="m150 101 64 28 40-10 50 19 104-31v46H150" fill="#292a3c" />
					<path
						d="M189 54h2m107 10h2m72-18h2m-124 14h2m-13 30h2"
						stroke="#fff6e1"
						strokeWidth="2"
					/>
					<g stroke="#777982" strokeWidth="2">
						<rect
							x="449"
							y="53"
							width="87"
							height="141"
							rx="6"
							fill="#171a21"
						/>
						<path d="M464 54v140M474 67h32" />
					</g>
					{[100, 155].map((y) => (
						<g key={y}>
							<circle
								cx="499"
								cy={y}
								r="23"
								fill="#272832"
								stroke="#928baf"
								strokeWidth="3"
							/>
							<circle
								cx="499"
								cy={y}
								r="16"
								fill="none"
								stroke="#444550"
								strokeWidth="7"
							/>
							<circle cx="499" cy={y} r="5" fill="#777685" />
						</g>
					))}
					<path
						d="M74 154v-21a27 27 0 0 1 54 0v21"
						stroke="#888792"
						strokeWidth="8"
						fill="none"
					/>
					<path d="M102 116v72m-24 0h48" stroke="#666870" strokeWidth="6" />
					{[71, 117].map((x) => (
						<rect
							key={x}
							x={x}
							y="136"
							width="15"
							height="31"
							rx="6"
							fill="#22252e"
							stroke="#a5a1aa"
						/>
					))}
					<path
						d="M205 200h147l7 27H197z"
						fill="url(#keys)"
						stroke="#13151a"
						strokeWidth="3"
					/>
					<rect x="247" y="220" width="54" height="5" rx="1" fill="#ced2d7" />
					<rect x="385" y="199" width="20" height="28" rx="10" fill="#999aa1" />
					<path d="M395 201v7" stroke="#34353d" strokeWidth="2" />
				</svg>
				{objects.map(([x, y, br, en], i) => (
					<button
						type="button"
						key={en}
						style={{ left: `${x}%`, top: `${y}%` }}
						aria-label={pt ? br : en}
						aria-pressed={active === i}
						onClick={() => set(i)}
					>
						<span aria-hidden="true">+</span>
					</button>
				))}
			</div>
			<p aria-live="polite">
				<strong>{objects[active][pt ? 2 : 3]}</strong>{" "}
				{objects[active][pt ? 4 : 5]}
			</p>
		</div>
	);
}

export function PersonalAbout({
	mode,
	subtle,
}: {
	mode: number;
	subtle?: boolean;
}) {
	const { t, i18n } = useTranslation();
	const pt = i18n.language.startsWith("pt");
	const l = (a: string, b: string) => (pt ? a : b);
	const [musicRequested, requestMusic] = useState(false);
	const [selected, pick] = useState(0);
	const [open, show] = useState<number | null>(null);
	const root = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const element = root.current;
		if (!element || mode !== 1) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					void warmSong();
					observer.disconnect();
				}
			},
			{ rootMargin: "500px" },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [mode]);
	const leaveTimer = useRef<number | undefined>(undefined);
	const cancelLeave = () => window.clearTimeout(leaveTimer.current);
	useLayoutEffect(() => {
		if (open === null) return;
		const popup = root.current?.querySelector<HTMLElement>(".peek[data-open]");
		const target = popup?.parentElement;
		if (!popup || !target) return;
		const align = () => {
			const box = target.getBoundingClientRect();
			const center = box.left + box.width / 2;
			const edge = popup.offsetWidth / 2 + 12;
			const offset =
				Math.max(
					edge,
					Math.min(document.documentElement.clientWidth - edge, center),
				) - center;
			popup.style.left = `calc(50% + ${offset}px)`;
			popup.toggleAttribute(
				"data-below",
				box.top < popup.offsetHeight + 90 &&
					window.innerHeight - box.bottom > popup.offsetHeight + 12,
			);
		};
		align();
		const size = new ResizeObserver(align);
		size.observe(popup);
		size.observe(target);
		if (root.current) size.observe(root.current);
		const frame = requestAnimationFrame(align);
		window.addEventListener("resize", align);
		window.addEventListener("scroll", align, { passive: true });
		return () => {
			cancelAnimationFrame(frame);
			size.disconnect();
			window.removeEventListener("resize", align);
			window.removeEventListener("scroll", align);
		};
	}, [open]);
	useLayoutEffect(() => {
		if (open === null || mode !== 1) return;
		const close = (e: PointerEvent | FocusEvent) => {
			if (
				!(e.target instanceof Element && e.target.closest(".interest-anchor"))
			)
				show(null);
		};
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key !== "Escape") return;
			const trigger = root.current?.querySelector<HTMLButtonElement>(
				".interest-word[aria-expanded=true]",
			);
			if (trigger?.parentElement?.contains(document.activeElement))
				trigger.focus({ preventScroll: true });
			show(null);
		};
		document.addEventListener("pointerdown", close);
		document.addEventListener("focusin", close);
		document.addEventListener("keydown", handleEscape);
		return () => {
			window.clearTimeout(leaveTimer.current);
			document.removeEventListener("pointerdown", close);
			document.removeEventListener("focusin", close);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [open, mode]);
	const interests = [
		{
			name: l("Música", "Music"),
			word: l("música", "music"),
			icon: Music2,
			title: "Everybody Wants to Rule the World",
			caption: "Tears for Fears",
		},
		{
			name: l("Animes", "Anime"),
			word: l("animes", "anime"),
			icon: TvMinimal,
			title: "One Piece",
			caption: l("Anime favorito", "Favorite anime"),
		},
		{
			name: l("Jogos", "Games"),
			word: l("jogar", "playing games"),
			icon: Gamepad2,
			title: "Dishonored",
			caption: l("Jogo favorito", "Favorite game"),
		},
		{
			name: l("Explorando", "Exploring"),
			word: "",
			icon: Telescope,
			caption: l(
				"Gosto de experimentar com dispositivos conectados e ver os dados que eles produzem virarem algo útil na tela.",
				"I like experimenting with connected devices and turning their data into something useful on screen.",
			),
		},
	];
	function word(i: number) {
		const tech = i === 4 ? ".NET" : i === 5 ? "React" : null;
		const active = open === i;
		const id = `about-preview-${i}`;
		return (
			<span
				className="interest-anchor"
				onPointerEnter={(e) => {
					if (e.pointerType === "mouse") {
						cancelLeave();
						show(i);
					}
				}}
				onPointerLeave={(e) => {
					if (
						e.pointerType !== "mouse" ||
						e.currentTarget.querySelector(".peek a:focus")
					)
						return;
					cancelLeave();
					leaveTimer.current = window.setTimeout(
						() => show((prev) => (prev === i ? null : prev)),
						140,
					);
				}}
			>
				<button
					type="button"
					className="interest-word"
					aria-expanded={active}
					aria-controls={id}
					onFocus={(e) => {
						if (e.currentTarget.matches(":focus-visible")) {
							cancelLeave();
							show(i);
						}
					}}
					onClick={(e) => {
						cancelLeave();
						// With a mouse the preview is already open on hover, so a
						// click on "music" plays the track instead of doing nothing.
						if (
							i === 0 &&
							e.detail > 0 &&
							matchMedia("(hover: hover) and (pointer: fine)").matches
						) {
							show(i);
							window.open(songHref(), "_blank", "noopener,noreferrer");
							return;
						}
						show(
							active && (e.detail === 0 || !matchMedia("(hover:hover)").matches)
								? null
								: i,
						);
					}}
				>
					{tech ?? interests[i].word}
				</button>
				<span
					id={id}
					data-open={active || undefined}
					inert={!active}
					className={
						tech ? "peek tech-peek" : i === 0 ? "peek music-peek" : "peek"
					}
				>
					{tech ? (
						<>
							{/* One text node: the prerendered HTML merges adjacent
							    ones, which then fails hydration. */}
							<small>{`${l("Projetos com", "Projects using")} ${tech}`}</small>
							{getAllProjects(pt ? "pt" : "en")
								.filter((p) => p.stack.includes(tech))
								.slice(0, 3)
								.map((p) => (
									<Link key={p.slug} to={`/projects/${p.slug}`}>
										{p.title}
										<ArrowUpRight size={14} />
									</Link>
								))}
						</>
					) : i === 0 ? (
						<SpotifyPreview enabled={active} />
					) : (
						<>
							<Artwork index={i} />
							<strong>{interests[i].title}</strong>
							<small>{interests[i].caption}</small>
						</>
					)}
				</span>
			</span>
		);
	}
	return (
		<section className="edition-block personal">
			<h2>{t("about.title")}</h2>
			<div className="edition-copy" ref={root}>
				<p className="lead">
					{/* Each clause is its own inline block, so lines break at the comma instead of mid-phrase. */}
					<span className="inline-block">
						{l(
							"Gosto de entender o sistema inteiro,",
							"I like understanding the whole system,",
						)}
					</span>{" "}
					<span className="inline-block">
						{l("da tela ao servidor.", "from screen to server.")}
					</span>
				</p>
				<p>
					{l(
						"Sou desenvolvedor full-stack em Santa Maria, RS. Na 2M/MPE, desenvolvo aplicações com ",
						"I’m a full-stack developer in Santa Maria, Brazil. At 2M/MPE, I develop applications with ",
					)}
					{mode === 1 ? word(4) : ".NET"}
					{l(" e ", " and ")}
					{mode === 1 ? word(5) : "React"}
					{l(
						" para uma plataforma de segurança com controle de acesso e monitoramento de eventos em tempo real.",
						" for a security platform with access control and real-time event monitoring.",
					)}
				</p>
				{mode === 1 && (
					<>
						<p>
							{l(
								"Nos meus projetos, também cuido da infraestrutura, da publicação e do monitoramento.",
								"I also look after infrastructure, releases and monitoring for my projects.",
							)}
						</p>
						<div>
							{l(
								"Fora do trabalho, gosto de ouvir ",
								"Outside work, I enjoy listening to ",
							)}
							{word(0)}
							{/* Kept as one text node per run of text: the prerendered
							    HTML merges adjacent ones, which then fails hydration. */}
							{subtle ? (
								l(
									", assistir a animes e jogar.",
									", watching anime and playing video games.",
								)
							) : (
								<>
									{l(", assistir a ", ", watching ")}
									{word(1)}
									{l(" e ", " and ")}
									{word(2)}.
								</>
							)}
						</div>
					</>
				)}
			</div>
			{mode === 0 && (
				<div className="hobbies">
					<h3>{l("Fora do código", "Away from code")}</h3>
					<div className="hobby-row">
						{interests.map(({ name, icon: Icon }, i) => (
							<button
								key={name}
								type="button"
								aria-pressed={selected === i}
								onPointerEnter={(e) => {
									if (i === 0 && e.pointerType === "mouse") show(0);
								}}
								onPointerLeave={() => show(null)}
								onFocus={() => {
									if (i === 0) show(0);
								}}
								onBlur={() => show(null)}
								onClick={() => {
									pick(i);
									requestMusic(i === 0);
									show(null);
								}}
							>
								<Artwork index={i} />
								<span>
									<Icon size={14} />
									{name}
								</span>
							</button>
						))}
					</div>
					{open === 0 || (selected === 0 && musicRequested) ? (
						<SpotifyPreview />
					) : (
						<p aria-live="polite">
							<strong>{interests[selected].title}</strong>
							{interests[selected].caption}
						</p>
					)}
				</div>
			)}
			{mode === 2 && <Desk />}
		</section>
	);
}
