import { useState } from "react";
import { useCopy } from "../copy";

/** Start and end, in UTC, as on the project's own screen. */
const sessions = [
	[
		"Classificação da sprint",
		"Sprint Qualifying",
		"2026-08-21T14:30Z",
		"2026-08-21T15:14Z",
	],
	["Classificação", "Qualifying", "2026-08-22T14:00Z", "2026-08-22T15:00Z"],
	["Corrida", "Race", "2026-08-23T13:00Z", "2026-08-23T15:00Z"],
] as const;

/** The same weekend on each member's clock. */
export function RaceTimes() {
	const l = useCopy();
	const zones = [
		["São Paulo", "America/Sao_Paulo"],
		[l("Lisboa", "Lisbon"), "Europe/Lisbon"],
		[l("Tóquio", "Tokyo"), "Asia/Tokyo"],
	];
	const [zone, setZone] = useState(0);
	const timeZone = zones[zone][1];
	const locale = l("pt-BR", "en-GB");
	const show = (date: string, options: Intl.DateTimeFormatOptions) =>
		new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(
			new Date(date),
		);
	const time = { hour: "2-digit", minute: "2-digit" } as const;

	return (
		<div className="sim race">
			<div className="sim-head">
				<strong>{l("GP da Holanda", "Dutch Grand Prix")}</strong>
				<span>Zandvoort, 2026</span>
			</div>
			<div className="race-zones">
				{zones.map(([name], i) => (
					<button
						key={name}
						type="button"
						className="sim-choice"
						aria-pressed={i === zone}
						onClick={() => setZone(i)}
					>
						{name}
					</button>
				))}
			</div>
			<ol aria-live="polite">
				{sessions.map(([pt, en, start, end]) => (
					<li key={en}>
						<span>
							{l(pt, en)}
							<small>
								{show(start, {
									weekday: "short",
									day: "numeric",
									month: "short",
								})}
							</small>
						</span>
						<b>
							{show(start, time)}
							<i>{show(end, time)}</i>
						</b>
					</li>
				))}
			</ol>
		</div>
	);
}
