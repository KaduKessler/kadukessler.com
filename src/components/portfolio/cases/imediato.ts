import type { Case } from "./types";

export const imediato: Case = {
	headline: [
		"O servidor está bem? A resposta cabe no celular.",
		"Is the server fine? The answer fits on a phone.",
	],
	problem: [
		"Ver quanto um servidor está usando é só o começo. Falta saber para onde vão os recursos, o que está perto do limite e se serviços, backups e segurança estão em dia, e cada resposta fica em um lugar. Criei o Imediato para reunir tudo e mostrar primeiro o que precisa de atenção.",
		"Seeing how much a server is using is only the start. You still need to know where the resources go, what is close to its limit and whether services, backups and security are in order, and each answer lives in a different place. I created Imediato to bring it all together and show first what needs attention.",
	],
	chapters: [
		{
			title: [
				"O capitão conta o que houve",
				"The captain tells you what happened",
			],
			body: [
				"Um gato capitão está de vigia nas telas. O que é grave vira a cena principal, em quadrinhos. O resto fica em linhas curtas, cada uma com o atalho para ver mais.",
				"A cat captain keeps watch on the screens. Anything serious becomes the main scene, drawn as a comic. The rest stays in short lines, each with a shortcut to see more.",
			],
			media: {
				src: "/images/projects/imediato-visao.webp",
				alt: [
					"Visão geral, com dados de exemplo",
					"Overview in Portuguese, with sample data",
				],
				width: 1920,
				height: 1200,
				frame: [386, 86, 1514, 844],
				phone: {
					src: "/images/projects/imediato-visao-celular.webp",
					width: 780,
					height: 1688,
				},
				crop: [8, 116, 764, 706],
			},
		},
		{
			title: ["Avisa antes de faltar memória", "Warns before memory runs out"],
			body: [
				"Um serviço saudável sobe e desce. Um com vazamento só cresce. O Imediato compara as últimas 24 horas e aponta qual pede atenção.",
				"A healthy service goes up and down. A leaking one only grows. Imediato compares the last 24 hours and points out which one needs attention.",
			],
			media: {
				demo: [
					"Simulação: avance as horas e veja quando o alerta aparece.",
					"Demo: move through the hours and see when the warning shows up.",
				],
			},
		},
		{
			title: ["O aviso vai até o celular", "The warning reaches the phone"],
			body: [
				"A notificação chega mesmo com o painel fechado. Dá para escolher o que merece aviso, como disco cheio, backup com erro ou um serviço que parou.",
				"The notification arrives even with the console closed. You choose what deserves one, such as a full disk, a failed backup or a service that stopped.",
			],
			media: {
				src: "/images/projects/imediato-avisos.webp",
				alt: [
					"Tela de avisos, com dados de exemplo",
					"Notifications screen in Portuguese, with sample data",
				],
				width: 1920,
				height: 1200,
				frame: [386, 86, 1514, 692],
				phone: {
					src: "/images/projects/imediato-avisos-celular.webp",
					width: 780,
					height: 1688,
				},
				crop: [8, 116, 764, 754],
			},
		},
		{
			title: ["Um mês em cada linha", "A month on every line"],
			body: [
				"Cada quadrado é um dia. O dia ruim aparece sem abrir nenhum relatório.",
				"Each square is a day. A bad day stands out without opening any report.",
			],
			media: {
				src: "/images/projects/imediato-sites.webp",
				alt: [
					"Disponibilidade de 30 dias, com dados de exemplo",
					"30-day availability in Portuguese, with sample data",
				],
				width: 1920,
				height: 1200,
				frame: [386, 466, 1514, 424],
				phone: {
					src: "/images/projects/imediato-sites-celular.webp",
					width: 780,
					height: 1688,
				},
				crop: [8, 850, 764, 596],
			},
		},
	],
	care: {
		title: ["Primeiro olhar, depois mexer", "Look first, change later"],
		items: [
			{
				title: ["Acompanhar não altera nada", "Watching changes nothing"],
				body: [
					"A parte que acompanha o servidor só consegue ler.",
					"The part that watches the server can only read.",
				],
			},
			{
				title: ["Alterar pede confirmação", "Changes need confirmation"],
				body: [
					"Mudar algo no servidor é opcional e exige um PIN, a digital ou o rosto.",
					"Changing something on the server is optional and takes a PIN, a fingerprint or a face.",
				],
			},
			{
				title: ["Dado sensível oculto", "Sensitive data hidden"],
				body: [
					"As senhas reconhecidas nos registros são escondidas antes de chegar à tela.",
					"Passwords recognized in the logs are hidden before they reach the screen.",
				],
			},
		],
	},
	result: {
		title: [
			"Em uso no meu servidor, instalado no celular.",
			"Running on my server, installed on my phone.",
		],
		body: [
			"Desenvolvi a coleta dos dados, os avisos e as telas. O código é privado, e as imagens desta página usam dados de exemplo.",
			"I built the data collection, the notifications and the screens. The code is private, and the images on this page use sample data.",
		],
	},
};
