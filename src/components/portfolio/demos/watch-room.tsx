import { useState } from "react";
import { useCopy } from "../copy";

/** Two people streaming: each viewer picks the layout and the volumes. */
export function WatchRoom() {
	const l = useCopy();
	const [focus, setFocus] = useState<number | null>(null);
	const [volumes, setVolumes] = useState([80, 30]);
	const people = [
		{ name: "Kai", show: l("Filme", "Movie"), scene: "sunset" },
		{ name: "Lia", show: l("Jogo", "Game"), scene: "level" },
	];

	return (
		<div className="sim hub">
			<div className="hub-stage" data-focus={focus ?? "grid"}>
				{people.map(({ name, show, scene }, i) => (
					<button
						key={name}
						type="button"
						aria-pressed={focus === i}
						aria-label={`${l("Destacar", "Spotlight")}: ${name}, ${show}`}
						onClick={() => setFocus(focus === i ? null : i)}
					>
						<i className={`hub-${scene}`} aria-hidden="true" />
						<span>
							{name}, {show}
						</span>
					</button>
				))}
			</div>
			<div className="hub-volumes">
				{people.map(({ name }, i) => (
					<label key={name} className="sim-range">
						<span>{name}</span>
						<input
							type="range"
							min={0}
							max={100}
							step={10}
							value={volumes[i]}
							onChange={(e) =>
								setVolumes(
									volumes.map((v, j) => (j === i ? Number(e.target.value) : v)),
								)
							}
							aria-valuetext={`${volumes[i]}%`}
						/>
						<output>
							{volumes[i] ? `${volumes[i]}%` : l("Mudo", "Muted")}
						</output>
					</label>
				))}
			</div>
			<p aria-live="polite">
				{focus === null
					? l("As duas telas em grade.", "Both screens in a grid.")
					: l(
							`${people[focus].name} em destaque, só para você.`,
							`${people[focus].name} in the spotlight, only for you.`,
						)}
			</p>
		</div>
	);
}
