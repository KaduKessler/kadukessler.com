import { useState } from "react";
import { useCopy } from "../copy";

/** From the kind of case to the service, and from there to the contact. */
export function ServiceGuide() {
	const l = useCopy();
	const [area, setArea] = useState(0);
	const [form, setForm] = useState(false);
	const areas = [
		{
			name: l("Tributos", "Taxes"),
			title: l("Cálculos tributários", "Tax calculations"),
			text: l(
				"Apuração e revisão de tributos com atualização, juros, multas e correção monetária.",
				"Assessment and review of taxes with updates, interest, fines and inflation adjustment.",
			),
		},
		{
			name: l("Contratos", "Contracts"),
			title: l("Cálculos financeiros", "Financial calculations"),
			text: l(
				"Atualização de valores, análise contratual e revisão de encargos.",
				"Updated amounts, contract analysis and review of charges.",
			),
		},
		{
			name: l("Trabalho", "Labor"),
			title: l("Cálculos trabalhistas", "Labor calculations"),
			text: l(
				"Apuração de verbas, reflexos, adicionais, FGTS e diferenças.",
				"Assessment of wages, additional pay, severance fund and differences.",
			),
		},
		{
			name: l("Previdência", "Pension"),
			title: l("Cálculos previdenciários", "Pension calculations"),
			text: l(
				"Revisão de benefícios, contribuições e diferenças.",
				"Review of benefits, contributions and differences.",
			),
		},
		{
			name: l("Município", "City hall"),
			title: l("Atendimento a municípios", "Services for municipalities"),
			text: l(
				"Precatórios e RPVs, liquidação de sentença, impugnação de cálculos e análise de laudos.",
				"Court-ordered payments, settlement of rulings, disputed calculations and report analysis.",
			),
		},
	];

	return (
		<div className="sim guide">
			<p className="guide-ask">
				{l("Sobre o que é o caso?", "What is the case about?")}
			</p>
			<div className="guide-areas">
				{areas.map(({ name }, i) => (
					<button
						key={name}
						type="button"
						className="sim-choice"
						aria-pressed={area === i}
						onClick={() => setArea(i)}
					>
						{name}
					</button>
				))}
			</div>
			<div className="sim-stack guide-service" aria-live="polite">
				{areas.map(({ title, text }, i) => (
					<div key={title} inert={area !== i}>
						<strong>{title}</strong>
						<p>{text}</p>
					</div>
				))}
			</div>
			<div className="guide-ways">
				{["WhatsApp", l("Formulário", "Form")].map((name, i) => (
					<button
						key={name}
						type="button"
						aria-pressed={form === !!i}
						onClick={() => setForm(!!i)}
					>
						{name}
					</button>
				))}
			</div>
			<div className="sim-stack guide-contact" aria-live="polite">
				<p className="guide-chat" inert={form}>
					<span className="guide-message">
						{l(
							"Olá! Vim pelo site da Eloo Perícias e gostaria de solicitar uma análise técnica.",
							"Hello! I came from the Eloo Perícias website and would like to request a technical review.",
						)}
					</span>
				</p>
				<dl inert={!form}>
					<div>
						<dt>{l("Assunto", "Subject")}</dt>
						<dd>
							{area === 4
								? l("Assessoria a Municípios", "Advice for municipalities")
								: l("Cálculos Judiciais", "Court calculations")}
						</dd>
					</div>
					<div>
						<dt>{l("Mensagem", "Message")}</dt>
						<dd>{l("Descreva sua demanda…", "Describe your request…")}</dd>
					</div>
				</dl>
			</div>
		</div>
	);
}
