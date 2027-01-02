import { useInView } from "motion/react";
import { Fragment, useRef } from "react";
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
	"amigopet",
	"bazarz",
	"bdk-paddock",
	"profiletty",
];
export const hasDemo = (slug: string) => slugs.includes(slug);

export function ProjectDemo({
	slug,
	play,
	still = false,
}: {
	slug: string;
	play: number;
	/** Shows the final state without playing. */
	still?: boolean;
}) {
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
						{row("Bia", money(70))}
						{row("Rafa", money(70))}
						{row(l("Eu", "Me"), money(60))}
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
				// The captain breaks the news, and the store's days fill in below
				// with the bad ones marked.
				const uptime = (name: string, value: string, dips: number[] = []) => (
					<div className="demo-row uptime">
						{name}
						<span className="days">
							{Array.from({ length: 30 }, (_, day) => (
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
						<span className="night" />
						<span className="tag">Site</span>
						<div className="balloon">
							<strong>{l("Loja está fora do ar", "Store is down")}</strong>
						</div>
						{uptime(l("Loja", "Store"), l("99,48%", "99.48%"), [20, 21])}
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
									"Olá, Adelaine! Encontrei seu site e…",
									"Hi, Adelaine! I found your website and…",
								)}
								<small>✓✓</small>
							</p>
						</div>
					</>
				);
			case "eloo-contracheques":
				return (
					<>
						{head("Maria, 2025", l("10 de 12", "10 of 12"))}
						<div className="demo-months">
							{l(
								"Jan Fev Mar Abr Mai Jun Jul Ago Set Out Nov Dez",
								"Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec",
							)
								.split(" ")
								.map((month, i) => (
									<span
										key={month}
										data-lost={i === 2 || i === 7}
										style={{ "--i": i } as React.CSSProperties}
									>
										{month}
										<i>{i === 2 || i === 7 ? "✕" : "✓"}</i>
									</span>
								))}
						</div>
					</>
				);
			case "extrator-autos":
				// One case done, one downloading, one waiting: the queue keeps
				// going while the person works.
				return (
					<>
						{head(l("Fila", "Queue"), l("3 processos", "3 cases"))}
						{progress("5001234-12.2024", "PDF", 0)}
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
						{row(l("Código do cliente", "Customer code"), "MED-7K2QX")}
						{row(l("Tórax · Cintura", "Chest · Waist"), "92 · 82 cm")}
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
							l("Divórcio consensual", "Consensual divorce"),
							l("R$ 11.145,00", "R$ 11,145.00"),
						)}
						{row(l("Prazo apertado", "Tight deadline"), "+5%")}
						<b>
							{l(
								"Honorário sugerido: R$ 11.702,25",
								"Suggested fee: R$ 11,702.25",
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
			case "amigopet":
				return (
					<>
						{head(l("Carrinho", "Cart"), l("2 itens", "2 items"))}
						{row(l("Ração para cães", "Dog food"), money(47))}
						{row(l("Biscoitos para gatos", "Cat treats"), money(25))}
						<b>
							{l("Total com entrega", "Total with delivery")}: {money(87)}
						</b>
					</>
				);
			case "bazarz":
				return (
					<>
						{head(l("Catálogo", "Catalog"), "DayZ")}
						{row(l("Caixa de pregos", "Box of nails"), "R$ 100k")}
						{row("Cooler PC", "R$ 20kk")}
						<b>{l("Item reservado ✓", "Item reserved ✓")}</b>
					</>
				);
			case "bdk-paddock":
				// The countdown to the next session, as at the top of the panel.
				return (
					<>
						{head(l("GP da Holanda", "Dutch Grand Prix"), "Zandvoort")}
						<div className="countdown">
							{[
								["13", l("dias", "days")],
								["12", l("horas", "hours")],
								["20", "min"],
							].map(([value, unit]) => (
								<span key={unit}>
									<strong>{value}</strong>
									<small>{unit}</small>
								</span>
							))}
						</div>
						{row(l("Corrida", "Race"), l("dom, 10:00", "Sun, 10:00"))}
					</>
				);
			case "profiletty":
				return (
					<>
						<div className="term-line">
							<span>[dev@github ~]$</span> whoami
						</div>
						{[
							[l("Função", "Role"), l("Desenvolvimento", "Software")],
							["Stack", "TypeScript, Go"],
							["Editor", "Neovim"],
						].map(([label, value]) => (
							<div key={label} className="term-line field">
								<span>{label}</span>
								<i />
								{value}
							</div>
						))}
						<div className="term-colors">
							{[
								"#ff7b72",
								"#3fb950",
								"#d29922",
								"#58a6ff",
								"#be8fff",
								"#39c5cf",
							].map((color) => (
								<i key={color} style={{ background: color }} />
							))}
						</div>
					</>
				);
			case "eloo-offices-agenda":
				return (
					<>
						{head(l("Calendário", "Calendar"), l("Semana", "Week"))}
						<div className="week">
							<span />
							{(pt ? ["Seg", "Ter", "Qua"] : ["Mon", "Tue", "Wed"]).map(
								(day) => (
									<span key={day}>{day}</span>
								),
							)}
							{[
								{ row: 0, room: 1, hour: "8h" },
								{ row: 1, room: 2, hour: "10h" },
								{ row: 2, room: 1, hour: "14h" },
							].map(({ room, row, hour }) => (
								<Fragment key={hour}>
									<span>{hour}</span>
									{[0, 1, 2].map((column) => (
										<div
											className={
												row === 1 && column === 1
													? "agenda-cell pending"
													: "agenda-cell"
											}
											key={`${row}-${column}`}
										>
											{column === row && (
												<b>{`${l("Sala", "Room")} ${room}`}</b>
											)}
										</div>
									))}
								</Fragment>
							))}
						</div>
					</>
				);
		}
	}
	return (
		<div ref={ref} aria-hidden="true" className="demo-wrap">
			<div
				key={play}
				className={`demo ${slug}${!still && (seen || play) ? " playing" : ""}`}
			>
				{scene()}
			</div>
		</div>
	);
}
