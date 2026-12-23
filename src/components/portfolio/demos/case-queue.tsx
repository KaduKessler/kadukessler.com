import { Check, CircleAlert, Clock, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useCopy } from "../copy";

const numbers = [
	"5001234-12.2024",
	"5004567-88.2023",
	"5007890-01.2025",
	"5009321-45.2024",
];
/** This one comes back incomplete the first time. */
const PARTIAL = 1;
type State = "ready" | "running" | "closed" | "partial" | "done";

/** One button that follows the queue: run, close halfway, resume, retry. */
export function CaseQueue() {
	const l = useCopy();
	const [state, setState] = useState<State>("ready");
	const [progress, setProgress] = useState([0, 0, 0, 0]);
	const [retry, setRetry] = useState(false);
	const limit = (i: number) => (i === PARTIAL && !retry ? 60 : 100);
	const now = progress.findIndex((value, i) => value < limit(i));
	useEffect(() => {
		if (state !== "running") return;
		const timer = setTimeout(() => {
			if (now < 0) setState(retry ? "done" : "partial");
			else
				setProgress(
					progress.map((value, i) => (i === now ? value + 20 : value)),
				);
		}, 260);
		return () => clearTimeout(timer);
	});
	const actions: Record<State, [label: string, next: () => void]> = {
		ready: [
			l("Baixar os 4 processos", "Download the 4 cases"),
			() => setState("running"),
		],
		running: [
			l("Fechar o aplicativo", "Close the app"),
			() => setState("closed"),
		],
		closed: [l("Abrir de novo", "Open it again"), () => setState("running")],
		partial: [
			l("Baixar o que falta", "Download what is missing"),
			() => {
				setRetry(true);
				setState("running");
			},
		],
		done: [
			l("Esvaziar a fila", "Clear the queue"),
			() => {
				setProgress([0, 0, 0, 0]);
				setRetry(false);
				setState("ready");
			},
		],
	};
	const notes: Record<State, string> = {
		ready: l("Lista colada, pronta para baixar.", "List pasted, ready to go."),
		running: l("Baixando em segundo plano.", "Downloading in the background."),
		closed: l(
			"Aplicativo fechado. A fila ficou salva.",
			"App closed. The queue is saved.",
		),
		partial: l("3 completos e 1 incompleto.", "3 complete and 1 incomplete."),
		done: l("4 processos, um PDF para cada.", "4 cases, one PDF each."),
	};
	const [label, next] = actions[state];

	return (
		<div className="sim queue" data-state={state}>
			<div className="sim-head">
				<strong>{l("Fila", "Queue")}</strong>
				<span>{l("números fictícios", "fictional numbers")}</span>
			</div>
			<ol>
				{numbers.map((number, i) => {
					const value = progress[i];
					const short = i === PARTIAL && value === 60 && !retry;
					return (
						<li key={number} data-short={short}>
							<span>{number}</span>
							<span>
								{value === 100 ? (
									<Check size={16} aria-hidden />
								) : short ? (
									<CircleAlert size={16} aria-hidden />
								) : value > 0 && state === "running" ? (
									<LoaderCircle size={16} aria-hidden />
								) : (
									<Clock size={16} aria-hidden />
								)}
								{value === 100
									? "PDF"
									: short
										? l("Incompleto", "Incomplete")
										: value > 0
											? `${value}%`
											: l("Na fila", "Queued")}
							</span>
							<i style={{ scale: `${value / 100} 1` }} />
						</li>
					);
				})}
			</ol>
			<div className="queue-foot">
				<output aria-live="polite">{notes[state]}</output>
				<button type="button" className="sim-action" onClick={next}>
					{label}
				</button>
			</div>
		</div>
	);
}
