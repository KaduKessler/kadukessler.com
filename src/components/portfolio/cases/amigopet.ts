import type { Case } from "./types";

export const amigopet: Case = {
	stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
	headline: [
		"Um petshop inteiro, da ração ao banho.",
		"A whole pet shop, from food to grooming.",
	],
	problemLabel: ["Desafio", "Challenge"],
	problem: [
		"Na disciplina de Fundamentos de Sistemas Web da PUCRS, a proposta era criar um site completo. Escolhi um petshop fictício em que o cliente compra, agenda serviços e cadastra o seu pet.",
		"For the Web Systems Fundamentals course at PUCRS, the task was to create a complete site. I chose a fictional pet shop where people buy products, book services and register their pet.",
	],
	chapters: [
		{
			title: ["Um carrinho que faz a conta", "A cart that does the sums"],
			body: [
				"Os produtos têm filtros por tamanho, idade e peso. No carrinho, a quantidade muda o total na hora.",
				"Products have filters by size, age and weight. In the cart, changing a quantity updates the total right away.",
			],
			media: {
				demo: [
					"Simulação com os produtos e preços do site: mude as quantidades.",
					"Demo with the site’s products and prices: change the quantities.",
				],
			},
		},
		{
			title: ["Banho, consulta e hospedagem", "Grooming, vet and boarding"],
			body: [
				"Cada serviço leva ao agendamento, com escolha do pet, da data e da tele-busca.",
				"Each service leads to booking, where people choose the pet, the date and whether they want pick-up.",
			],
			media: {
				src: "/images/projects/amigopet-agenda.webp",
				alt: ["Serviços do petshop", "Pet shop services, in Portuguese"],
				width: 1920,
				height: 836,
				phone: {
					src: "/images/projects/amigopet-agenda-celular.webp",
					width: 760,
					height: 780,
				},
				crop: [0, 0, 760, 780],
			},
		},
	],
	result: {
		title: [
			"Do carrinho ao agendamento, tudo dá para experimentar.",
			"From cart to booking, all of it can be tried.",
		],
		body: [
			"O site segue no ar, com a interação escrita em JavaScript puro. O código é público.",
			"The site is still live, with its interaction written in plain JavaScript. The code is public.",
		],
	},
};
