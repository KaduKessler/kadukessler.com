import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { useCopy } from "../copy";

/** Every section of the site ends in the same conversation. */
export function BookVisit() {
	const l = useCopy();
	const [section, setSection] = useState(0);
	const [chatting, setChatting] = useState(false);
	const book = useRef<HTMLButtonElement>(null);
	const back = useRef<HTMLButtonElement>(null);
	const sections = [
		{
			tab: l("Sobre", "About"),
			title: l("Cuidar começa por escutar.", "Care starts with listening."),
			text: l(
				"Nutricionista formada pela Universidade Franciscana. CRN‑2 12835.",
				"Nutrition degree from Universidade Franciscana. License CRN‑2 12835.",
			),
		},
		{
			tab: l("Para quem", "Who for"),
			title: l("Em quais situações posso ajudar.", "How I can help."),
			text: l(
				"Emagrecimento, saúde metabólica e a relação com a alimentação.",
				"Weight loss, metabolic health and your relationship with food.",
			),
		},
		{
			tab: l("Consulta", "The visit"),
			title: l(
				"Primeiro entender. Depois orientar.",
				"Understand first. Then advise.",
			),
			text: l(
				"A primeira leva de 1h30 a 2h. Presencial em 4 cidades ou online.",
				"The first one takes 1.5 to 2 hours. In person in 4 cities, or online.",
			),
		},
	];

	function toggle(open: boolean) {
		setChatting(open);
		requestAnimationFrame(() =>
			(open ? back : book).current?.focus({ preventScroll: true }),
		);
	}

	return (
		<div className="sim visit">
			<div className="visit-site" inert={chatting}>
				<div className="visit-brand">
					Adelaine Bitencourt Kessler
					<small>{l("Nutricionista", "Nutritionist")}</small>
				</div>
				<div className="visit-tabs">
					{sections.map(({ tab }, i) => (
						<button
							key={tab}
							type="button"
							aria-pressed={section === i}
							onClick={() => setSection(i)}
						>
							{tab}
						</button>
					))}
				</div>
				<div className="sim-stack visit-text" aria-live="polite">
					{sections.map(({ title, text }, i) => (
						<div key={title} inert={section !== i}>
							<strong>{title}</strong>
							<p>{text}</p>
						</div>
					))}
				</div>
				<button
					ref={book}
					type="button"
					className="visit-book"
					onClick={() => toggle(true)}
				>
					{l("Agendar consulta", "Book a visit")}
					<ArrowUpRight size={16} aria-hidden />
				</button>
			</div>
			<div className="visit-chat" data-open={chatting} inert={!chatting}>
				<div className="visit-bar">
					<button
						ref={back}
						type="button"
						aria-label={l("Voltar ao site", "Back to the site")}
						onClick={() => toggle(false)}
						onKeyDown={(e) => e.key === "Escape" && toggle(false)}
					>
						<ArrowLeft size={18} aria-hidden />
					</button>
					<span>
						Adelaine
						<small>WhatsApp</small>
					</span>
				</div>
				<p className="visit-hint">
					{l(
						"A mensagem já chega escrita. Aqui, nada é enviado.",
						"The message is already written. Nothing is sent here.",
					)}
				</p>
				<div className="visit-draft">
					<p>
						{l(
							"Olá, Adelaine! Encontrei seu site e gostaria de saber mais sobre as consultas e a disponibilidade de horários.",
							"Hi, Adelaine! I found your website and would like to know more about appointments and available times.",
						)}
					</p>
				</div>
			</div>
		</div>
	);
}
