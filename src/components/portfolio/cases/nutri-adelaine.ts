import type { Case } from "./types";

export const nutriAdelaine: Case = {
	stack: ["Astro", "TypeScript", "Tailwind CSS"],
	headline: [
		"Da primeira dúvida à consulta.",
		"From first question to first visit.",
	],
	problem: [
		"Adelaine precisava apresentar o trabalho dela a quem ainda não a conhece e receber os pedidos de consulta pelo WhatsApp. O site tinha de abrir rápido no celular e aparecer no Google.",
		"Adelaine needed to introduce her work to people who don’t know her yet and take appointment requests on WhatsApp. The site had to open fast on a phone and show up on Google.",
	],
	chapters: [
		{
			title: [
				"De qualquer seção, a mesma conversa",
				"From any section, the same chat",
			],
			body: [
				"Não há formulário. Todo botão de agendar abre o WhatsApp dela com a mensagem já escrita.",
				"There is no form. Every booking button opens her WhatsApp with the message already written.",
			],
			media: {
				demo: [
					"Simulação: escolha uma seção e agende.",
					"Demo: pick a section, then book.",
				],
			},
		},
		{
			title: ["As respostas vêm antes", "Answers come first"],
			body: [
				"Quanto dura, como funciona, onde ela atende. Quem chega ao WhatsApp já sabe o que esperar da consulta.",
				"How long it takes, how it works, where she sees patients. People reach WhatsApp already knowing what to expect.",
			],
			media: {
				src: "/images/projects/nutri-adelaine-consulta.webp",
				alt: [
					"Seção que explica a consulta",
					"Section explaining the visit, in Portuguese",
				],
				width: 1800,
				height: 1330,
				phone: {
					src: "/images/projects/nutri-adelaine-consulta-celular.webp",
					width: 780,
					height: 1700,
				},
				crop: [0, 570, 780, 1120],
			},
		},
		{
			title: ["A marca é dela", "The brand is hers"],
			body: [
				"Cores, logo e fotos vêm da identidade da Adelaine, sem template pronto. A página é estática e quase não usa JavaScript, por isso abre rápido até no celular.",
				"Colors, logo and photos come from Adelaine’s own identity, with no off-the-shelf template. The page is static with almost no JavaScript, so it opens fast even on a phone.",
			],
			media: {
				src: "/images/projects/nutri-adelaine-inicio.webp",
				alt: ["Abertura do site", "The site’s opening screen, in Portuguese"],
				width: 1920,
				height: 1250,
				phone: {
					src: "/images/projects/nutri-adelaine-inicio-celular.webp",
					width: 780,
					height: 1960,
				},
				crop: [0, 0, 780, 1040],
			},
		},
	],
	result: {
		title: [
			"Nota 100 em tudo no PageSpeed, no celular e no computador.",
			"A perfect 100 on every PageSpeed category, mobile and desktop.",
		],
		body: [
			"Construí o site e medi a versão no ar em agosto de 2026. Para o Google, a página também informa em dados estruturados quem ela é, o registro profissional e a cidade.",
			"I built the site and measured the live version in August 2026. For Google, the page also states who she is, her license and her city as structured data.",
		],
	},
};
