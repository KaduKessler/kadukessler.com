import type { Case } from "./types";

export const bdkHub: Case = {
	stack: ["React", "Hono", "PostgreSQL", "LiveKit"],
	role: [
		"Criação, desenvolvimento e manutenção",
		"Concept, development and upkeep",
	],
	headline: [
		"Um lugar para a comunidade assistir junto.",
		"A place for the community to watch together.",
	],
	problemLabel: ["Contexto", "Context"],
	problem: [
		"Eu mantenho um servidor de Discord de amigos. Faltava um site que reunisse o que a comunidade usa: salas para assistir junto, perfis e moderação. Só entra quem é membro do servidor.",
		"I run a Discord server for friends. It lacked one site with everything the community uses: watch-together rooms, profiles and moderation. Only server members can get in.",
	],
	chapters: [
		{
			title: ["Salas para assistir junto", "Rooms to watch together"],
			body: [
				"As salas podem ser abertas ou privativas, com convite e moderação. O saguão mostra quem está transmitindo e quantas pessoas estão em cada uma.",
				"Rooms can be open or private, with invites and moderation. The lobby shows who is streaming and how many people are in each one.",
			],
			media: {
				src: "/images/projects/bdk-hub-salas.webp",
				alt: [
					"Saguão do Telão, com dados fictícios",
					"Watch-together lobby in Portuguese, with fictional data",
				],
				width: 1920,
				height: 2282,
				frame: [58, 952, 1203, 560],
				crop: [58, 952, 602, 560],
			},
		},
		{
			title: ["Cada um monta a sua tela", "Everyone sets up their own view"],
			body: [
				"Várias telas ao mesmo tempo, em grade ou em destaque. O volume é separado para cada pessoa que transmite.",
				"Several screens at once, in a grid or spotlight. Each person streaming has a volume of their own.",
			],
			media: {
				demo: [
					"Simulação: toque numa tela para destacar e ajuste os volumes.",
					"Demo: tap a screen to spotlight it and set the volumes.",
				],
			},
		},
		{
			title: ["Transmissão que não pesa", "Streaming that stays light"],
			body: [
				"Vídeo e áudio passam pelo LiveKit. Quem transmite envia uma vez, e o servidor distribui para a sala.",
				"Video and audio go through LiveKit. Each broadcaster uploads once, and the server distributes it to the room.",
			],
			points: [
				[
					"O servidor confere o que cada tela envia",
					"The server checks what each screen sends",
				],
				[
					"Limite de 720p, que sobe para 1080p com a tag do servidor",
					"A 720p limit that rises to 1080p with the server tag",
				],
			],
			media: {
				src: "/images/projects/bdk-hub-sala.webp",
				alt: [
					"Sala com duas telas no ar, com dados fictícios",
					"Room in Portuguese with two live screens, with fictional data",
				],
				width: 1920,
				height: 990,
				phone: {
					src: "/images/projects/bdk-hub-sala-celular.webp",
					width: 780,
					height: 1040,
				},
				crop: [0, 0, 780, 1040],
			},
		},
		{
			title: ["Um perfil com história", "A profile with history"],
			body: [
				"Mensagens, horas em call, recordes e medalhas que sobem de nível. Um bot somente leitura registra a atividade, e as medalhas são recalculadas a partir desse histórico.",
				"Messages, call hours, records and badges that level up. A read-only bot records the activity, and badges are recalculated from that history.",
			],
			media: {
				src: "/images/projects/bdk-hub-perfil.webp",
				alt: [
					"Perfil de um membro, com dados fictícios",
					"Member profile in Portuguese, with fictional data",
				],
				width: 1920,
				height: 1770,
				frame: [235, 455, 1450, 1180],
				phone: {
					src: "/images/projects/bdk-hub-perfil-celular.webp",
					width: 780,
					height: 760,
				},
				crop: [0, 0, 780, 760],
			},
		},
	],
	care: {
		title: ["O que sustenta a comunidade", "What keeps the community going"],
		items: [
			{
				title: ["Moderação", "Moderation"],
				body: [
					"Ferramentas para cuidar de salas, medalhas e avisos, com histórico de alterações.",
					"Tools to manage rooms, badges and announcements, with an audit trail.",
				],
			},
			{
				title: ["Bardo, o bot de música", "Bardo, the music bot"],
				body: [
					"Toca em várias salas de voz ao mesmo tempo.",
					"Plays in several voice rooms at once.",
				],
			},
			{
				title: ["Publicação automática", "Automated releases"],
				body: [
					"Verificações e atualizações automatizadas da aplicação e dos bots.",
					"Automated checks and releases for the application and the bots.",
				],
			},
		],
	},
	result: {
		title: [
			"De um bot do Discord ao site da comunidade inteira.",
			"From a Discord bot to the whole community’s site.",
		],
		body: [
			"Desenvolvi a aplicação web, a API e os bots e cuido das atualizações. O projeto segue em desenvolvimento, com código privado.",
			"I built the web app, API and bots and manage releases. The project is still in development, with private code.",
		],
	},
};
