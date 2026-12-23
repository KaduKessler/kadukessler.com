import type { Case } from "./types";

export const transcritor: Case = {
	stack: ["Python", "PySide6", "Whisper", "SQLite"],
	headline: [
		"Vários áudios viram texto sem sair do computador.",
		"Many recordings become text without leaving the computer.",
	],
	problem: [
		"Transcrever gravações longas à mão leva tempo, e enviá-las a um serviço online expõe a conversa. Eu queria fazer tudo no próprio Windows e ainda conferir o resultado com facilidade.",
		"Transcribing long recordings by hand takes time, and sending them to an online service exposes the conversation. I wanted to do it all on Windows itself and still check the result easily.",
	],
	chapters: [
		{
			title: ["Uma fila que anda sozinha", "A queue that runs by itself"],
			body: [
				"Arraste os áudios e acompanhe o progresso e o tempo restante. Se o aplicativo fechar, os arquivos pendentes reaparecem ao abrir.",
				"Drag the recordings in and follow the progress and the time left. If the app closes, pending files are there when it opens again.",
			],
			media: {
				src: "/images/projects/transcritor-fila.webp",
				alt: ["Fila de áudios", "Audio queue, in Portuguese"],
				width: 1800,
				height: 830,
				phone: {
					src: "/images/projects/transcritor-fila-celular.webp",
					width: 544,
					height: 540,
				},
				crop: [0, 18, 544, 522],
			},
		},
		{
			title: ["Confira só o que gerou dúvida", "Check only what is in doubt"],
			body: [
				"O editor marca os trechos em que o reconhecimento teve pouca confiança. Um clique no horário toca aquele ponto da gravação.",
				"The editor marks passages the recognition was unsure about. A click on the time plays that point of the recording.",
			],
			media: {
				demo: [
					"Simulação sem som: siga um trecho, corrija a palavra marcada e troque o formato.",
					"Silent demo: follow a passage, correct the marked word and switch the format.",
				],
			},
		},
		{
			title: ["O que já foi feito não se perde", "Past work stays at hand"],
			body: [
				"O histórico guarda as transcrições e busca pelo nome do arquivo ou por uma palavra do texto.",
				"The history keeps every transcript and searches by file name or by a word in the text.",
			],
			media: {
				src: "/images/projects/transcritor-busca.webp",
				alt: [
					"Histórico no tema escuro",
					"History in the dark theme, in Portuguese",
				],
				width: 1800,
				height: 760,
				phone: {
					src: "/images/projects/transcritor-busca-celular.webp",
					width: 544,
					height: 450,
				},
				crop: [0, 18, 544, 432],
			},
		},
	],
	result: {
		title: [
			"31 áudios transcritos para um TCC.",
			"31 recordings transcribed for an undergraduate thesis.",
		],
		body: [
			"O aplicativo gerou um texto para cada Reel do Instagram usado na pesquisa. A internet só é necessária para baixar o modelo de transcrição.",
			"The app produced one text for each Instagram Reel used in the research. The internet is only needed to download the transcription model.",
		],
	},
};
