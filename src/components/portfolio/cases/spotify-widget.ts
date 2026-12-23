import type { Case } from "./types";

export const spotifyWidget: Case = {
	stack: ["TypeScript", "React", "Fastify", "SQLite"],
	headline: [
		"A música de agora, no seu perfil do GitHub.",
		"The song playing now, on your GitHub profile.",
	],
	problem: [
		"Muita gente mostra no perfil do GitHub a música que está ouvindo, quase sempre por um serviço externo. Eu queria um widget que cada um pudesse hospedar, com a própria conta do Spotify.",
		"Many people show the song they are playing on their GitHub profile, usually through an external service. I wanted a widget anyone could host, with their own Spotify account.",
	],
	chapters: [
		{
			title: ["Ajuste e veja na hora", "Adjust and see it right away"],
			body: [
				"Fundo, cor do texto e tamanho mudam no painel, sem código. O link acompanha cada escolha.",
				"Background, text color and size change in the panel, with no code. The link follows every choice.",
			],
			media: {
				demo: [
					"Simulação: mude o fundo e o tamanho e acompanhe o link.",
					"Demo: change the background and the size and watch the link.",
				],
			},
		},
		{
			title: ["Um link para colar", "One link to paste"],
			body: [
				"O painel entrega o código pronto para README, para site ou só o endereço. Depois de colado, a música se atualiza sozinha.",
				"The panel hands over the snippet for a README, for a site, or just the address. Once pasted, the song updates by itself.",
			],
			media: {
				src: "/images/projects/spotify-widget-painel.webp",
				alt: [
					"Painel com o widget e os links",
					"Panel with the widget and the links, in Portuguese",
				],
				width: 1740,
				height: 850,
				phone: {
					src: "/images/projects/spotify-widget-painel-celular.webp",
					width: 780,
					height: 1030,
				},
				crop: [44, 174, 692, 840],
			},
		},
	],
	care: {
		title: ["Cada um com a sua conta", "Everyone on their own account"],
		items: [
			{
				title: ["Credencial própria", "Own credentials"],
				body: [
					"Cada usuário conecta o próprio Spotify. Não existe chave dividida.",
					"Each user connects their own Spotify. There is no shared key.",
				],
			},
			{
				title: ["Acesso controlado", "Controlled access"],
				body: [
					"A entrada é por senha ou GitHub, com permissões de administrador, usuário ou leitor.",
					"People sign in with a password or GitHub, as admin, user or viewer.",
				],
			},
		],
	},
	result: {
		title: [
			"Código aberto e em uso no meu perfil.",
			"Open source and running on my profile.",
		],
		body: [
			"A instalação sobe em um contêiner que se configura sozinho na primeira vez. Depois, a instância é de quem a hospeda.",
			"It installs as a container that sets itself up on the first run. From then on, the instance belongs to whoever hosts it.",
		],
	},
};
