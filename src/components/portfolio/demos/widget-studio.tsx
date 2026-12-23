import { useState } from "react";
import { useCopy } from "../copy";

const bars = [9, 14, 11, 20, 16, 25, 30, 22, 28, 18, 24, 13, 17, 10];
const looks = [
	{ bg: "", fill: "#151b23", text: "#fff" },
	{ bg: "ffffff", fill: "#ffffff", text: "#161b22" },
	{ bg: "1b3a5c", fill: "#1b3a5c", text: "#fff" },
	{ bg: "5b2a4e", fill: "#5b2a4e", text: "#fff" },
];

/** Change the look and the line to paste follows, as in the real panel. */
export function WidgetStudio() {
	const l = useCopy();
	const [look, setLook] = useState(0);
	const [scale, setScale] = useState(100);
	const { bg, fill, text } = looks[look];
	const names = [
		l("Escuro", "Dark"),
		l("Claro", "Light"),
		l("Azul", "Blue"),
		l("Vinho", "Plum"),
	];
	const query = [
		`user=${l("voce", "you")}`,
		bg && `bg=${bg}`,
		look === 1 && "color=161b22",
		scale !== 100 && `scale=${scale / 100}`,
	]
		.filter(Boolean)
		.join("&");

	return (
		<div className="sim studio">
			<div className="studio-stage">
				<div
					className="studio-widget"
					style={{
						background: fill,
						color: text,
						scale: `calc(var(--fit) * ${scale / 100})`,
					}}
				>
					<span className="studio-cover" />
					<div>
						<b>{l("Nome da música", "Song title")}</b>
						<small>{l("Artista", "Artist")}</small>
						<span className="studio-bars" aria-hidden="true">
							{bars.map((height, i) => (
								<i
									// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length strip
									key={i}
									style={{ height, animationDelay: `${-i * 0.23}s` }}
								/>
							))}
						</span>
					</div>
				</div>
			</div>
			<div className="studio-body">
				<div className="studio-looks">
					{names.map((name, i) => (
						<button
							key={name}
							type="button"
							className="sim-choice"
							aria-pressed={i === look}
							onClick={() => setLook(i)}
						>
							{name}
						</button>
					))}
				</div>
				<label className="sim-range">
					<span>
						{l("Tamanho", "Size")} {scale}%
					</span>
					<input
						type="range"
						min={50}
						max={120}
						step={10}
						value={scale}
						onChange={(e) => setScale(Number(e.target.value))}
						aria-valuetext={`${scale}%`}
					/>
				</label>
				<output aria-live="polite">{`![Spotify](${l("https://seu-site", "https://your-site")}/widget?${query})`}</output>
			</div>
		</div>
	);
}
