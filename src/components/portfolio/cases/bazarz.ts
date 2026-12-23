import type { Case } from "./types";

export const bazarz: Case = {
	stack: ["Next.js", "TypeScript", "Directus"],
	headline: [
		"O comércio de um servidor de DayZ, organizado.",
		"Trade on a DayZ server, organized.",
	],
	problem: [
		"Um clã de DayZ, jogo de sobrevivência online, mantém um estoque de itens para os jogadores. Faltava um lugar para ver o que havia, reservar e acompanhar cada pedido.",
		"A clan in DayZ, an online survival game, keeps a stock of items for its players. There was no place to see what was available, reserve it and follow each order.",
	],
	chapters: [
		{
			title: ["O estoque à vista", "The stock in plain sight"],
			body: [
				"O jogador entra com o Discord, filtra o catálogo e escolhe. Os preços são em dinheiro do jogo.",
				"Players sign in with Discord, filter the catalog and choose. Prices are in in-game money.",
			],
			media: {
				src: "/images/projects/bazarz-catalogo.webp",
				alt: ["Itens do catálogo", "Catalog items, in Portuguese"],
				width: 1936,
				height: 1166,
				phone: {
					src: "/images/projects/bazarz-catalogo-celular.webp",
					width: 716,
					height: 1166,
				},
				crop: [0, 0, 716, 1166],
			},
		},
		{
			title: ["Do pedido à entrega", "From order to delivery"],
			body: [
				"Cada reserva avisa a administração no Discord e muda de status até a entrega dentro do jogo. Enquanto está pendente, o jogador pode cancelar.",
				"Each reservation notifies the admins on Discord and changes status until it is delivered in the game. While it is pending, the player can cancel.",
			],
			media: {
				demo: [
					"Simulação: reserve como jogador, depois aprove e entregue como administrador.",
					"Demo: reserve as the player, then approve and deliver as the admin.",
				],
			},
		},
	],
	result: {
		title: [
			"De ferramenta do clã a projeto aberto.",
			"From clan tool to open project.",
		],
		body: [
			"Tirei a marca fixa para que qualquer servidor possa usar. O código é público.",
			"I took out the fixed branding so any server can use it. The code is public.",
		],
	},
};
