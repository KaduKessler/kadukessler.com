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
						{row("Total", money(12))}
						<b>{l("Receber com Pix", "Pay with Pix")}</b>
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
