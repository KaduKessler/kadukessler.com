import type { Case } from "./types";

export const elooPericias: Case = {
	stack: ["Astro", "Tailwind CSS", "TypeScript"],
	headline: [
		"Credenciais à vista, contato a um toque.",
		"Credentials in plain sight, contact one tap away.",
	],
	problem: [
		"Antes de contratar uma perícia contábil, advogados e municípios conferem os serviços e os registros do perito. A Eloo Perícias precisava reunir tudo isso num site próprio.",
		"Before hiring a forensic accountant, lawyers and municipalities check the services and the professional registrations. Eloo Perícias needed all of that on a site of its own.",
	],
	chapters: [
		{
			title: ["Cada caso acha o seu serviço", "Every case finds its service"],
			body: [
				"Separei os serviços por área, com o que cada uma cobre. Dali, o contato sai por WhatsApp ou formulário.",
				"I split the services by area, with what each one covers. From there, people get in touch by WhatsApp or form.",
			],
			media: {
				demo: [
					"Simulação: escolha a área e o contato. Nada é enviado.",
					"Demo: pick an area and a way to get in touch. Nothing is sent.",
				],
			},
		},
		{
			title: ["Seis registros para conferir", "Six registrations to check"],
			body: [
				"Os números aparecem já na abertura e voltam ao lado da apresentação do perito. Quem vai contratar não precisa pedir.",
				"The numbers show up on the opening screen and again next to the expert’s introduction. Nobody has to ask for them.",
			],
			media: {
				src: "/images/projects/eloo-pericias-registros.webp",
				alt: [
					"Registros na abertura do site",
					"Registrations on the opening screen, in Portuguese",
				],
				width: 1080,
				height: 800,
				frame: [54, 66, 989, 734],
				phone: {
					src: "/images/projects/eloo-pericias-registros-celular.webp",
					width: 780,
					height: 780,
				},
				crop: [40, 0, 700, 780],
			},
		},
		{
			title: [
				"Uma página só para municípios",
				"A page just for municipalities",
			],
			body: [
				"Procuradorias e prefeituras têm demandas diferentes das de um escritório. Elas encontram os serviços do setor público reunidos, sem procurar no resto do site.",
				"City attorneys and city halls need different things than a law firm. They find the public sector services in one place, without searching the rest of the site.",
			],
			media: {
				src: "/images/projects/eloo-pericias-municipios.webp",
				alt: [
					"Página de atendimento a municípios",
					"Page for municipalities, in Portuguese",
				],
				width: 1800,
				height: 1355,
				phone: {
					src: "/images/projects/eloo-pericias-municipios-celular.webp",
					width: 780,
					height: 975,
				},
				crop: [0, 0, 780, 975],
			},
		},
	],
	result: {
		title: [
			"No ar, com cada página preparada para o Google.",
			"Live, with every page set up for Google.",
		],
		body: [
			"Construí o site. Cada página tem título e descrição próprios, e as atualizações entram no ar automaticamente.",
			"I built the site. Each page has its own title and description, and updates go live automatically.",
		],
	},
};
