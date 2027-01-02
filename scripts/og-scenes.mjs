// The share images show the scenes of `project-demo.tsx` at a much smaller size,
// so here they get larger text and fewer parts. Used by generate-og.mjs.
const IMG = "/images/projects";
const row = (label, value) => `<div class="demo-row"><span>${label}</span><b>${value}</b></div>`;
const head = (title, detail) => `<div class="demo-head">${title}<small>${detail}</small></div>`;
const result = (label, value) => `<div class="result"><small>${label}</small><strong>${value}</strong></div>`;
const item = (picture, label, value) => `<div class="demo-row"><span><i class="item ${picture}"></i>${label}</span><b>${value}</b></div>`;
const meter = (label, value, strip) => `<div class="demo-row meter"><span>${label}</span><b>${value}</b>${strip}</div>`;
const bar = (done) => `<span class="bar"><i style="--done:${done}"></i></span>`;
const days = (...dips) => `<span class="days">${Array.from({ length: 30 }, (_, day) => `<i class="${dips.includes(day) ? "dip" : ""}"></i>`).join("")}</span>`;
const field = (label, value) => `<div class="term-line field"><span>${label}</span><i></i>${value}</div>`;

/** The scenes drawn again for the images. The others only change in the CSS. */
export const scenes = {
	saldin: (l) => `
		<div class="say">${l("Gastei 34,50 em almoço, na carteira", "Spent 34.50 on lunch, from my wallet")}</div>
		<div class="reply">
			<small>${l("Despesa registrada ✓", "Expense logged ✓")}</small>
			<strong>${l("R$ 34,50", "R$ 34.50")}</strong>
			<span>${l("Almoço · Alimentação", "Lunch · Food")}</span>
		</div>`,
	amigopet: (l) => `
		<img class="logo" src="${IMG}/amigopet-logo.webp" alt="">
		${row(l("Ração para cães", "Dog food"), l("R$ 47,00", "R$ 47.00"))}
		${row(l("Biscoitos para gatos", "Cat treats"), l("R$ 25,00", "R$ 25.00"))}
		${result(l("Total com entrega", "Total with delivery"), l("R$ 87,00", "R$ 87.00"))}`,
	bazarz: (l) => `
		${head(l("Catálogo", "Catalog"), "DayZ")}
		${item("nails", l("Caixa de pregos", "Box of nails"), "R$ 100k")}
		${item("laptop", "DNA Laptop", "R$ 10kk")}
		<b>${l("Item reservado ✓", "Item reserved ✓")}</b>`,
	"medidas-pessoais": (l) => `
		${head(l("Loja parceira", "Partner store"), l("Camisa social", "Dress shirt"))}
		${row(l("Código", "Code"), "MED-7K2QX")}
		${row(l("Tórax · Cintura", "Chest · Waist"), "92 · 82 cm")}
		${result(l("Tamanho recomendado", "Recommended size"), "M")}`,
	"mvp-honorarios": (l) => `
		${head(l("Cálculo", "Estimate"), "OAB/RS 2026")}
		${row(l("Divórcio consensual", "Consensual divorce"), l("R$ 11.145", "R$ 11,145"))}
		${row(l("Prazo apertado", "Tight deadline"), "+5%")}
		${result(l("Honorário sugerido", "Suggested fee"), l("R$ 11.702,25", "R$ 11,702.25"))}`,
	"eloo-pericias-site": (l) => `
		<img class="logo" src="${IMG}/eloo-pericias-logo.webp" alt="">
		${row(l("Contador · CRCRS", "Accountant · CRCRS"), "66.357/O-8")}
		${row(l("Perito · CNP", "Expert · CNP"), "19.862")}
		<b>${l("Solicitar análise técnica", "Request a review")} ↗</b>`,
	"extrator-autos": (l) => `
		${head(l("Fila", "Queue"), l("3 processos", "3 cases"))}
		${meter("5001234-12.2024", "PDF ✓", bar(1))}
		${meter("5004567-88.2023", "62%", bar(0.62))}
		${meter("5007890-01.2025", l("Na fila", "Queued"), bar(0))}`,
	imediato: (l) => `
		<span class="night"></span>
		<span class="tag">Site</span>
		<div class="balloon"><strong>${l("Loja está fora do ar", "Store is down")}</strong></div>
		${meter(l("Loja", "Store"), l("99,48%", "99.48%"), days(20, 21))}`,
	profiletty: (l) => `
		<div class="term-line"><span>[dev@github ~]$</span> whoami</div>
		<div class="ascii"></div>
		${field("Stack", "TypeScript, Go")}
		${field("Editor", "Neovim")}
		<div class="term-colors">${["#ff7b72", "#3fb950", "#d29922", "#58a6ff", "#be8fff", "#39c5cf"].map((color) => `<i style="background:${color}"></i>`).join("")}</div>`,
	"spotify-widget": (l) => `
		${head("README.md", "/widget")}
		<div class="track">
			<span class="art"></span>
			<span class="eq"><i></i><i></i><i></i><i></i></span>
			<span class="meta">${l("Tocando agora", "Now playing")}<strong>${l("Fim de tarde", "Late afternoon")}</strong><small>${l("Banda Exemplo", "Example Band")}</small></span>
		</div>
		<div class="seek"><small>1:42</small><span class="bar"><i></i></span><small>3:28</small></div>`,
};

export const sceneCss = `
.demo { padding: 11cqw 6cqw !important; font-size: 5cqw !important; }
.demo-head { font-size: 6cqw !important; }
.demo-head small { font-size: 4.4cqw !important; }
.demo-row { padding: 0 4cqw !important; }
.demo-row b { font-weight: 650 !important; }
.demo > b { font-size: 6cqw !important; font-weight: 700; justify-self: stretch !important; }
.demo .logo { place-self: center start; max-width: 100%; max-height: 100%; min-height: 0; }
.demo .result {
	display: grid; align-content: center; justify-items: center; gap: 0.6cqw;
	border-radius: 1.7cqw; background: var(--tone); color: #151412;
}
.result small { font-size: 4.6cqw; font-weight: 600; }
.result strong { font-size: 11cqw; font-weight: 750; line-height: 1; letter-spacing: -0.04em; }
.medidas-pessoais .result strong { font-size: 15cqw; }
.demo:has(.result) { grid-template-rows: 11cqw 1fr 1fr 1.7fr !important; }

.demo .meter { flex-wrap: wrap; align-content: center; gap: 1.8cqw 0 !important; }
.demo .meter > :last-child { flex: 1 0 100% !important; }
.demo .meter b { font-size: 5.6cqw; }
.demo .meter .bar { height: 2.4cqw !important; background: #ffffff24 !important; }
.demo .meter .days { height: 5cqw !important; }

.demo.saldin { grid-template-rows: auto auto !important; align-content: center; gap: 5cqw !important; font-size: 6.4cqw !important; }
.saldin .say {
	justify-self: end; max-width: 78cqw; padding: 4cqw 5cqw; border-radius: 5cqw 5cqw 1.2cqw 5cqw;
	background: var(--tone); color: #07150d; font-weight: 600; text-wrap: balance;
}
.saldin .reply {
	justify-self: start; display: grid; gap: 2cqw; width: 74cqw; padding: 5cqw;
	border-radius: 5cqw 5cqw 5cqw 1.2cqw; background: #ffffff14;
}
.saldin .reply small { color: var(--tone); font-size: 5cqw; font-weight: 600; }
.saldin .reply strong { font-size: 13cqw; font-weight: 700; line-height: 1; letter-spacing: -0.04em; }
.saldin .reply span { font-size: 5cqw; color: #c4c9c6; }

.demo.imediato { padding: 0 6cqw 6cqw !important; grid-template-rows: 1fr 19cqw !important; }
.imediato .night { bottom: 29cqw !important; background-position: 88% top !important; }
.imediato .tag { font-size: 5.4cqw; }
.imediato .balloon { align-self: end !important; width: 66cqw !important; margin: 0 0 7cqw !important; }
.imediato .balloon::after { top: auto !important; bottom: 99%; left: 44cqw !important; border: 2.6cqw solid transparent !important; border-bottom: 6cqw solid #fff5df !important; border-top: 0 !important; }
.imediato .balloon strong { margin: 0 !important; font-size: 7.6cqw !important; }

.bazarz .demo-row > span { display: flex; align-items: center; gap: 3cqw; }
.bazarz .item { filter: brightness(1.45) contrast(1.05); width: 15cqw; height: 15cqw; border-radius: 1.4cqw; background: url("${IMG}/bazarz-cover.webp") 0 0 / 109cqw auto; }
.bazarz .nails { background-position: -54.2cqw -16.9cqw; }
.bazarz .laptop { background: url("${IMG}/bazarz-catalogo.webp") -38.1cqw -1.4cqw / 54.6cqw auto; }
.demo.eloo-pericias-site { grid-template-rows: 25cqw 1fr 1fr 1.1fr !important; }
.eloo-pericias-site .logo { align-self: start !important; height: 23cqw; }
.demo.eloo-pericias-site > b { font-size: 5.4cqw !important; }
.demo.anthro-lab { grid-template-rows: 11cqw repeat(3, 1fr) 1.2fr !important; }
.demo-months span { font-size: 5cqw !important; padding: 0 2.4cqw !important; }
.demo-months [data-lost="true"] { background: var(--tone) !important; color: #17160d; font-weight: 700; }
.demo-months [data-lost="true"] i { color: inherit !important; }
.demo .countdown strong { font-size: 18cqw !important; }
.demo .countdown small { font-size: 5cqw !important; }
.demo.bdk-paddock { grid-template-rows: 11cqw 1fr 17cqw !important; }
.demo.bdk-hub { grid-template-rows: 11cqw 1fr 10cqw !important; }
.bdk-hub .cinema { background: url("${IMG}/bdk-hub-sala.webp") -16cqw -36.6cqw / 245cqw auto !important; }
.bdk-hub .cinema::before { display: none; }
.bdk-hub .cinema i { height: 4px !important; }
.demo .audience { font-size: 5cqw !important; }
.demo .audience span { width: 9cqw !important; font-size: 4.4cqw; }
.demo .week { grid-template-columns: 13cqw repeat(3, 1fr) !important; grid-template-rows: 9cqw repeat(3, 1fr) !important; font-size: 4.8cqw !important; }
.demo.eloo-offices .private {
	background: linear-gradient(#000d, #0009 20%, transparent 42%, transparent 70%, #000d), url("${IMG}/eloo-offices-private.webp") 52% 100% / auto 128% !important;
	filter: brightness(1.15);
}
.demo.eloo-offices .room { padding: 6cqw 6cqw 7.4cqw !important; font-size: 5.6cqw !important; }
.demo.eloo-offices::after { width: 40cqw !important; height: 15cqw !important; left: 6cqw !important; }
.demo.eloo-offices > b { font-size: 5cqw !important; padding: 2.4cqw 3cqw !important; }
.demo.profiletty { grid-template-rows: auto 1fr auto auto auto !important; gap: 3.4cqw !important; font-size: 5.2cqw !important; }
.profiletty .ascii { height: 100%; background: url("${IMG}/profiletty-cover.webp") -3cqw -23.4cqw / 174cqw auto; width: 58cqw; mix-blend-mode: lighten; filter: contrast(1.7) brightness(1.25); }
.demo.spotify-widget { grid-template-rows: 11cqw 1fr 7cqw !important; }
.spotify-widget .track { grid-template-columns: 1fr auto !important; padding: 4cqw !important; gap: 3cqw !important; }
.spotify-widget .art { width: 30cqw !important; }
.spotify-widget .eq { height: 16cqw !important; gap: 2cqw !important; padding-right: 2cqw; }
.spotify-widget .eq i { width: 3cqw !important; }
.spotify-widget .meta { grid-column: 1 / -1; font-size: 4.4cqw !important; }
.spotify-widget .meta strong { font-size: 8cqw !important; line-height: 1.1; }
.spotify-widget .meta small, .spotify-widget .seek small { font-size: 4.6cqw !important; }
.spotify-widget .seek .bar { height: 2cqw !important; }
.demo.transcritor { grid-template-rows: 11cqw repeat(3, 1fr) 13cqw !important; font-size: 4.9cqw !important; line-height: 1.15 !important; }
.transcritor .line span { white-space: normal !important; }
.transcritor .line small { font-size: 4.2cqw !important; }
.nutri-adelaine .site-nav { height: 12cqw !important; font-size: 4.6cqw !important; }
.nutri-adelaine .site-nav .links { display: none !important; }
.nutri-adelaine .hero { top: 20cqw !important; z-index: 1; width: 43cqw !important; }
.nutri-adelaine .hero strong { font-size: 8.4cqw !important; }
.nutri-adelaine .cta { padding-inline: 2.4cqw !important; font-size: 3.5cqw !important; white-space: nowrap; }
.nutri-adelaine .portrait {
	top: 12cqw !important; right: 0 !important; width: 53cqw !important;
	background-position: -66cqw -6.6cqw !important; background-size: 129cqw 73cqw !important;
}
.nutri-adelaine .chat { width: 60cqw !important; font-size: 4.3cqw !important; }
`;
