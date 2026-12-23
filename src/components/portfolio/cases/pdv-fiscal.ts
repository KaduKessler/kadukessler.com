import type { Case } from "./types";

export const pdvFiscal: Case = {
	stack: ["Vue 3", "Supabase", "FocusNFe"],
	role: [
		"Integração fiscal e evolução do sistema",
		"Tax receipt integration and ongoing development",
	],
	headline: ["Do pedido à nota fiscal.", "From order to tax receipt."],
	problem: [
		"O restaurante tinha um prazo legal para começar a emitir nota fiscal. Integrei a nota ao PDV que a equipe já usava e segui evoluindo o sistema.",
		"The restaurant had a legal deadline to start issuing tax receipts. I added receipts to the POS staff already used, and kept improving the system.",
	],
	chapters: [
		{
			title: ["O pedido termina com a nota", "Every order ends in a receipt"],
			body: [
				"Integrei a emissão da NFC-e ao pagamento de pedidos de mesa, balcão e delivery. O cliente recebe a nota com QR code logo após pagar.",
				"I connected NFC-e issuance to payment for table, counter and delivery orders. Customers get the receipt with its QR code right after paying.",
			],
			points: [
				[
					"Emissão e cancelamento no servidor: as credenciais nunca chegam ao navegador",
					"Issuing and cancelling run on the server, so credentials never reach the browser",
				],
				[
					"Classificação fiscal revisada e aprovada pelo contador do cliente",
					"Tax classification reviewed and approved by the client’s accountant",
				],
				[
					"Cancelamento dentro da janela legal de 30 minutos, com painel próprio",
					"Cancellation within the legal 30-minute window, with its own panel",
				],
			],
			media: {
				demo: [
					"Simulação: emita a nota e depois cancele.",
					"Demo: issue the receipt, then cancel it.",
				],
			},
		},
		{
			title: ["Um caixa rápido de operar", "A checkout built for speed"],
			body: [
				"A tela rápida de pedido virou a página inicial. A equipe lança os itens, aplica desconto ou acréscimo e cobra na hora ou envia ao delivery.",
				"The quick order screen became the home page. Staff add items, apply discounts or surcharges, then charge on the spot or send to delivery.",
			],
			points: [
				[
					"Trava de valor nos descontos e acréscimos",
					"A value lock on discounts and surcharges",
				],
				[
					"Fechamento de caixa com conferência cega",
					"Cash register closing with a blind count",
				],
				[
					"Itens, entrega e nota reunidos nos detalhes da venda",
					"Items, delivery and receipt together in the sale details",
				],
			],
			media: {
				src: "/images/projects/pario-pdv-itens.webp",
				alt: [
					"Tela rápida de pedido, com valores ocultados",
					"Quick order screen in Portuguese, amounts masked",
				],
				width: 1021,
				height: 472,
				phone: {
					src: "/images/projects/pario-pdv-itens-celular.webp",
					width: 432,
					height: 311,
				},
				crop: [0, 0, 432, 311],
			},
		},
		{
			title: ["O delivery em tempo real", "Delivery in real time"],
			body: [
				"Os pedidos seguem em um quadro, do pendente ao concluído. Dá para arrastar entre as colunas, editar, cancelar e cobrar em um toque.",
				"Orders move across a board, from pending to done. Staff can drag them between columns, edit, cancel and charge in one tap.",
			],
			media: {
				src: "/images/projects/pario-pdv-cover.webp",
				alt: [
					"Quadro de delivery, com valores ocultados",
					"Delivery board in Portuguese, amounts masked",
				],
				width: 1424,
				height: 749,
				frame: [256, 76, 688, 608],
				phone: {
					src: "/images/projects/pario-pdv-delivery-celular.webp",
					width: 472,
					height: 516,
				},
				crop: [0, 0, 472, 516],
			},
		},
	],
	care: {
		title: [
			"Mudar sem parar o restaurante",
			"Changing it without stopping the restaurant",
		],
		items: [
			{
				title: ["Ambientes separados", "Separate environments"],
				body: [
					"Credenciais por ambiente e trava de produção. Cada nota registra onde foi emitida.",
					"Credentials per environment and a production lock. Each receipt records where it was issued.",
				],
			},
			{
				title: ["Ensaio sem nota real", "Rehearsal without real receipts"],
				body: [
					"A equipe simula vendas em um ambiente de testes, sem emitir notas de verdade.",
					"Staff rehearse sales in a test environment, without issuing actual receipts.",
				],
			},
			{
				title: ["Interface revisada", "Revised interface"],
				body: [
					"Contraste, foco de teclado e um painel administrativo legível no celular.",
					"Contrast, keyboard focus and an admin panel that reads well on a phone.",
				],
			},
		],
	},
	result: {
		title: [
			"O restaurante emite nota fiscal pelo próprio PDV, todos os dias.",
			"The restaurant issues tax receipts from its own POS, every day.",
		],
		body: [
			"O fluxo foi validado no ambiente de testes da SEFAZ antes de entrar no ar. O contrato segue ativo, e o código é privado e pertence ao cliente.",
			"The flow was validated in the SEFAZ test environment before going live. The engagement is ongoing, and the code is private and belongs to the client.",
		],
	},
};
