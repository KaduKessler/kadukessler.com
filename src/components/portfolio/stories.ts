export const stories: Record<string, [string, string]> = {
	"eloo-offices": [
		"Quem procura um coworking precisa comparar espaços e preços antes de agendar uma visita.",
		"Organizei fotos, planos e preços no site e liguei os pedidos de visita ao WhatsApp da equipe.",
	],
	"eloo-pericias-site": [
		"Antes de contratar uma perícia contábil, advogados e municípios precisam conferir a atuação e as credenciais da equipe.",
		"Reuni serviços e registros profissionais no site e criei dois caminhos de contato, por formulário e WhatsApp.",
	],
	"eloo-offices-agenda": [
		"Reservas recorrentes podem disputar o mesmo horário, e a equipe precisa acompanhar os pagamentos.",
		"Criei uma agenda que identifica conflitos, mostra a ocupação das salas e reúne as cobranças de cada cliente.",
	],
	"bdk-hub": [
		"Ao assistir a vídeos em grupo, cada pessoa quer ouvir a transmissão e os amigos em volumes diferentes.",
		"Criei salas para a comunidade do Discord com várias transmissões simultâneas e controle individual de volume.",
	],
	"medidas-pessoais": [
		"Informar as medidas a cada compra dá trabalho e dificulta a escolha do tamanho.",
		"Criei um cadastro único e um código que o cliente compartilha com a loja para receber uma sugestão de tamanho.",
	],
	imediato: [
		"Ver quanto um servidor está usando é só o começo. Falta saber para onde vão os recursos, o que está perto do limite e se serviços, backups e segurança estão em dia, e cada resposta fica em um lugar.",
		"Criei um painel que cabe no celular, reúne tudo e mostra primeiro o que precisa de atenção.",
	],
	transcritor: [
		"Revisar gravações longas exige localizar trechos e manter o áudio no computador.",
		"Criei uma fila de transcrição local e um editor que leva ao trecho da gravação ao clicar no horário.",
	],
	"anthro-lab": [
		"Passar cada registro da planilha de coleta para o WHO Anthro exige digitação repetida.",
		"Criei um conversor que aponta erros por linha e gera o arquivo de importação a partir da planilha original.",
	],
	"mvp-honorarios": [
		"Para montar uma proposta, o advogado precisa localizar o serviço na tabela da OAB/RS e considerar o risco do caso.",
		"Desenvolvi uma calculadora que ajusta a estimativa pela complexidade e pelo risco e gera um PDF da proposta.",
	],
	"extrator-autos": [
		"Baixar os autos de muitos processos exige repetir a mesma operação e acompanhar o que já foi salvo.",
		"Automatizei os downloads em uma fila que retoma do ponto em que parou e salva um PDF por processo.",
	],
	"eloo-contracheques": [
		"Com documentos espalhados por vários portais de RH, é difícil saber quais meses ainda faltam.",
		"Reuni os portais em um aplicativo que organiza os arquivos por pessoa e compara a pasta local com o portal.",
	],
	"spotify-widget": [
		"Mostrar a música atual no perfil do GitHub exigiria atualizar o conteúdo a cada faixa.",
		"Criei um painel que gera um link para o perfil e mantém a música em exibição sincronizada com o Spotify.",
	],
};

export const englishStories: typeof stories = {
	"eloo-offices": [
		"Visitors want to compare spaces and fees before booking a tour.",
		"I organized photos, plans and prices and connected tour requests to the team’s WhatsApp.",
	],
	"eloo-pericias-site": [
		"Lawyers and municipalities need to check credentials before hiring an accounting expert.",
		"I brought services, professional registrations and contact options together on one site.",
	],
	"eloo-offices-agenda": [
		"Recurring reservations can overlap, and the team needs to track payments.",
		"I built a calendar that flags conflicts and brings room availability and invoices together.",
	],
	"bdk-hub": [
		"People watching together need different volume levels for the stream and their friends.",
		"I built Discord watch rooms with simultaneous streams and individual volume controls.",
	],
	"medidas-pessoais": [
		"Repeating measurements with every purchase makes choosing a size harder.",
		"I created a single profile with a code shoppers can share with a store for sizing advice.",
	],
	imediato: [
		"Seeing how much a server is using is only the start. You still need to know where the resources go, what is close to its limit and whether services, backups and security are in order, and each answer lives in a different place.",
		"I created a dashboard that fits on a phone, brings it all together and shows first what needs attention.",
	],
	transcritor: [
		"Reviewing long recordings means finding specific moments while keeping the audio private.",
		"I created a local transcription queue and an editor with clickable timestamps.",
	],
	"anthro-lab": [
		"Entering each spreadsheet row into WHO Anthro meant typing the same data twice.",
		"I built a converter that flags errors by row and prepares an import file.",
	],
	"mvp-honorarios": [
		"Lawyers need to match a service to the OAB/RS fee schedule and account for risk.",
		"I built a calculator that adjusts fees for complexity and risk and exports a PDF.",
	],
	"extrator-autos": [
		"Downloading many case files requires repeating the same steps and tracking progress.",
		"I automated downloads with a resumable queue that saves a PDF per case.",
	],
	"eloo-contracheques": [
		"With payslips spread across several HR portals, missing months are hard to spot.",
		"I built an app that organizes files by person and checks local folders against the portals.",
	],
	"spotify-widget": [
		"Keeping the current track on a GitHub profile up to date would require constant edits.",
		"I created a dashboard that generates an embeddable link synced to Spotify.",
	],
};
