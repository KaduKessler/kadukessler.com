import type { Case } from "./types";

export const medidasPessoais: Case = {
	stack: ["NestJS", "React", "PostgreSQL", "Docker"],
	headline: [
		"Suas medidas uma vez só. Depois, um código.",
		"Your measurements just once. Then, a code.",
	],
	problem: [
		"Cada loja online tem a sua tabela e pede as mesmas medidas de novo. O cliente repete o trabalho e ainda pode errar o tamanho.",
		"Every online store has its own size chart and asks for the same measurements again. The shopper repeats the work and may still get the size wrong.",
	],
	chapters: [
		{
			title: ["Um cadastro que é do cliente", "A profile the customer owns"],
			body: [
				"A pessoa guarda seis medidas e recebe um código. Pode corrigir os números ou excluir a conta, o que apaga todos os dados.",
				"People save six measurements and get a code. They can correct the numbers or delete the account, which erases all the data.",
			],
			media: {
				src: "/images/projects/medidas-pessoais-painel.webp",
				alt: [
					"Parte do painel, com medidas fictícias",
					"Part of the dashboard, in Portuguese, with fictional measurements",
				],
				width: 960,
				height: 1040,
				phone: {
					src: "/images/projects/medidas-pessoais-painel-celular.webp",
					width: 780,
					height: 1040,
				},
				crop: [0, 0, 780, 1040],
			},
		},
		{
			title: ["A loja recebe o tamanho", "The store gets the size"],
			body: [
				"Com o código, a loja consulta as medidas pela API e sugere o tamanho. Se o cliente mudar um número, o código continua o mesmo.",
				"With the code, the store reads the measurements through the API and suggests a size. If the customer changes a number, the code stays the same.",
			],
			media: {
				demo: [
					"Simulação: informe o código à loja e mude a medida do tórax.",
					"Demo: give the store the code and change the chest measurement.",
				],
			},
		},
		{
			title: ["Uma loja de exemplo para testar", "A sample store to try it"],
			body: [
				"Montei uma loja parceira fictícia sobre a API pública. No site no ar, dá para informar um código e ver o produto com o tamanho marcado.",
				"I built a fictional partner store on top of the public API. On the live site you can enter a code and see the product with its size picked.",
			],
			media: {
				src: "/images/projects/medidas-pessoais-tamanho.webp",
				alt: [
					"Loja de exemplo com o tamanho sugerido",
					"Sample store with the suggested size, in Portuguese",
				],
				width: 1080,
				height: 1300,
				frame: [0, 0, 1080, 1100],
				phone: {
					src: "/images/projects/medidas-pessoais-tamanho-celular.webp",
					width: 780,
					height: 1460,
				},
				crop: [0, 520, 780, 870],
			},
		},
	],
	result: {
		title: [
			"Trabalho de faculdade tratado como produto.",
			"A college assignment treated as a product.",
		],
		body: [
			"O sistema está no ar com documentação da API, publicação automática e página de disponibilidade. O código é público.",
			"The system is live with API documentation, automatic releases and a status page. The code is public.",
		],
	},
};
