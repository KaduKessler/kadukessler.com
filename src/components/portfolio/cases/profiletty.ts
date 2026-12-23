import type { Case } from "./types";

export const profiletty: Case = {
	stack: ["TypeScript", "Node.js", "SVG"],
	headline: [
		"Seu perfil do GitHub com cara de terminal.",
		"Your GitHub profile, terminal style.",
	],
	problem: [
		"Os cartões de perfil costumam vir de um serviço online, que gera a imagem. Eu queria um que não dependesse disso e criei um gerador que transforma dois arquivos de texto numa imagem que fica com você.",
		"Profile cards usually come from an online service that generates the image. I wanted one that did not depend on that, so I made a generator that turns two text files into an image that stays with you.",
	],
	chapters: [
		{
			title: ["Seu nome, seu tema", "Your name, your theme"],
			body: [
				"Um arquivo de texto traz o desenho e outro, as informações. São 20 temas prontos, entre claros e escuros.",
				"One text file holds the art and another holds the information. There are 20 ready-made themes, some light and some dark.",
			],
			media: {
				demo: [
					"Simulação com 5 dos 20 temas: escreva seu usuário e troque as cores.",
					"Demo with 5 of the 20 themes: type your username and switch colors.",
				],
			},
		},
		{
			title: ["O resultado é uma imagem", "The result is an image"],
			body: [
				"O cartão é um SVG guardado no seu próprio repositório. Não há servidor, chave nem rastreamento.",
				"The card is an SVG kept in your own repository. There is no server, key or tracking.",
			],
			media: {
				src: "/images/projects/profiletty-cover.webp",
				alt: ["Cartão gerado", "Generated card"],
				width: 1280,
				height: 720,
				frame: [0, 90, 1280, 540],
				crop: [10, 105, 440, 395],
			},
		},
	],
	result: {
		title: [
			"Código aberto, sem dependências.",
			"Open source, with no dependencies.",
		],
		body: [
			"Basta ter o Node.js. A licença é MIT, e a documentação está em três idiomas.",
			"All it needs is Node.js. The license is MIT, and the documentation comes in three languages.",
		],
	},
};
