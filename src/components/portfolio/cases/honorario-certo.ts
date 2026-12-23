import type { Case } from "./types";

export const honorarioCerto: Case = {
	stack: ["Next.js", "TypeScript", "Tailwind CSS"],
	headline: [
		"Uma calculadora de honorários com base na tabela da OAB.",
		"A legal fee calculator based on the official fee table.",
	],
	problem: [
		"A tabela da OAB/RS dá a referência dos honorários. Para chegar ao valor de um caso, o advogado ainda precisa somar a dificuldade, o risco de não receber e a forma de pagamento.",
		"The Rio Grande do Sul bar association (OAB/RS) publishes a reference fee table. To price a case, lawyers still have to add its difficulty, the risk of not being paid and the payment terms.",
	],
	chapters: [
		{
			title: ["787 serviços numa busca", "787 services in one search"],
			body: [
				"Digite uma palavra e escolha o serviço. O valor de referência da tabela de 2026 já entra no cálculo.",
				"Type a word and pick the service. The reference value from the 2026 table goes straight into the calculation.",
			],
			media: {
				src: "/images/projects/honorario-certo-busca.webp",
				alt: ["Busca de serviço", "Service search, in Portuguese"],
				width: 1320,
				height: 780,
				frame: [30, 22, 1260, 676],
				phone: {
					src: "/images/projects/honorario-certo-busca-celular.webp",
					width: 752,
					height: 730,
				},
				crop: [30, 20, 688, 492],
			},
		},
		{
			title: [
				"Desconto demais acende o alerta",
				"Too much discount sets off an alert",
			],
			body: [
				"Complexidade e risco somam ao valor. Se um desconto o deixa abaixo da tabela, a calculadora avisa e pede uma justificativa.",
				"Complexity and risk add to the value. If a discount takes it below the table, the calculator warns and asks for a justification.",
			],
			media: {
				demo: [
					"Simulação com valores da tabela: marque os fatores e aumente o desconto.",
					"Demo with values from the table: pick the factors and raise the discount.",
				],
			},
		},
		{
			title: ["À vista ou em parcelas", "Upfront or in instalments"],
			body: [
				"O resultado compara as duas opções. Dali saem um PDF com a conta para o advogado e outro com a proposta para o cliente.",
				"The result compares both options. From there come two PDFs: the full calculation for the lawyer and the proposal for the client.",
			],
			media: {
				src: "/images/projects/honorario-certo-calculo.webp",
				alt: ["Resultado do cálculo", "Calculation result, in Portuguese"],
				width: 1320,
				height: 750,
				frame: [66, 0, 1183, 737],
				phone: {
					src: "/images/projects/honorario-certo-calculo-celular.webp",
					width: 752,
					height: 1080,
				},
				crop: [62, 467, 628, 592],
			},
		},
	],
	result: {
		title: [
			"No ar, para usar direto no navegador.",
			"Live, ready to use in the browser.",
		],
		body: [
			"Nasceu na disciplina de Empreendimento e Modelagem de Soluções. Os cálculos ficam salvos só no aparelho de quem usa.",
			"It started in an Entrepreneurship and Solution Modeling course. Calculations are saved only on the user’s own device.",
		],
	},
};
