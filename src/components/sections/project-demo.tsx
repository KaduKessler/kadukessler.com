import { useInView } from "motion/react";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import "./project-demo.css";

const slugs = [
	"saldin",
	"pdv-fiscal",
	"bdk-hub",
	"eloo-pericias-site",
	"eloo-offices",
	"eloo-offices-agenda",
	"anthro-lab",
	"imediato",
	"nutri-adelaine",
	"eloo-contracheques",
	"extrator-autos",
	"medidas-pessoais",
	"mvp-honorarios",
	"spotify-widget",
	"transcritor",
];
export const hasDemo = (slug: string) => slugs.includes(slug);

export function ProjectDemo({ slug, play }: { slug: string; play: number }) {
	const ref = useRef<HTMLDivElement>(null);
	const seen = useInView(ref, { once: true, amount: 0.45 });
	const { i18n } = useTranslation();
	const pt = i18n.language.startsWith("pt");
	const l = (p: string, e: string) => (pt ? p : e);
	const money = (n: number) => `R$ ${n}${l(",00", ".00")}`;
	const row = (label: string, value: string) => (
		<div className="demo-row">
			{label}
			<b>{value}</b>
		</div>
	);
	const head = (title: string, detail: string) => (
		<div className="demo-head">
			{title}
			<small>{detail}</small>
		</div>
	);
	// A row with a bar that fills in, for downloads and queues.
	const progress = (label: string, value: string, index: number, done = 1) => (
		<div className="demo-row progress">
			<span>{label}</span>
			<span className="bar">
				<i style={{ "--i": index, "--done": done } as React.CSSProperties} />
			</span>
			<b>{value}</b>
		</div>
	);
	function scene() {
		switch (slug) {
			case "saldin":
				return (
					<>
						{head(l("Jantar de sexta", "Friday dinner"), money(200))}
						{row(l("Amigo 1", "Friend 1"), money(70))}
						{row(l("Amigo 2", "Friend 2"), money(60))}
						{row(l("Eu", "Me"), money(70))}
					</>
				);
			case "pdv-fiscal":
				return (
					<>
						{head(
							l("Pedido rápido", "Quick order"),
							`${l("Balcão", "Counter")} 986`,
						)}
						{row(l("Suco natural", "Fresh juice"), `1 × ${money(12)}`)}
						{row(l("Pago com Pix", "Paid with Pix"), money(12))}
						<b>{l("NFC-e autorizada ✓", "NFC-e receipt issued ✓")}</b>
					</>
				);
			case "bdk-hub":
				return (
					<>
						{head(l("Cinema de sexta", "Friday cinema"), l("No ar", "Live"))}
						<div className="cinema">
							<i />
						</div>
						<div className="audience">
							<span>K</span>
							<span>A</span>
							<span>L</span>
							{l("3 na sala", "3 watching")}
							<b>Ⅱ　00:42</b>
						</div>
					</>
				);
			case "eloo-pericias-site":
				return (
					<>
						{head(
							"Eloo Perícias",
							l("Perícia contábil", "Forensic accounting"),
						)}
						<div className="quote">
							{l(
								"Cálculos, laudos e pareceres com ",
								"Calculations and reports with ",
							)}
							<i>{l("precisão técnica.", "technical precision.")}</i>
						</div>
						<b>{`${l("Solicitar análise técnica", "Request a review")} ↗`}</b>
					</>
				);
			case "eloo-offices":
				return (
					<>
						<div className="room">{l("Sala de reunião", "Meeting room")}</div>
						<div className="room private">
							{l("Sala privativa", "Private office")}
						</div>
						<b>{`${l("Agendar visita", "Book a visit")} ↗`}</b>
					</>
				);
			case "anthro-lab":
				// A row fails validation, gets fixed, and only then the export
				// unlocks: the order the real tool enforces.
				return (
					<>
						{head(
							l("coleta.xlsx", "survey.xlsx"),
							l("3 crianças", "3 children"),
						)}
						{row(l("Ana · 8 meses", "Ana · 8 months"), l("8,1 kg", "8.1 kg"))}
						<div className="demo-row needs-fix">
							{l("Bruno · 1a 3m", "Bruno · 1y 3m")}
							<span className="fix">
								<b className="error">{l("Peso ausente", "Missing weight")}</b>
								<b>{l("9,8 kg", "9.8 kg")}</b>
							</span>
						</div>
						{row(
							l("Clara · 1a 10m", "Clara · 1y 10m"),
							l("11,6 kg", "11.6 kg"),
						)}
						<b>{l("Preparar para o Anthro", "Prepare for Anthro")}</b>
					</>
				);
			case "imediato": {
				// Thirty days of uptime fill in day by day; one late dip on the
				// store shows the console flagging a bad day, not just green.
				const uptime = (name: string, value: string, dips: number[] = []) => (
					<div className="demo-row uptime">
						{name}
						<span className="days">
							{Array.from({ length: 14 }, (_, day) => (
								<i
									// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length strip
									key={day}
									className={dips.includes(day) ? "dip" : undefined}
									style={{ "--day": day } as React.CSSProperties}
								/>
							))}
						</span>
						<b>{value}</b>
					</div>
				);
				return (
					<>
						{head("vps-exemplo", l("operacional", "operational"))}
						{uptime(l("Loja", "Store"), l("99,46%", "99.46%"), [10, 11])}
						{uptime("API", l("99,97%", "99.97%"), [6])}
						{uptime("Blog", "100%")}
					</>
				);
			}
			case "nutri-adelaine":
				// Her landing page, then what it exists for: one tap on the
				// booking button opens WhatsApp with the message already written.
				return (
					<>
						<div className="site-nav">
							<span>
								Adelaine B. Kessler
								<small>{l("Nutricionista", "Nutritionist")}</small>
							</span>
							<span className="links">
								{l("Sobre", "About")}
								<span>{l("Consulta", "Consultation")}</span>
							</span>
						</div>
						<div className="hero">
							<small>{l("Presencial e online", "In person and online")}</small>
							<strong>
								{l(
									"Nutrição que cabe na sua vida.",
									"Nutrition that fits your life.",
								)}
							</strong>
							<span className="cta">{`${l("Agendar consulta", "Book a consultation")} ↗`}</span>
						</div>
						<span className="portrait" />
						<div className="chat">
							<span className="chat-head">
								<span className="avatar" />
								Adelaine · WhatsApp
							</span>
							<p>
								{l(
									"Olá, Adelaine! Quero agendar uma consulta.",
									"Hi Adelaine! I'd like to book a consultation.",
								)}
								<small>✓✓</small>
							</p>
						</div>
					</>
				);
			case "eloo-contracheques":
				return (
					<>
						{head(l("Contracheques", "Payslips"), l("3 portais", "3 portals"))}
						{progress("Maria · Portal A", "12 PDFs", 0)}
						{progress("Maria · Portal B", "8 PDFs", 1)}
						{progress("João · Portal A", l("3 novos", "3 new"), 2)}
					</>
				);
			case "extrator-autos":
				// One case done, one downloading, one waiting: the queue keeps
				// going while the person works.
				return (
					<>
						{head(l("Fila", "Queue"), l("3 processos", "3 cases"))}
						{progress("5001234-12.2024", "PDF + HTML", 0)}
						{progress("5004567-88.2023", "62%", 1, 0.62)}
						{progress("5007890-01.2025", l("Na fila", "Queued"), 2, 0)}
					</>
				);
			case "medidas-pessoais":
				// A partner store looks up the code and gets the size back.
				return (
					<>
						{head(
							l("Loja parceira", "Partner store"),
							l("Camisa social", "Dress shirt"),
						)}
						{row(l("Código do cliente", "Customer code"), "MP-7K2Q")}
						{row(l("Tórax · Cintura", "Chest · Waist"), "96 · 82 cm")}
						<b>{l("Tamanho recomendado: M", "Recommended size: M")}</b>
					</>
				);
			case "mvp-honorarios":
				// The service from the official table, adjusted for complexity,
				// becomes the suggested fee.
				return (
					<>
						{head("Honorário Certo", "OAB/RS 2026")}
						{row(
							l("Ação de cobrança", "Debt collection"),
							l("R$ 3.500,00", "R$ 3,500.00"),
						)}
						{row(l("Complexidade alta", "High complexity"), "+20%")}
						<b>
							{l(
								"Honorário sugerido: R$ 4.200,00",
								"Suggested fee: R$ 4,200.00",
							)}
						</b>
					</>
				);
			case "spotify-widget":
				return (
					<>
						{head("README.md", "/widget")}
						<div className="track">
							<span className="art" />
							<span className="meta">
								{l("Tocando agora", "Now playing")}
								<strong>{l("Nome da música", "Song title")}</strong>
								<small>{l("Artista", "Artist")}</small>
							</span>
							<span className="eq">
								<i />
								<i />
								<i />
								<i />
							</span>
						</div>
						<div className="seek">
							<small>1:42</small>
							<span className="bar">
								<i />
							</span>
							<small>3:28</small>
						</div>
					</>
				);
			case "transcritor": {
				// Lines arrive in order; a low-confidence word is flagged for
				// review before export.
				const line = (time: string, text: React.ReactNode) => (
					<div className="demo-row line">
						<small>{time}</small>
						<span>{text}</span>
					</div>
				);
				return (
					<>
						{head(l("entrevista.opus", "interview.opus"), "12:48")}
						{line(
							"00:04",
							l("Bom dia, vamos começar.", "Morning, let's begin."),
						)}
						{line(
							"00:09",
							<>
								{l("Sobre o ", "About the ")}
								<mark>{l("cronograma", "timeline")}</mark>
								{l(" do projeto…", " of the project…")}
							</>,
						)}
						{line(
							"00:15",
							l("Pode falar, estou ouvindo.", "Go on, I'm listening."),
						)}
						<b>{l("Exportar SRT", "Export SRT")}</b>
					</>
				);
			}
			case "eloo-offices-agenda":
				return (
					<>
						{head(l("Calendário", "Calendar"), l("Semana", "Week"))}
						<div className="week">
							{(pt ? ["Seg", "Ter", "Qua"] : ["Mon", "Tue", "Wed"]).map(
								(day) => (
									<span key={day}>{day}</span>
								),
							)}
							{[
								{ row: 0, room: 1 },
								{ row: 1, room: 2 },
								{ row: 2, room: 1 },
							].map(({ room, row }) =>
								[0, 1, 2].map((column) => (
									<div className="agenda-cell" key={`${row}-${column}`}>
										{column === row && <b>{`${l("Sala", "Room")} ${room}`}</b>}
									</div>
								)),
							)}
						</div>
					</>
				);
		}
	}
	return (
		<div ref={ref} aria-hidden="true" className="demo-wrap">
			<div
				key={play}
				className={`demo ${slug}${seen || play ? " playing" : ""}`}
			>
				{scene()}
			</div>
		</div>
	);
}
