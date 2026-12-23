import type { Case } from "./types";

export const elooOffices: Case = {
	stack: ["WordPress", "Elementor", "SEO"],
	headline: [
		"O coworking que se conhece antes da visita.",
		"A coworking space you know before you visit.",
	],
	problem: [
		"A Eloo Offices, coworking em Santa Maria, precisava mostrar o espaço para quem procura um lugar para trabalhar e transformar esse interesse em visitas marcadas.",
		"Eloo Offices, a coworking space in Santa Maria, Brazil, needed to show its rooms to people looking for a place to work and turn that interest into booked tours.",
	],
	chapters: [
		{
			title: ["Preço sem precisar perguntar", "Prices without having to ask"],
			body: [
				"Organizei os espaços por capacidade e por tempo de uso: hora, turno, dia ou mês. Os valores ficam abertos no site.",
				"I organized the rooms by capacity and by length of stay: hour, shift, day or month. Prices are open on the site.",
			],
			media: {
				demo: [
					"Simulação com a tabela da página Planos e Preços, de 12/2026.",
					"Demo with the price table published on the site, as of 12/2026.",
				],
			},
		},
		{
			title: ["Fotos do lugar de verdade", "Photos of the real place"],
			body: [
				"Cada tipo de espaço aparece com fotos do próprio coworking e uma explicação curta de para quem ele serve.",
				"Each type of room appears with photos of the coworking itself and a short note on who it suits.",
			],
			media: {
				src: "/images/projects/eloo-offices-espacos.webp",
				alt: ["Seção dos espaços", "The rooms section, in Portuguese"],
				width: 1800,
				height: 1330,
				phone: {
					src: "/images/projects/eloo-offices-espacos-celular.webp",
					width: 580,
					height: 945,
				},
				crop: [0, 0, 580, 945],
			},
		},
		{
			title: ["Tudo leva à visita", "Everything leads to a tour"],
			body: [
				"Em qualquer página, um botão abre o WhatsApp da equipe com a mensagem pronta.",
				"On every page, a button opens the team’s WhatsApp with a message ready to send.",
			],
			media: {
				src: "/images/projects/eloo-offices-inicio.webp",
				alt: ["Abertura do site", "The site’s opening screen, in Portuguese"],
				width: 1800,
				height: 1300,
				phone: {
					src: "/images/projects/eloo-offices-inicio-celular.webp",
					width: 780,
					height: 1295,
				},
				crop: [0, 0, 780, 1120],
			},
		},
	],
	result: {
		title: [
			"No ar, com cada página preparada para a busca local.",
			"Live, with every page set up for local search.",
		],
		body: [
			"Construí o site e cuidei do SEO, para quem procura coworking em Santa Maria chegar até ele.",
			"I built the site and handled the SEO, so people looking for coworking in Santa Maria can find it.",
		],
	},
};
