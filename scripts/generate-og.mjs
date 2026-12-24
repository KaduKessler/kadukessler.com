// Builds the share images (Open Graph / Twitter cards) as 1200x630 JPEGs, one
// for each project page and one for the home, in both languages.
//
// Each project image is the opening card of its page, taken from the built site
// and laid out for this size: name and headline on the left, the scene on the
// right, with the adjustments in og-scenes.mjs. The home shows a wall of those scenes.
// The README gets a banner and some of the scenes alone, with round corners.
//
// Run `pnpm build && pnpm og` after changing a name, headline or scene, then
// commit the output. `pnpm og saldin home` draws only those; OG_OUT=<dir>
// writes somewhere else (for a preview).
import fs from "node:fs/promises";
import path from "node:path";
import puppeteer from "puppeteer";
import sharp from "sharp";
import { projects } from "../.velite/index.js";
import { sceneCss, scenes } from "./og-scenes.mjs";
import { createStaticServer } from "./static-server.mjs";

const OUT = process.env.OG_OUT ?? "public/images/og";
const README_OUT = process.env.OG_OUT ? path.join(OUT, "readme") : ".github/images";
const README_SCENES = ["saldin", "pdv-fiscal", "nutri-adelaine", "imediato", "eloo-pericias-site", "transcritor"];
const ONLY = process.argv.slice(2);
const HOME = {
	pt: ["Desenvolvedor full-stack", "Sistemas web, integrações<br>e automações para empresas."],
	en: ["Full-stack developer", "Web systems, integrations<br>and automations for businesses."],
};

// The home shows these, by column. The middle row is the one seen whole.
const HOME_SCENES = [
	["pdv-fiscal", "saldin", "bdk-paddock"],
	["imediato", "eloo-offices-agenda", "bdk-hub"],
	["mvp-honorarios", "transcritor", "spotify-widget"],
];

// Two rows are enough for the banner.
const BANNER_SCENES = [
	["pdv-fiscal", "saldin"],
	["eloo-offices-agenda", "bdk-paddock"],
	["bdk-hub", "imediato"],
];

// Half the size of the image, taken at twice the density.
const CSS = `
html { overflow: hidden !important; }
.case-hero {
	position: fixed !important; inset: 0 !important; z-index: 99999 !important;
	display: grid !important; grid-template: 315px / 292px 308px !important;
	width: 600px !important; max-width: none !important; height: 315px !important;
	margin: 0 !important; border: 0 !important; border-radius: 0 !important;
	background: #111 !important;
}
.case-hero .case-intro {
	order: 0 !important; grid-area: 1 / 1 !important; container-type: normal !important;
	display: flex !important; flex-direction: column; justify-content: center; gap: 10px;
	padding: 0 18px 30px 32px !important;
}
.case-hero > .demo-wrap {
	grid-area: 1 / 2 !important; width: 308px !important; height: 315px !important;
}
.case-hero .demo-wrap { order: 0 !important; aspect-ratio: auto !important; border-radius: 0 !important; }
.case-intro small { font-size: 15px !important; }
.case-intro h1 {
	margin: 0 !important; font-size: 46px !important; line-height: 0.98 !important;
	letter-spacing: -0.045em !important; white-space: normal !important; text-wrap: balance;
}
.case-intro p { font-size: 18px !important; line-height: 1.35 !important; text-wrap: pretty; }
.case-intro::after {
	content: "kadukessler.com"; position: absolute; left: 32px; bottom: 24px;
	font-size: 15px; color: #a1a1a1;
}
`;

const HOME_CSS = `
.og-home { position: fixed; inset: 0; z-index: 99999; overflow: hidden; background: #0c0c0c; color: #fafafa; }
.og-home .who { position: absolute; inset: 0 auto 0 32px; display: flex; flex-direction: column; justify-content: center; }
.og-home small { display: flex; align-items: center; gap: 13px; font-size: 16px; color: #b0b0b0; }
.og-home small img { width: 44px; }
.og-home h1 { margin: 20px 0 16px -3px; font-size: 68px; font-weight: 700; line-height: 0.92; letter-spacing: -0.055em; }
.og-home p { margin: 0; font-size: 18px; line-height: 1.35; letter-spacing: -0.015em; color: #d4d4d4; }
.og-home .work { position: absolute; left: 317px; top: -72px; display: flex; gap: 9px; transform: rotate(-8deg); }
.og-home .work div { display: grid; gap: 9px; align-content: start; }
.og-home .work div:nth-child(2) { margin-top: -26px; }
.og-home .work i { width: 136px; height: 139px; border-radius: 9px; box-shadow: 0 0 0 0.5px #ffffff24; background-position: 100% 0; background-size: auto 100%; }
`;

const BANNER_CSS = `
.og-home { inset: 0 auto auto 0; width: 840px; height: 260px; }
.og-home .who { left: 36px; }
.og-home small { gap: 11px; font-size: 15px; }
.og-home small img { width: 36px; }
.og-home h1 { margin: 16px 0 12px -2px; font-size: 54px; line-height: 1; letter-spacing: -0.05em; white-space: nowrap; }
.og-home h1 br { display: none; }
.og-home p { font-size: 17px; line-height: 1.4; }
.og-home .work { left: 415px; top: -78px; }
.og-home .work div:nth-child(2) { margin-top: 58px; }
.og-home .work div:nth-child(3) { margin-top: 6px; }
.og-home .work i { width: 156px; height: 160px; border-radius: 10px; }
`;

/** The home: who, and a wall with the scenes of the project images. */
function homeCard([role, text], columns) {
	const card = document.createElement("div");
	card.className = "og-home";
	card.innerHTML = `<div class="who"><small><img src="/images/kadu_logo_white.svg" alt="">${role}</small><h1>Kadu <br>Kessler</h1><p>${text}</p></div>
		<div class="work">${columns.map((column) => `<div>${column.map((image) => `<i style="background-image:url(${image})"></i>`).join("")}</div>`).join("")}</div>`;
	document.body.append(card);
}

const fileName = (slug, lang) => `${slug}${lang === "pt" ? "-pt" : ""}.jpg`;

/** The project images already drawn, for the home. */
const homeScenes = (columns, lang) => Promise.all(columns.map((column) => Promise.all(column.map(async (slug) =>
	`data:image/jpeg;base64,${await fs.readFile(path.join(OUT, fileName(slug, lang)), "base64")}`))));

/** Shrinks a name until its longest word fits and it takes two lines at most. */
function fitTitle() {
	const title = document.querySelector(".case-intro h1");
	const room = title.parentElement.getBoundingClientRect().right - 18;
	const range = document.createRange();
	range.selectNodeContents(title);
	let size = 46;
	while ((range.getBoundingClientRect().right > room || title.offsetHeight > size * 2.2) && size > 24)
		title.style.setProperty("font-size", `${--size}px`, "important");
	return size;
}

await fs.access("dist/index.html").catch(() => {
	throw new Error("Run `pnpm build` first: the images are taken from the built site.");
});
await fs.mkdir(OUT, { recursive: true });
const server = createStaticServer("dist");
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;

/** Saves a picture for the README, with round corners on any background. */
async function saveForReadme(picture, name) {
	const { width, height } = await sharp(picture).metadata();
	const shape = (attributes) => Buffer.from(`<svg width="${width}" height="${height}"><rect ${attributes} rx="32"/></svg>`);
	const image = await sharp(picture)
		.composite([
			{ input: shape(`x="1" y="1" width="${width - 2}" height="${height - 2}" fill="none" stroke="#fff" stroke-opacity="0.14" stroke-width="2"`) },
			{ input: shape(`width="${width}" height="${height}"`), blend: "dest-in" },
		])
		.webp({ quality: 86, smartSubsample: true })
		.toBuffer();
	await fs.mkdir(README_OUT, { recursive: true });
	await fs.writeFile(path.join(README_OUT, name), image);
	console.log(`README ${name}  ${Math.round(image.length / 1024)} KB`);
}

async function draw(browser, slug, lang) {
	const banner = slug === "banner";
	const home = slug === "home" || banner;
	const tab = await browser.newPage();
	await tab.setViewport({ width: banner ? 840 : 600, height: banner ? 260 : 315, deviceScaleFactor: 2 });
	// The scenes show their final state.
	await tab.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
	await tab.evaluateOnNewDocument(() => localStorage.setItem("theme", "dark"));
	// Nothing from outside: no visit is counted and no slow network holds a page.
	await tab.setRequestInterception(true);
	tab.on("request", (request) => request.url().startsWith(base) || request.url().startsWith("data:") ? request.continue() : request.abort());
	await tab.goto(`${base}${lang === "en" ? "/en" : ""}/${home ? "" : `projects/${slug}`}`, { waitUntil: "load" });
	await tab.addStyleTag({ content: home ? HOME_CSS + (banner ? BANNER_CSS : "") : CSS + sceneCss });
	if (home) await tab.evaluate(homeCard, HOME[lang], await homeScenes(banner ? BANNER_SCENES : HOME_SCENES, lang));
	else {
		await tab.waitForSelector(".case-hero .demo");
		if (scenes[slug]) await tab.$eval(".case-hero .demo", (scene, html) => { scene.innerHTML = html; }, scenes[slug]((pt, en) => (lang === "pt" ? pt : en)));
		await tab.evaluate(fitTitle);
	}
	await tab.evaluate(() => document.fonts.ready);
	// Text cut short or drawn over its neighbour would only show in the image.
	const cut = home ? [] : await tab.$$eval(".case-hero .demo *", (parts) => parts.filter((el) => el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0 && el.textContent.trim()).map((el) => el.textContent.trim().slice(0, 40)));
	await new Promise((resolve) => setTimeout(resolve, 500));
	const name = fileName(slug, lang);
	const picture = await tab.screenshot({ type: "png" });
	const readmeName = fileName(slug, lang).replace(".jpg", ".webp");
	if (banner) {
		await saveForReadme(picture, readmeName);
		return tab.close();
	}
	if (README_SCENES.includes(slug))
		await saveForReadme(await sharp(picture).extract({ left: 584, top: 0, width: 616, height: 630 }).toBuffer(), readmeName);
	// Full colour resolution (4:4:4): coloured text would blur otherwise.
	const image = await sharp(picture)
		.jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" })
		.toBuffer();
	await fs.writeFile(path.join(OUT, name), image);
	console.log(`${name}  ${Math.round(image.length / 1024)} KB${cut.length ? `  TEXT DOES NOT FIT: ${cut.join(" | ")}` : ""}`);
	await tab.close();
}

async function drawAll(slugs) {
	const jobs = slugs.filter((slug) => !ONLY.length || ONLY.includes(slug)).flatMap((slug) => [[slug, "pt"], [slug, "en"]]);
	await Promise.all(Array.from({ length: Math.min(4, jobs.length) }, async () => {
		// One browser each: tabs of the same one can wait forever for their picture.
		const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"], protocolTimeout: 30_000 });
		try {
			while (jobs.length) await draw(browser, ...jobs.shift());
		} finally {
			await browser.close();
		}
	}));
}

try {
	await drawAll(projects.filter((p) => !p.draft).map((p) => p.slug));
	await drawAll(["home", "banner"]);
} finally {
	server.closeAllConnections();
	server.close();
}
