import { useState } from "react";
import { useCopy } from "../copy";

/** Prices published on the site: hour, shift, day, month. */
const spaces = [
	{ fits: 1, photo: "compartilhado", prices: [15, 50, 80, 590] },
	{ fits: 3, photo: "semi", prices: [35, 80, 130, 1080] },
	{ fits: 4, photo: "privativa", prices: [40, 90, 150, 1480] },
	{ fits: 6, photo: "reuniao", prices: [45, 115, 180] },
	{ fits: 10, photo: "reuniao", prices: [90, 330, 400] },
	{ fits: 30, photo: "reuniao", prices: [95, 340, 450] },
];
const photos = [...new Set(spaces.map(({ photo }) => photo))];

/** One stop per space, so each step is easy to hit on a phone. */
export function SpaceFinder() {
	const l = useCopy();
	const [space, setSpace] = useState(1);
	const [period, setPeriod] = useState(0);
	const { fits, photo, prices } = spaces[space];
	const names = [
		l("Ambiente compartilhado", "Shared workspace"),
		l("Sala semi-privativa", "Semi-private office"),
		l("Sala privativa", "Private office"),
	];
	const periods = [
		l("Hora", "Hour"),
		l("Turno", "Shift"),
		l("Dia", "Day"),
		l("Mês", "Month"),
	];
	const price = prices[period];
	const size =
		fits === 1
			? l("1 pessoa", "1 person")
			: `${l("Até", "Up to")} ${fits} ${l("pessoas", "people")}`;

	return (
		<div className="sim space">
			<div className="space-photos">
				{photos.map((name) => (
					<img
						key={name}
						src={`/images/projects/eloo-offices-${name}.webp`}
						alt=""
						width={640}
						height={489}
						loading="lazy"
						data-on={name === photo}
					/>
				))}
			</div>
			<div className="space-body">
				<output className="space-result" aria-live="polite">
					<span>
						{names[space] ?? l("Sala de reunião", "Meeting room")}
						<small>{periods[period]}</small>
					</span>
					<strong>
						{price
							? `R$ ${price.toLocaleString(l("pt-BR", "en-US"))}`
							: l("Só até o dia", "Up to a day")}
					</strong>
				</output>
				<label className="sim-range">
					<span>{size}</span>
					<input
						type="range"
						min={0}
						max={spaces.length - 1}
						value={space}
						onChange={(e) => setSpace(Number(e.target.value))}
						aria-valuetext={size}
					/>
				</label>
				<div className="space-periods">
					{periods.map((name, i) => (
						<button
							key={name}
							type="button"
							className="sim-choice"
							aria-pressed={period === i}
							onClick={() => setPeriod(i)}
						>
							{name}
						</button>
					))}
				</div>
			</div>
		</div>
	);
}
