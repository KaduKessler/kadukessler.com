import type { Case } from "./types";

export const saldin: Case = {
	stack: ["React", "FastAPI", "PostgreSQL", "Gemini"],
	role: ["Criação e desenvolvimento", "Concept and development"],
	headline: [
		"Você conta o gasto. Ele registra.",
		"Mention an expense and it’s logged.",
	],
	problem: [
		"Controlar gastos costuma pedir uma planilha que quase ninguém mantém. Quando a compra é dividida, ainda sobra para alguém calcular a parte de cada amigo e cobrar.",
		"Tracking expenses usually means a spreadsheet hardly anyone keeps up. When a purchase is shared, someone still has to work out each friend’s part and collect it.",
	],
	chapters: [
		{
			title: ["Na dúvida, ele pergunta", "When unsure, it asks"],
			body: [
				"Vale texto, áudio ou foto, no Telegram ou no painel web. A IA entende a compra e escolhe a conta. Se mais de uma servir, pergunta qual antes de registrar.",
				"Text, voice or a photo, on Telegram or the web dashboard. AI understands the purchase and picks the account. If more than one fits, it asks which before logging.",
			],
			points: [
				[
					"Cada lançamento pode ser desfeito na própria conversa",
					"Every entry can be undone right in the chat",
				],
				[
					"Limite de uso da IA por pessoa e por dia",
					"AI usage capped per person and per day",
				],
			],
			media: {
				src: "/images/projects/saldin-chat.webp",
				alt: [
					"Chat do Saldin, com dados fictícios",
					"Saldin chat in Portuguese, with fictional data",
				],
				width: 1440,
				height: 1520,
				frame: [0, 350, 1440, 770],
				phone: {
					src: "/images/projects/saldin-chat-celular.webp",
					width: 780,
					height: 1688,
				},
				crop: [0, 225, 780, 850],
			},
		},
		{
			title: ["A nota divide a conta", "The receipt splits the bill"],
			body: [
				"O Saldin lê os itens pelo QR code da nota fiscal. Você marca quem consumiu o quê, e ele calcula a parte de cada um.",
				"Saldin reads the items from the tax receipt’s QR code. You mark who had what, and it works out each share.",
			],
			media: {
				demo: [
					"Simulação: toque nos nomes para mudar a divisão.",
					"Demo: tap the names to change the split.",
				],
			},
		},
		{
			title: ["Da divisão ao Pix", "From split to payment"],
			body: [
				"Você gera uma cobrança para cada amigo, já com o valor certo. O código Pix é gerado no próprio Saldin, sem integração com banco.",
				"You create a request for each friend, with the right amount filled in. Saldin generates the Pix payment code itself, with no bank integration.",
			],
			media: {
				src: "/images/projects/saldin-split.webp",
				alt: [
					"Cobranças de um jantar, com dados fictícios",
					"Payment requests for a dinner in Portuguese, with fictional data",
				],
				width: 1440,
				height: 2502,
				frame: [0, 190, 1440, 1010],
				phone: {
					src: "/images/projects/saldin-split-celular.webp",
					width: 780,
					height: 2638,
				},
				crop: [0, 170, 780, 1070],
			},
		},
	],
	care: {
		title: ["Contas que fecham", "Numbers that add up"],
		items: [
			{
				title: ["Parcelas e recorrências", "Installments and recurring bills"],
				body: [
					"Entram sozinhas no dia certo, mesmo se o servidor reiniciar.",
					"They post on the right day, even if the server restarts.",
				],
			},
			{
				title: ["Extrato importado", "Statement import"],
				body: [
					"O CSV do Nubank passa por uma revisão, e um lote inteiro pode ser desfeito.",
					"The Nubank CSV goes through a review, and a whole batch can be undone.",
				],
			},
			{
				title: ["Edição sem erro de saldo", "Edits that keep balances right"],
				body: [
					"Mudar um lançamento antigo corrige o efeito dele nas contas.",
					"Changing an old entry corrects its effect on every account.",
				],
			},
		],
	},
	result: {
		title: [
			"Em produção, do bot ao painel.",
			"Live, from the bot to the dashboard.",
		],
		body: [
			"Desenvolvi o bot, a API e o painel do Saldin. Ele segue em desenvolvimento, com código privado.",
			"I built Saldin’s bot, API and dashboard. It is still in development, with private code.",
		],
	},
};
