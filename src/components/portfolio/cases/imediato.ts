import type { Case } from "./types";

export const imediato: Case = {
	stack: ["Go", "React", "TypeScript", "Docker"],
	headline: [
		"O servidor está bem? A resposta cabe no celular.",
		"Is the server fine? The answer fits on a phone.",
	],
	problem: [
		"O imediato é um painel web do meu servidor. Longe do computador, eu queria saber se meus serviços estavam funcionando e se a memória ia acabar, sem o risco de alterar algo por engano.",
		"imediato is a web dashboard for my server. Away from my computer, I wanted to know whether my services were running and whether memory was about to run out, without the risk of changing something by mistake.",
	],
	chapters: [
		{
			title: ["Avisa antes de faltar memória", "Warns before memory runs out"],
			body: [
				"Um serviço saudável sobe e desce. Um com vazamento só cresce. O imediato compara as últimas 24 horas e aponta qual pede atenção.",
				"A healthy service goes up and down. A leaking one only grows. imediato compares the last 24 hours and points out which one needs attention.",
			],
			media: {
				demo: [
					"Simulação: avance as horas e veja quando o alerta aparece.",
					"Demo: move through the hours and see when the warning shows up.",
				],
			},
		},
		{
			title: ["Um mês em cada linha", "A month on every line"],
			body: [
				"Cada quadrado é um dia. O dia ruim aparece sem abrir nenhum relatório.",
				"Each square is a day. A bad day stands out without opening any report.",
			],
			media: {
				src: "/images/projects/imediato-disponibilidade.webp",
				alt: [
					"Disponibilidade de 30 dias, com dados de exemplo",
					"30-day availability with sample data, in Portuguese",
				],
				width: 1344,
				height: 614,
				phone: {
					src: "/images/projects/imediato-disponibilidade-celular.webp",
					width: 764,
					height: 654,
				},
				crop: [0, 0, 764, 654],
			},
		},
	],
	care: {
		title: ["Só lê, nunca altera", "It reads, never changes"],
		items: [
			{
				title: ["Sem botão perigoso", "No dangerous button"],
				body: [
					"O painel não reinicia, apaga nem edita nada.",
					"The console does not restart, delete or edit anything.",
				],
			},
			{
				title: ["Dado sensível oculto", "Sensitive data hidden"],
				body: [
					"As informações sensíveis são mascaradas antes de chegar à tela.",
					"Sensitive information is masked before it reaches the screen.",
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
			"Memória, disco, backups, logs e sites ficam no mesmo lugar. As telas desta página usam dados de exemplo.",
			"Memory, disk, backups, logs and sites live in one place. The screens on this page use sample data.",
		],
	},
};
