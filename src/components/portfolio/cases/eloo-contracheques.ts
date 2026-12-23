import type { Case } from "./types";

export const elooContracheques: Case = {
	stack: ["Rust", "Tauri", "Svelte"],
	headline: [
		"Contracheques de vários portais numa pasta em ordem.",
		"Payslips from several portals in one tidy folder.",
	],
	problem: [
		"Quem reúne contracheques para outra pessoa, com autorização dela, encontra registros em mais de um portal de RH. Baixados à mão, eles se misturam na pasta, e não dá para saber quais meses faltam.",
		"Whoever gathers payslips for someone else, with their permission, finds records on more than one HR portal. Downloaded by hand, they get mixed up in the folder, and there is no telling which months are missing.",
	],
	chapters: [
		{
			title: [
				"A pasta confere com o portal",
				"The folder checked against the portal",
			],
			body: [
				"O aplicativo compara os arquivos no computador com a lista de cada portal, aponta os meses que faltam e baixa só esses.",
				"The app compares the files on the computer with each portal’s list, points out the missing months and downloads only those.",
			],
			media: {
				demo: [
					"Simulação: troque de portal, tire um mês da pasta e complete o que falta.",
					"Demo: switch portals, take a month out of the folder and fill the gaps.",
				],
			},
		},
	],
	care: {
		title: ["Feito para documento sensível", "Built for sensitive documents"],
		items: [
			{
				title: ["Nada é apagado", "Nothing is deleted"],
				body: [
					"Arquivar ou remover uma pessoa do aplicativo mantém os contracheques na pasta.",
					"Archiving or removing a person from the app keeps the payslips in the folder.",
				],
			},
			{
				title: ["Senha protegida", "Protected password"],
				body: [
					"Ela só é guardada se a pessoa quiser, no cofre do próprio Windows.",
					"It is only stored if the person wants, in Windows’ own credential vault.",
				],
			},
		],
	},
	result: {
		title: [
			"Em uso, com atualização automática.",
			"In use, with automatic updates.",
		],
		body: [
			"Minha primeira versão, em Python, atendia um portal. Refiz tudo em Rust, agora com vários portais na mesma ferramenta.",
			"My first version, in Python, covered one portal. I rebuilt it all in Rust, now with several portals in the same tool.",
		],
	},
};
