import { AudioLines, Check, FileSpreadsheet, RotateCcw } from "lucide-react";
import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useCopy } from "./copy";

function useSamplePlayback(visible: boolean) {
	const ref = useRef<HTMLDivElement>(null);
	const inView = useInView(ref, { amount: 0.6 });
	const reduce = useReducedMotion();
	const [manual, setManual] = useState(false);
	const [foreground, setForeground] = useState(!document.hidden);
	useEffect(() => {
		const update = () => setForeground(!document.hidden);
		document.addEventListener("visibilitychange", update);
		return () => document.removeEventListener("visibilitychange", update);
	}, []);
	const takeOver = () => setManual(true);
	return {
		active: visible && inView && foreground && !reduce && !manual,
		manual,
		reduce,
		controls: {
			ref,
			onFocusCapture: takeOver,
			onClickCapture: takeOver,
			onChangeCapture: takeOver,
		},
	};
}

export function Transcriber({ visible }: { visible: boolean }) {
	const l = useCopy();
	const clips = [
		{
			file: l("entrevista.opus", "interview.opus"),
			text: [
				l("Como começou o projeto?", "How did the project start?"),
				l("Com um pedido de um cliente.", "With a client request."),
			],
		},
		{
			file: l("reunião.wav", "meeting.wav"),
			text: [
				l("Terminamos os testes.", "Testing is complete."),
				l(
					"A equipe já pode usar o sistema.",
					"The team can use the system now.",
				),
			],
		},
	];
	const [clip, setClip] = useState(0);
	const [progress, setProgress] = useState(-1);
	const [srt, setSrt] = useState(false);
	const { active, manual, reduce, controls } = useSamplePlayback(visible);
	const lines = clips[clip].text;
	const words = lines.join(" ").split(" ");
	const done = progress >= words.length;
	const running = progress >= 0 && !done;
	useEffect(() => {
		if (running && (manual || active)) {
			const timer = setInterval(() => setProgress((p) => p + 1), 145);
			return () => clearInterval(timer);
		}
		if (!active || srt) return;
		const timer = setTimeout(
			() => (done ? setSrt(true) : setProgress(1)),
			done ? 1300 : 650,
		);
		return () => clearTimeout(timer);
	}, [active, manual, running, done, srt]);
	function reset() {
		setProgress(-1);
		setSrt(false);
	}
	return (
		<div className="sample speech" {...controls}>
			<div className="sample-head">
				<AudioLines size={18} />
				{l("Áudio de exemplo", "Sample audio")}
				<select
					aria-label={l("Áudio de exemplo", "Sample audio")}
					value={clip}
					onChange={(e) => {
						reset();
						setClip(Number(e.target.value));
					}}
				>
					{clips.map((c, i) => (
						<option key={c.file} value={i}>
							{c.file}
						</option>
					))}
				</select>
			</div>
			<div className="wave" aria-hidden="true">
				{Array.from({ length: 52 }, (_, i) => {
					const height =
						12 + Math.abs(Math.cos(i * 0.43) * Math.sin(i * 2.6 + clip)) * 86;
					return (
						<i
							key={height}
							style={{
								height: `${height}%`,
								opacity: i < (progress / words.length) * 52 ? 1 : 0.35,
							}}
						/>
					);
				})}
			</div>
			<div className="transcript" aria-live={running ? "off" : "polite"}>
				{progress < 0
					? l(
							"Escolha um áudio e veja como ele vira texto ou legenda.",
							"Choose a recording to turn into text or captions.",
						)
					: srt
						? lines.map((line, i) => (
								<div key={line}>
									<code>
										{i + 1} · 00:00:0{i * 3},000 → 00:00:0{i * 3 + 3},000
									</code>
									{line}
								</div>
							))
						: words.slice(0, progress).join(" ")}
			</div>
			<div className="sample-actions">
				{done ? (
					<>
						<button
							type="button"
							aria-pressed={!srt}
							onClick={() => setSrt(false)}
						>
							{l("Texto", "Text")}
						</button>
						<button
							type="button"
							aria-pressed={srt}
							onClick={() => setSrt(true)}
						>
							{l("Legenda SRT", "SRT captions")}
						</button>
						<button
							type="button"
							aria-label={l("Reiniciar transcrição", "Reset transcription")}
							onClick={reset}
						>
							<RotateCcw size={15} />
						</button>
					</>
				) : (
					<button
						className="sample-go"
						type="button"
						onClick={() =>
							running ? reset() : setProgress(reduce ? words.length : 0)
						}
					>
						{running ? l("Cancelar", "Cancel") : l("Transcrever", "Transcribe")}
					</button>
				)}
			</div>
		</div>
	);
}

export function Anthro({ visible }: { visible: boolean }) {
	const l = useCopy();
	const { active, controls } = useSamplePlayback(visible);
	const [step, setStep] = useState(0);
	const [value, setValue] = useState("");
	const weight = l("9,8", "9.8");
	const valid = value.trim().replace(",", ".") === "9.8";
	useEffect(() => {
		if (!active || step === 3) return;
		const typing = step === 1 && !valid;
		const delay = step === 0 ? 1200 : typing && value ? 210 : 1100;
		const timer = setTimeout(() => {
			if (typing) setValue(weight.slice(0, value.length + 1));
			else setStep(step + 1);
		}, delay);
		return () => clearTimeout(timer);
	}, [active, step, valid, value, weight]);
	const instructions = [
		l(
			"Importe a planilha de exemplo para conferir os registros.",
			"Import the sample sheet to check the records.",
		),
		l(
			"Linha 2 sem peso. Digite 9,8 conforme a ficha de exemplo.",
			"Missing weight on row 2. Enter 9.8 from the sample record.",
		),
		l(
			"Tudo certo. Prepare os dados para o WHO Anthro.",
			"All set. Prepare the data for WHO Anthro.",
		),
		l("coleta.xml preparado · 3 registros", "collection.xml ready · 3 records"),
	];
	return (
		<div className="sample sheet" {...controls}>
			<div className="sample-head">
				<FileSpreadsheet size={18} />
				{l("coleta.xlsx", "collection.xlsx")}{" "}
				<small>{l("3 registros fictícios", "3 sample records")}</small>
			</div>
			<table>
				<thead>
					<tr>
						<th>{l("Registro", "Record")}</th>
						<th>{l("Idade", "Age")}</th>
						<th>{l("Peso (kg)", "Weight (kg)")}</th>
					</tr>
				</thead>
				<tbody>
					{[
						l("8 meses", "8 months"),
						l("15 meses", "15 months"),
						l("10 meses", "10 months"),
					].map((age, i) => (
						<tr key={age}>
							<td>0{i + 1}</td>
							<td>{age}</td>
							<td>
								{i === 1 ? (
									step === 1 ? (
										<input
											aria-label={l(
												"Peso do registro 02",
												"Weight for record 02",
											)}
											placeholder={l("9,8", "9.8")}
											inputMode="decimal"
											maxLength={5}
											value={value}
											onChange={(e) => setValue(e.target.value)}
										/>
									) : step > 1 ? (
										l("9,8", "9.8")
									) : (
										"—"
									)
								) : i === 0 ? (
									l("8,1", "8.1")
								) : (
									l("8,6", "8.6")
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			<p role="status">
				{step === 3 && <Check size={15} />}
				{instructions[step]}
			</p>
			<div className="sample-actions">
				<button
					type="button"
					className="sample-go"
					disabled={step === 1 && !valid}
					onClick={() => {
						if (step === 3) setValue("");
						setStep((step + 1) % 4);
					}}
				>
					{
						[
							l("Importar exemplo", "Import sample"),
							l("Validar correção", "Check correction"),
							l("Gerar XML", "Generate XML"),
							l("Reiniciar", "Reset"),
						][step]
					}
				</button>
			</div>
		</div>
	);
}
