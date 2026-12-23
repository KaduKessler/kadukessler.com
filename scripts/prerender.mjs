// Snapshots the built SPA into real static HTML per route, so crawlers
// that don't execute JavaScript (most AI/LLM bots included) see actual
// content instead of an empty root. The route marker lets the browser hydrate
// only when the snapshot matches the requested URL.
import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer";
import { preview } from "vite";
import { projects } from "../.velite/index.js";

const routes = ["/", "/projects", ...projects.filter((project) => !project.draft).map((project) => `/projects/${project.slug}`), "/404"];

function outputPathFor(route) {
	if (route === "/") return path.join("dist", "index.html");
	// The server sends this file for every unknown address.
	if (route === "/404") return path.join("dist", "404.html");
	return path.join("dist", route.replace(/^\//, ""), "index.html");
}

// Runs in the page: turns the live DOM into HTML that React can hydrate.
function cleanSnapshot(route) {
	document.getElementById("root").dataset.prerenderPath = route;
	// Keep adjacent JSX text nodes separate when the HTML is parsed again.
	const walker = document.createTreeWalker(document.getElementById("root"), NodeFilter.SHOW_TEXT);
	while (walker.nextNode()) {
		const text = walker.currentNode;
		if (text.previousSibling?.nodeType === Node.TEXT_NODE)
			text.before(document.createComment(" "));
	}
	// Content that depends on today's date (e.g. durations) is added after
	// mount; it must not be baked into the HTML or it would be stale and
	// would not match the first client render.
	for (const element of document.querySelectorAll("[data-client-only]")) element.remove();
	if (route !== "/") {
		for (const link of document.head.querySelectorAll("link[rel='preload'][as='image']")) {
			if (["/images/kadu_logo.svg", "/images/kadu_logo_white.svg"].includes(link.getAttribute("href"))) link.remove();
		}
	}
	if (route === "/404") {
		for (const element of document.head.querySelectorAll("link[rel='canonical'], meta[name='description'], meta[property^='og:'], meta[property^='twitter:']")) element.remove();
	}
	// The parsed HTML only knows a select's choice from the attribute.
	for (const select of document.querySelectorAll("select")) {
		for (const option of select.options) option.toggleAttribute("selected", option.selected);
	}
	const coverPreload = document.head.querySelector("link[rel='preload'][as='image'][fetchpriority='high']");
	const fontPreload = document.head.querySelector("link[rel='preload'][as='font']");
	if (coverPreload && fontPreload) document.head.insertBefore(coverPreload, fontPreload);
	// Vite inserts absolute modulepreload URLs when lazy chunks load.
	// Snapshots must not retain the build server's origin.
	for (const element of document.querySelectorAll("[href], [src]")) {
		for (const attribute of ["href", "src"]) {
			const value = element.getAttribute(attribute);
			if (value?.startsWith(`${location.origin}/`)) {
				const url = new URL(value);
				element.setAttribute(attribute, `${url.pathname}${url.search}${url.hash}`);
			}
		}
	}
}

const HIDE = `<script>(()=>{let l;try{l=new URLSearchParams(location.search).get("lng")||localStorage.getItem("i18nextLng")}catch{}l=l||navigator.language||"";if(l.startsWith("pt"))document.documentElement.classList.add("lang-swap")})()</script><style>.lang-swap #root{visibility:hidden}</style>`;
const SWAP = `<script>(()=>{const h=document.documentElement,t=document.getElementById("root-pt"),r=document.getElementById("root");if(h.classList.contains("lang-swap")&&["/404",location.pathname.replace(/\\/+$/,"")||"/"].includes(r.dataset.prerenderPath)){r.replaceChildren(t.content);r.dataset.lang="pt";h.lang="pt-BR"}h.classList.remove("lang-swap");t.remove()})()</script>`;

// Ships the Portuguese page next to the English one. Without it, visitors in
// Portuguese see the English text first and the layout jumps when it changes.
// The swap happens before hydration, and i18n.ts starts in the language left
// in data-lang. Crawlers and no-JS visitors keep the English page. This works
// on the final string: scripts added to the live page would run right here.
function embedPortuguese(html, portuguese) {
	const end = html.lastIndexOf('<script type="module"');
	const bodyScript = end > html.indexOf("<body") ? end : html.lastIndexOf("</body>");
	return `${html.slice(0, bodyScript)}<template id="root-pt">${portuguese}</template>${SWAP}${html.slice(bodyScript)}`.replace("</head>", () => `${HIDE}</head>`);
}

async function openRoute(browser, base, route, lang) {
	const page = await browser.newPage();
	// Fixed regardless of the build machine's locale.
	await page.evaluateOnNewDocument((lang) => {
		localStorage.setItem("i18nextLng", lang);
	}, lang);
	await page.setRequestInterception(true);
	page.on("request", (request) => {
		if (new URL(request.url()).origin === base || request.url().startsWith("data:")) request.continue();
		else request.abort();
	});
	await page.goto(`${base}${route}`, { waitUntil: "networkidle0" });
	await page.waitForSelector("main h1");
	await page.evaluate(() => document.fonts.ready);
	await page.evaluate(cleanSnapshot, route);
	return page;
}

async function main() {
	const snapshots = new Map();
	const server = await preview({
		preview: { port: 4321, strictPort: true },
	});
	const base = `http://localhost:4321`;

	let browser;
	try {
		browser = await puppeteer.launch({
		headless: true,
		// CI runners (GitHub Actions' ubuntu-latest) don't have unprivileged
		// user namespaces available for Chromium's sandbox.
		args: ["--no-sandbox", "--disable-setuid-sandbox"],
		});
		for (const route of routes) {
			const page = await openRoute(browser, base, route, "en");
			const translated = await openRoute(browser, base, route, "pt");
			const portuguese = await translated.evaluate(() => document.getElementById("root").innerHTML);
			await translated.close();

			// React 19 hoists per-route <title>/<meta>/<link> rendered by
			// project-detail.tsx / blog-post.tsx into <head> alongside the
			// static ones already in index.html, instead of replacing them.
			// Keep only the one that actually wins in a real browser so
			// crawlers see the same thing document.title/etc. resolve to.
			// Empirically: React's <title> is hoisted BEFORE the static one
			// (matches document.title), but its <meta>/<link> land AFTER.
			await page.evaluate(() => {
				const dedupe = (selector, keyFn, keep) => {
					const seen = new Map();
					for (const el of document.head.querySelectorAll(selector)) {
						const key = keyFn(el);
						const prev = seen.get(key);
						if (prev) {
							(keep === "first" ? el : prev).remove();
						}
						seen.set(key, el);
					}
				};
				dedupe("title", () => "title", "first");
				dedupe(
					"meta[name]",
					(el) => `name:${el.getAttribute("name")}`,
					"last",
				);
				dedupe(
					"meta[property]",
					(el) => `property:${el.getAttribute("property")}`,
					"last",
				);
				dedupe("link[rel='canonical']", () => "canonical", "last");
			});

			// A chunk fetched while idle can add its links after the page was cleaned.
			const content = (await page.content()).replaceAll(`${base}/`, "/");
			const html = embedPortuguese(content, portuguese);
			snapshots.set(route, html);

			await page.close();
		}
	} finally {
		await browser?.close();
		await server.close();
	}
	// Capture every route against the original SPA shell. Writing the home
	// earlier would leak its modulepreloads into later routes via SPA fallback.
	for (const [route, html] of snapshots) {
		const outPath = outputPathFor(route);
		fs.mkdirSync(path.dirname(outPath), { recursive: true });
		fs.writeFileSync(outPath, html);
		console.log(`[prerender] ${route} -> ${outPath}`);
	}
}

main().catch((err) => {
	console.error("[prerender] failed:", err);
	process.exit(1);
});
