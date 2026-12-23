import type { Case } from "./types";

export const bdkPaddock: Case = {
	stack: [".NET", "JavaScript", "SQLite", "Docker"],
	headline: [
		"O fim de semana de corrida, na hora de cada um.",
		"Race weekend, on everyone’s own clock.",
	],
	problem: [
		"Um grupo de amigos queria acompanhar junto a temporada de Fórmula 1. Cada um procurava os horários por conta própria e fazia a conversão de fuso.",
		"A group of friends wanted to follow the Formula 1 season together. Each of them looked up the times alone and converted the time zone.",
	],
	chapters: [
		{
			title: ["O horário já convertido", "Times already converted"],
			body: [
				"O calendário mostra cada sessão no fuso de quem está vendo, e uma contagem regressiva indica quanto falta para a próxima.",
				"The calendar shows each session in the viewer’s own time zone, and a countdown says how long until the next one.",
			],
			media: {
				demo: [
					"Simulação: troque a cidade e veja os horários mudarem.",
					"Demo: switch the city and watch the times change.",
				],
			},
		},
		{
			title: ["Um fim de semana por tela", "One weekend per screen"],
			body: [
				"Ao abrir uma etapa, aparecem as sessões, com dia, janela e duração.",
				"Opening a round lists its sessions, with the day, time window and duration.",
			],
			media: {
				src: "/images/projects/bdk-paddock-etapa.webp",
				alt: [
					"Sessões do GP da Holanda",
					"Dutch Grand Prix sessions, in Portuguese",
				],
				width: 1452,
				height: 1330,
				frame: [25, 22, 1397, 1308],
				phone: {
					src: "/images/projects/bdk-paddock-etapa-celular.webp",
					width: 712,
					height: 1192,
				},
				crop: [12, 12, 681, 1172],
			},
		},
	],
	result: {
		title: [
			"Em uso pelo grupo, que acompanha a temporada num lugar só.",
			"In use by the group, following the season in one place.",
		],
		body: [
			"Só entra quem é membro, e o painel de controle é exclusivo dos administradores. A publicação passa por testes de segurança automáticos.",
			"Only members get in, and the control panel is for admins only. Every release goes through automatic security tests.",
		],
	},
};
