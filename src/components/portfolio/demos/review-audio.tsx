import { Play } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopy } from "../copy";

const starts = [0, 12, 31, 51];
const END = 58;
const clock = (s: number) => `00:${String(s).padStart(2, "0")}`;

/** Hear a passage by its time, settle the doubtful word, pick a format. */
export function ReviewAudio() {
	const l = useCopy();
	const [at, setAt] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [fixed, setFixed] = useState(false);
	const [format, setFormat] = useState("TXT");
	const now = starts.filter((start) => at >= start).length - 1;
	const stop = starts[now + 1] ?? END;
	useEffect(() => {
		if (!playing) return;
		const timer = setTimeout(() => {
			// Stops before the next passage starts; the last one plays to the end.
			if (at + 1 < stop || (stop === END && at < END)) setAt(at + 1);
			else setPlaying(false);
		}, 180);
		return () => clearTimeout(timer);
	}, [playing, at, stop]);
	const lines = [
		l("Oi, pessoal. Vamos começar.", "Hi, everyone. Let’s start."),
		l("A reunião fica para as dez.", "The meeting moves to ten."),
		[
			l("Vou ", "I’ll "),
			fixed ? l("separar", "sort") : l("reparar", "sport"),
			l(" os documentos hoje.", " the documents today."),
		],
		l("Obrigado!", "Thank you!"),
	];
	const plain = lines.map((line) =>
		Array.isArray(line) ? line.join("") : line,
	);
	const srt = format === "SRT";
	const stamp = (s: number) => `00:${clock(s)}${srt ? "," : "."}000`;
	const cues = plain.map(
		(line, i) =>
			`${srt ? `${i + 1}\n` : ""}${stamp(starts[i])} --> ${stamp(starts[i + 1] ?? END)}\n${line}`,
	);
	const output =
		format === "TXT"
			? plain.join("\n")
			: [...(srt ? [] : ["WEBVTT"]), ...cues].join("\n\n");

	return (
		<div className="sim audio">
			<div className="sim-head">
				<strong>{l("reunião.ogg", "meeting.ogg")}</strong>
				<span>
					{clock(at)} / {clock(END)}
				</span>
			</div>
			<div className="audio-bar" aria-hidden="true">
				<i style={{ scale: `${at / END} 1` }} />
			</div>
			<ol>
				{lines.map((line, i) => (
					<li key={starts[i]} data-now={i === now && (playing || at > 0)}>
						<button
							type="button"
							aria-label={`${l("Ouvir a partir de", "Listen from")} ${clock(starts[i])}`}
							onClick={() => {
								setAt(starts[i]);
								setPlaying(true);
							}}
						>
							<Play size={13} aria-hidden />
							{clock(starts[i])}
						</button>
						<p>
							{Array.isArray(line) ? (
								<>
									{line[0]}
									<button
										type="button"
										data-fixed={fixed}
										aria-label={`${line[1]}: ${fixed ? l("corrigida, desfazer", "corrected, undo") : l("baixa confiança, corrigir", "low confidence, correct")}`}
										onClick={() => setFixed(!fixed)}
									>
										{line[1]}
									</button>
									{line[2]}
								</>
							) : (
								line
							)}
						</p>
					</li>
				))}
			</ol>
			<div className="audio-out">
				<div>
					{["TXT", "SRT", "WebVTT"].map((name) => (
						<button
							key={name}
							type="button"
							className="sim-choice"
							aria-pressed={format === name}
							onClick={() => setFormat(name)}
						>
							{name}
						</button>
					))}
				</div>
				<output aria-live="polite">{output}</output>
			</div>
		</div>
	);
}
