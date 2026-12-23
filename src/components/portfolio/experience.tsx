import { ArrowUpRight, Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Adelaine } from "./Adelaine";
import { useCopy } from "./copy";
import { Pario } from "./Pario";
import { Saldin } from "./Saldin";

const english: Record<
	string,
	{
		type: string;
		headline: string;
		story: string;
		hint: string;
		labels: string[];
	}
> = {
	"pdv-fiscal": {
		type: "Restaurant point of sale",
		headline: "From order to tax receipt.",
		story:
			"I added receipt issuance and cancellation to the restaurant’s existing checkout. Staff can now issue an NFC-e as soon as payment arrives.",
		hint: "Edit the order, take a Pix payment and issue a receipt.",
		labels: ["Quick order", "Delivery orders"],
	},
	saldin: {
		type: "Finance assistant",
		headline: "Everyone pays their share.",
		story:
			"I built a Telegram assistant that reads receipts, assigns items to each person and generates a Pix request for each friend.",
		hint: "Change who pays for each item and watch the totals.",
		labels: ["Split bill", "Chat with the assistant"],
	},
	"nutri-adelaine": {
		type: "Professional website",
		headline: "From website to appointment.",
		story:
			"I created a page introducing the nutritionist, her consultations and locations. Patients can open WhatsApp with a booking request ready to send.",
		hint: "Tap to book and choose the appointment type.",
		labels: ["Home", "About", "Consultation"],
	},
};
const highlights: Record<string, [string, string]> = {
	"pdv-fiscal": [
		"Do pedido à nota fiscal.",
		"Integrei a emissão e o cancelamento de notas ao caixa que o restaurante já usava. Hoje a equipe emite a NFC-e assim que recebe o pagamento.",
	],
	saldin: [
		"Cada um paga o que pediu.",
		"Criei um assistente no Telegram que lê a nota fiscal, separa os itens por pessoa e gera uma cobrança por Pix para cada amigo.",
	],
	"nutri-adelaine": [
		"Do site ao agendamento.",
		"Criei uma página para apresentar a nutricionista, explicar a consulta e mostrar onde ela atende. O paciente já chega ao WhatsApp com o pedido de agendamento pronto.",
	],
};
export const projects = [
	{
		name: "Parió",
		title: "Parió PDV",
		slug: "pdv-fiscal",
		type: "Sistema para restaurante",
		headline: "Do pedido à nota fiscal.",
		story:
			"Integrei ao sistema que o restaurante já usava a emissão e o cancelamento de NFC-e. Hoje a equipe emite as notas no próprio caixa, todos os dias.",
		hint: "Ajuste o pedido, receba com Pix e emita a nota.",
		Demo: Pario,
		color: "#ff9958",
		shots: [
			["pario-pdv-pedido-rapido", "Pedido rápido"],
			["pario-pdv-cover", "Pedidos de delivery"],
		],
	},
	{
		name: "Saldin",
		title: "Saldin",
		slug: "saldin",
		type: "Assistente financeiro",
		headline: "Cada um paga o que pediu.",
		story:
			"Criei um assistente que registra gastos pelo Telegram e lê os itens da nota fiscal. Na hora de dividir a conta, cada pessoa pode pagar sua parte por Pix.",
		hint: "Troque o responsável por cada item e acompanhe os totais.",
		Demo: Saldin,
		color: "#67e5b5",
		shots: [
			["saldin-split", "Divisão da conta"],
			["saldin-chat", "Conversa com o assistente"],
		],
	},
	{
		name: "Adelaine",
		title: "Adelaine Nutrição",
		slug: "nutri-adelaine",
		type: "Site profissional",
		headline: "Da primeira visita ao contato.",
		story:
			"Desenvolvi o site da Adelaine para apresentar sua abordagem e explicar como funciona a consulta. Quem quer marcar um horário chega ao WhatsApp com a mensagem pronta.",
		hint: "Toque em agendar e escolha o formato da consulta.",
		Demo: Adelaine,
		color: "#dfbc75",
		shots: [
			["nutri-adelaine-cover", "Página inicial"],
			["nutri-adelaine-sobre", "Sobre a nutricionista"],
			["nutri-adelaine-consulta", "A consulta"],
		],
	},
];
export function Experience({
	project: p,
	stable = false,
}: {
	project: (typeof projects)[number];
	stable?: boolean;
}) {
	const l = useCopy();
	const [real, setReal] = useState(false);
	const [shots, setShots] = useState<Record<string, number>>({});
	const shot = shots[p.slug] ?? 0;
	const setShot = (i: number) => setShots({ ...shots, [p.slug]: i });
	const choices = stable ? projects : [p];
	const dialog = useRef<HTMLDialogElement>(null);
	const [src, ptLabel] = p.shots[shot];
	const label = l(ptLabel, english[p.slug].labels[shot]);
	const photo = (
		<img
			src={`/images/projects/${src}.webp`}
			alt={`${label} · ${p.title}`}
			loading="lazy"
		/>
	);
	return (
		<article
			data-morph={stable ? p.slug : undefined}
			style={{ "--accent-local": p.color } as React.CSSProperties}
		>
			<section>
				<div className="eyebrow">{l(p.type, english[p.slug].type)}</div>
				<div className="title-stack">
					{choices.map((item) => (
						<h2
							key={item.slug}
							inert={item !== p}
							data-morph-title={item === p ? "" : undefined}
						>
							{item.slug === "nutri-adelaine"
								? l(item.title, "Adelaine Nutrition")
								: item.title}
						</h2>
					))}
				</div>
				{stable ? (
					<div className="headline-stack">
						{choices.map((item) => (
							<h3 key={item.slug} inert={p !== item}>
								{l(highlights[item.slug][0], english[item.slug].headline)}
							</h3>
						))}
					</div>
				) : (
					<h3>{p.headline}</h3>
				)}
				<div className="story-stack">
					{choices.map((item) => (
						<p key={item.slug} inert={p !== item}>
							{stable
								? l(highlights[item.slug][1], english[item.slug].story)
								: item.story}
						</p>
					))}
				</div>
				<Link reloadDocument={!stable} to={`/projects/${p.slug}`}>
					{l("Ver estudo completo", "View case study")} <ArrowUpRight />
				</Link>
			</section>
			<div className="showcase" data-morph-media="">
				<div className="switcher">
					{[l("Experimentar", "Try it"), l("Telas reais", "Screenshots")].map(
						(label, i) => (
							<button
								type="button"
								key={label}
								aria-pressed={real === !!i}
								onClick={() => setReal(!!i)}
							>
								{label}
							</button>
						),
					)}
				</div>
				<div className="stage">
					{choices.map((item) => (
						<div
							key={item.slug}
							inert={real || item !== p}
							className="media-layer"
						>
							<item.Demo />
						</div>
					))}
					<div className="shots media-layer" inert={!real}>
						<button
							type="button"
							aria-label={l("Ampliar tela", "Enlarge screenshot")}
							onClick={() => dialog.current?.showModal()}
						>
							{photo}
							<Expand />
						</button>
						<div>
							{p.shots.map(([id, name], i) => (
								<button
									type="button"
									key={id}
									aria-pressed={shot === i}
									onClick={() => setShot(i)}
								>
									{l(name, english[p.slug].labels[i])}
								</button>
							))}
						</div>
						<dialog ref={dialog} aria-label={label}>
							<button
								type="button"
								aria-label={l("Fechar imagem", "Close image")}
								onClick={() => dialog.current?.close()}
							>
								<X />
							</button>
							{photo}
						</dialog>
					</div>
				</div>
				<div className="hint">
					{choices.map((item) => (
						<span key={item.slug} inert={real || item !== p}>
							<b>{l("Simulação", "Demo")}</b> ·{" "}
							{l(item.hint, english[item.slug].hint)}
						</span>
					))}
					<span inert={!real}>
						{l("Toque na imagem para ampliar.", "Tap the image to enlarge.")}
					</span>
				</div>
			</div>
		</article>
	);
}
