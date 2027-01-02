import { useState } from "react";
import { useCopy } from "../copy";

/** Memory in MiB, one reading an hour: one swings, the other only grows. */
const services = [
	{
		name: "blog-app",
		use: [
			519, 508, 486, 471, 462, 470, 489, 503, 497, 480, 468, 459, 466, 482, 494,
			487, 473, 460, 452, 461, 474, 468, 456, 449, 445,
		],
	},
	{
		name: "shop-api",
		use: [
			100, 102, 101, 104, 107, 106, 110, 114, 117, 121, 126, 130, 135, 139, 145,
			150, 156, 161, 168, 174, 181, 188, 195, 203, 210,
		],
	},
];
const W = 300;
const H = 44;

/** Growth that never gives anything back, hour after hour. */
function leaking(use: number[]) {
	const now = use[use.length - 1];
	return use.length > 8 && now === Math.max(...use) && now > use[0] * 1.3;
}

export function MemoryWatch() {
	const l = useCopy();
	const [hour, setHour] = useState(9);
	const list = services.map(({ name, use }) => {
		const seen = use.slice(0, hour + 1);
		const top = Math.max(...use) * 1.05;
		const low = Math.min(...use) * 0.9;
		return {
			name,
			now: use[hour],
			change: Math.round((use[hour] / use[0] - 1) * 100),
			leak: leaking(seen),
			line: seen
				.map(
					(mib, i) => `${(i / 24) * W},${H - ((mib - low) / (top - low)) * H}`,
				)
				.join(" "),
		};
	});
	const alert = list.find(({ leak }) => leak);

	return (
		<div className="sim watch">
			<div className="watch-answer" data-alert={!!alert}>
				<i className="watch-scene" />
				<i className="watch-scene" />
				<div className="watch-balloon">
					<small>{l("Está tudo bem?", "Is everything OK?")}</small>
					<output aria-live="polite">
						{alert
							? l(
									`Não: ${alert.name} cresce como vazamento.`,
									`No: ${alert.name} grows like a leak.`,
								)
							: l("Sim, nada pede atenção.", "Yes, nothing needs attention.")}
					</output>
				</div>
			</div>
			{list.map(({ name, now, change, leak, line }) => (
				<div key={name} className="watch-row" data-leak={leak}>
					<p>
						<b>{name}</b>
						<span>
							{now} MiB
							<em>{`${change > 0 ? "+" : change < 0 ? "−" : ""}${Math.abs(change)}%`}</em>
						</span>
					</p>
					<svg viewBox={`0 -4 ${W} ${H + 8}`} aria-hidden="true">
						<polyline points={line} />
					</svg>
				</div>
			))}
			<label className="sim-range">
				<span>
					{l("Últimas", "Last")} {hour} h
				</span>
				<input
					type="range"
					min={1}
					max={24}
					value={hour}
					onChange={(e) => setHour(Number(e.target.value))}
					aria-valuetext={`${hour} ${hour === 1 ? l("hora", "hour") : l("horas", "hours")}`}
				/>
			</label>
		</div>
	);
}
