import type { Case } from "./types";

export const anthroLab: Case = {
	stack: ["Python", "Django", "React", "TypeScript"],
	headline: [
		"Da planilha ao WHO Anthro, sem digitar de novo.",
		"From spreadsheet to WHO Anthro, with no retyping.",
	],
	problem: [
		"Pesquisas de saúde infantil guardam peso e comprimento das crianças em planilhas. Para analisá-los no WHO Anthro, programa da Organização Mundial da Saúde, era preciso digitar tudo de novo, registro por registro.",
		"Child health studies keep weight and length in spreadsheets. To analyse them in WHO Anthro, the World Health Organization’s program, someone had to type everything again, record by record.",
	],
	chapters: [
		{
			title: ["Lê a planilha como ela está", "Reads the spreadsheet as it is"],
			body: [
				"A pesquisadora diz qual coluna é qual. O AnthroLab mostra exemplos dos valores e sugere a unidade de cada medida.",
				"The researcher says which column is which. AnthroLab shows sample values and suggests the unit of each measurement.",
			],
			media: {
				src: "/images/projects/anthro-lab-colunas.webp",
				alt: ["Etapa de colunas", "Column mapping step, in Portuguese"],
				width: 1312,
				height: 950,
				phone: {
					src: "/images/projects/anthro-lab-colunas-celular.webp",
					width: 780,
					height: 756,
				},
				crop: [0, 0, 780, 756],
			},
		},
		{
			title: [
				"O erro aparece na linha certa",
				"The error shows on the right row",
			],
			body: [
				"Cada valor passa pelos limites do próprio WHO Anthro. Erro bloqueia a exportação; aviso só informa.",
				"Every value goes through WHO Anthro’s own limits. Errors block the export; warnings only inform.",
			],
			media: {
				demo: [
					"Simulação: corrija o peso e o comprimento para liberar o arquivo.",
					"Demo: fix the weight and the length to release the file.",
				],
			},
		},
		{
			title: ["Conferido no próprio programa", "Checked in the program itself"],
			body: [
				"Importei o arquivo gerado no WHO Anthro, e cada criança aparece na lista. Quem exporta escolhe entre código, iniciais ou nome completo.",
				"I imported the generated file into WHO Anthro, and every child shows up in the list. Whoever exports picks code, initials or full name.",
			],
			media: {
				src: "/images/projects/anthro-lab-who-anthro.webp",
				alt: [
					"Crianças importadas no WHO Anthro",
					"Children imported into WHO Anthro, in Portuguese",
				],
				width: 913,
				height: 674,
				frame: [0, 56, 628, 243],
				crop: [0, 56, 424, 243],
			},
		},
	],
	result: {
		title: [
			"Enviar, indicar as colunas e revisar: o arquivo sai pronto.",
			"Upload, match the columns and review: the file is ready.",
		],
		body: [
			"O AnthroLab é o produto técnico de uma dissertação de mestrado profissional em saúde materno-infantil, com foco em crianças menores de 2 anos. As telas usam dados fictícios.",
			"AnthroLab is the technical product of a professional master’s dissertation in maternal and child health, focused on children under 2. The screens use fictional data.",
		],
	},
};
