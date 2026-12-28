import type { Case } from "./types";

export const agenda: Case = {
	headline: [
		"Dois clientes nunca disputam a mesma sala.",
		"Two clients never end up in the same room.",
	],
	problem: [
		"A equipe da Eloo Offices, coworking em Santa Maria, precisava cuidar das reservas e das mensalidades num lugar só. O difícil são as reservas que se repetem toda semana: uma única data ocupada, meses à frente, já é um choque.",
		"The team at Eloo Offices, a coworking space in Santa Maria, Brazil, needed one place for bookings and monthly plans. The hard part is bookings that repeat every week: a single taken date, months ahead, is already a clash.",
	],
	chapters: [
		{
			title: ["O choque aparece antes", "Clashes show up first"],
			body: [
				"Ao reservar, o sistema confere o espaço em todas as datas da série e deixa pular as ocupadas. A checagem acontece junto com a gravação, então nem dois pedidos simultâneos ocupam o mesmo horário.",
				"When someone books, the system checks the room on every date of the series and lets you skip the taken ones. The check happens together with the save, so not even two simultaneous requests can take the same slot.",
			],
			media: {
				demo: [
					"Simulação: repita a reserva e veja o que fazer com a semana ocupada.",
					"Demo: repeat the booking and see what to do about a taken week.",
				],
			},
		},
		{
			title: [
				"O que falta confirmar salta aos olhos",
				"Pending bookings stand out",
			],
			body: [
				"Um clique ou arraste na grade cria a reserva. A que ainda espera confirmação aparece listrada, em outra cor.",
				"Click or drag on the grid to book. One still waiting for confirmation is striped, in another color.",
			],
			media: {
				src: "/images/projects/eloo-offices-agenda-dia.webp",
				alt: [
					"Calendário do dia, com dados fictícios",
					"Day calendar in Portuguese, with fictional data",
				],
				width: 1472,
				height: 1322,
				phone: {
					src: "/images/projects/eloo-offices-agenda-dia-celular.webp",
					width: 780,
					height: 1005,
				},
				crop: [0, 0, 780, 1005],
			},
		},
		{
			title: ["Quem pagou, quem falta", "Who has paid, who hasn’t"],
			body: [
				"Reservas avulsas e planos mensais têm o pagamento marcado ali mesmo. Os relatórios saem em CSV e PDF.",
				"Single bookings and monthly plans are marked as paid right there. Reports export to CSV and PDF.",
			],
			media: {
				src: "/images/projects/eloo-offices-agenda-pagamentos.webp",
				alt: [
					"Mensalidades, com dados fictícios",
					"Monthly plans in Portuguese, with fictional data",
				],
				width: 1750,
				height: 668,
				phone: {
					src: "/images/projects/eloo-offices-agenda-pagamentos-celular.webp",
					width: 780,
					height: 738,
				},
				crop: [0, 0, 780, 724],
			},
		},
	],
	care: {
		title: ["Regras da agenda", "Calendar rules"],
		items: [
			{
				title: ["Mudar só uma data", "Change a single date"],
				body: [
					"Dá para editar ou cancelar uma ocorrência, as próximas ou a série inteira.",
					"Edit or cancel one occurrence, the following ones or the whole series.",
				],
			},
			{
				title: ["Cada um vê o seu", "Everyone sees their part"],
				body: [
					"Administração e coworkers têm acessos diferentes aos dados e às ações.",
					"Admins and coworkers have different access to data and actions.",
				],
			},
			{
				title: ["O dia num relance", "The day at a glance"],
				body: [
					"O painel mostra o próximo compromisso e as reservas em ordem de horário.",
					"The dashboard shows the next booking and the day’s reservations in order.",
				],
			},
		],
	},
	result: {
		title: [
			"A equipe usa o sistema para reservar e acompanhar quem pagou.",
			"The team uses it to book rooms and follow who has paid.",
		],
		body: [
			"Construí o sistema inteiro, do banco de dados às telas. Testes automatizados cobrem conflito, repetição e pagamento. O código é privado.",
			"I built the whole system, from the database to the screens. Automated tests cover clashes, repetition and payment. The code is private.",
		],
	},
};
