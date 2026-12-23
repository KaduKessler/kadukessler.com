import type { Case } from "./types";

export const extratorAutos: Case = {
	stack: ["Python", "JavaScript", "OCR"],
	headline: [
		"Cole a lista e receba um PDF por processo.",
		"Paste the list and get one PDF per case.",
	],
	problem: [
		"Uma perícia começa pela leitura dos autos completos. Baixar dezenas deles à mão, um por um, é lento, e é fácil perder a conta do que já veio.",
		"Forensic work starts with the complete case files. Downloading dozens of them by hand, one at a time, is slow, and it is easy to lose track of what has arrived.",
	],
	chapters: [
		{
			title: [
				"Fechou no meio? Continua dali",
				"Closed halfway? It picks up there",
			],
			body: [
				"A fila fica salva no computador. Se um processo falha ou chega incompleto, ele aparece marcado, os outros seguem e um botão baixa só o que falta.",
				"The queue is saved on the computer. If a case fails or comes back incomplete, it is flagged, the others carry on and one button downloads only what is missing.",
			],
			media: {
				demo: [
					"Simulação: inicie a fila, feche o aplicativo e abra de novo.",
					"Demo: start the queue, close the app and open it again.",
				],
			},
		},
	],
	care: {
		title: ["Depois de baixar", "After the download"],
		items: [
			{
				title: ["Texto pesquisável", "Searchable text"],
				body: [
					"O OCR cria uma cópia com busca dos PDFs digitalizados. O original não muda.",
					"OCR creates a searchable copy of scanned PDFs. The original does not change.",
				],
			},
			{
				title: ["Histórico em ordem", "A tidy history"],
				body: [
					"Tudo o que foi baixado pode ser filtrado e exportado em PDF ou CSV.",
					"Everything downloaded can be filtered and exported as PDF or CSV.",
				],
			},
		],
	},
	result: {
		title: [
			"Dezenas de autos enquanto a equipe trabalha.",
			"Dozens of case files while the team works.",
		],
		body: [
			"O aplicativo está em uso, com instalador para Windows e aviso de versão nova. Os dados ficam no computador de quem usa.",
			"The app is in use, with a Windows installer and a notice when there is a new version. The data stays on the user’s computer.",
		],
	},
};
