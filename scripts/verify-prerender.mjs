import assert from "node:assert/strict";
import { once } from "node:events";
import path from "node:path";
import puppeteer from "puppeteer";
import { projects } from "../.velite/index.js";
import { createStaticServer } from "./static-server.mjs";

const routes = ["/", "/projects", ...projects.filter((p) => !p.draft).map((p) => `/projects/${p.slug}`)];
const server = createStaticServer(path.resolve("dist"));
server.listen(0, "127.0.0.1");
await once(server, "listening");
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
	browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox"] });
	for (const route of routes) {
		const response = await fetch(`${base}${route}`);
		assert.equal(response.status, 200, route);
		const html = await response.text();
		assert.ok(!html.includes("http://localhost:4321"), `${route} build origin`);
		assert.ok(html.includes(`data-prerender-path="${route}"`), route);
		assert.equal((html.match(/rel="canonical"/g) || []).length, 1, route);
		assert.ok(html.includes(`href="https://kadukessler.com${route === "/" ? "/" : route}"`), route);
		if (route.startsWith("/projects/")) {
			assert.ok(!/<link[^>]+href="[^"]*\/home-[^"]+\.js"/.test(html), `${route} must not preload the home chunk`);
			const project = projects.find((p) => route === `/projects/${p.slug}`);
			assert.ok(html.includes(project.title.en), route);
			assert.ok(html.includes(project.summary.en.replaceAll("&", "&amp;").replaceAll('"', "&quot;")), route);
		}
		const page = await browser.newPage();
		const errors = [];
		page.on("pageerror", (error) => errors.push(error.message));
		page.on("console", (message) => { if (message.type() === "error" && !message.text().includes("Failed to load resource")) errors.push(message.text()); });
		await page.setRequestInterception(true);
		page.on("request", (request) => request.url().startsWith(base) || request.url().startsWith("data:") ? request.continue() : request.abort());
		await page.goto(`${base}${route}`, { waitUntil: "networkidle0" });
		assert.equal(await page.$$eval("link[rel=canonical]", (els) => els.length), 1, route);
		await page.evaluate(() => localStorage.setItem("i18nextLng", "pt"));
		await page.reload({ waitUntil: "networkidle0" });
		assert.equal(await page.$eval("html", (el) => el.lang), "pt-BR", route);
		assert.deepEqual(errors, [], `${route} console`);
		await page.close();
		console.log(`OK ${route} (HTML, EN, PT, console)`);
	}
	for (const [route, lang, title, heading] of [
		["/missing", "en", "Page not found | Kadu Kessler", "Page not found"],
		["/projects/missing", "pt", "Página não encontrada | Kadu Kessler", "Página não encontrada"],
	]) {
		const response = await fetch(`${base}${route}`);
		const html = await response.text();
		assert.equal(response.status, 404, route);
		assert.ok(html.includes('content="noindex"') && !html.includes('rel="canonical"') && !html.includes("og:title"), `${route} metadata`);
		const missing = await browser.newPage();
		// Every heading ever drawn: the home must not show up first, nor a blank page in between.
		await missing.evaluateOnNewDocument((lang) => {
			localStorage.setItem("i18nextLng", lang);
			window.seen = [];
			const look = () => {
				if (document.readyState !== "loading") window.seen.push(document.querySelector("main h2")?.textContent ?? "blank");
				requestAnimationFrame(look);
			};
			look();
		}, lang);
		await missing.goto(`${base}${route}`, { waitUntil: "networkidle0" });
		assert.deepEqual(await missing.evaluate(() => [...new Set(window.seen)]), [heading], route);
		assert.equal(await missing.title(), title, route);
		assert.equal(await missing.$$eval("meta[name=robots]", (els) => els.length), 1, route);
		await missing.click("main a[href='/']");
		await missing.waitForFunction(() => location.pathname === "/" && !document.querySelector("meta[name=robots]") && document.querySelector(".origin time"));
		await missing.close();
	}
	console.log("OK 404: own page in both languages, no flash, noindex, way back home");
	assert.ok(!/<time[^>]*>\d\d:\d\d/.test(await (await fetch(`${base}/`)).text()), "the home must not keep the build's time");
	const menu = await browser.newPage();
	await menu.goto(`${base}/projects`, { waitUntil: "networkidle0" });
	assert.equal(await menu.$eval(".project-navigation select", (el) => el.selectedOptions[0].text), "Seções");
	await menu.close();
	console.log("OK clock and section menu");
	const page = await browser.newPage();
	await page.setJavaScriptEnabled(false);
	await page.goto(`${base}/projects/pdv-fiscal`, { waitUntil: "networkidle0" });
	assert.equal(await page.$eval("h1", (el) => el.textContent), "Parió PDV");
	assert.equal(await page.$eval(".case", (el) => getComputedStyle(el).opacity), "1");
	assert.ok((await page.$eval(".case", (el) => el.textContent)).includes("One receipt per charge"));
	await page.goto(`${base}/`, { waitUntil: "networkidle0" });
	const fallback = await page.evaluate(() => {
		const reveals = [...document.querySelectorAll(".prerender-reveal, .prerender-image")];
		return {
			count: reveals.length,
			visible: reveals.every((element) => getComputedStyle(element).opacity === "1" && getComputedStyle(element).filter === "none"),
			skeletonsHidden: [...document.querySelectorAll(".prerender-skeleton")].every((element) => getComputedStyle(element).display === "none"),
		};
	});
	assert.ok(fallback.count > 0);
	assert.ok(fallback.visible, "No-JS sections and images must remain visible");
	assert.ok(fallback.skeletonsHidden, "No-JS skeletons must not cover images");
	await page.close();
	console.log("OK project content visible without JavaScript");
	const interactivePage = await browser.newPage();
	await interactivePage.setViewport({ width: 390, height: 844 });
	await interactivePage.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
	const navigationErrors = [];
	const requestedModules = [];
	interactivePage.on("request", (request) => requestedModules.push(request.url()));
	interactivePage.on("pageerror", (error) => navigationErrors.push(error.message));
	await interactivePage.goto(`${base}/projects/pdv-fiscal`, { waitUntil: "networkidle0" });
	assert.equal(await interactivePage.$eval("html", (el) => el.classList.contains("dark")), true);
	assert.ok(!requestedModules.some((url) => /\/project-lightbox-[^/]+\.js$/.test(url)), "Lightbox must load on demand");
	const cover = await interactivePage.$("button:has(.case-frame)");
	await cover.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
	await new Promise((resolve) => setTimeout(resolve, 600));
	await cover.click();
	await interactivePage.waitForSelector("[role='dialog']");
	await interactivePage.waitForFunction(() => document.querySelector("[role='dialog'] button") === document.activeElement);
	assert.ok(requestedModules.some((url) => /\/project-lightbox-[^/]+\.js$/.test(url)));
	const focused = () => interactivePage.evaluate(() => [...document.querySelectorAll("[role='dialog'] button")].indexOf(document.activeElement));
	const buttons = await interactivePage.$$eval("[role='dialog'] button", (els) => els.length);
	assert.ok(buttons > 1, "Lightbox must offer previous and next");
	for (let i = 1; i <= buttons; i++) {
		await interactivePage.keyboard.press("Tab");
		assert.equal(await focused(), i % buttons, "Tab must go around the lightbox buttons");
	}
	await interactivePage.keyboard.down("Shift");
	await interactivePage.keyboard.press("Tab");
	await interactivePage.keyboard.up("Shift");
	assert.equal(await focused(), buttons - 1);
	await interactivePage.keyboard.press("Escape");
	await interactivePage.waitForSelector("[role='dialog']", { hidden: true });
	assert.equal(await interactivePage.evaluate((element) => document.activeElement === element, cover), true);
	await cover.click();
	await interactivePage.waitForSelector("[role='dialog']");
	await interactivePage.click("[role='dialog'] button");
	await interactivePage.waitForSelector("[role='dialog']", { hidden: true });
	console.log("OK lightbox: on-demand module, open, reopen, Tab, Escape, close and focus restoration");
	await interactivePage.click("a[href='/projects']");
	await interactivePage.waitForFunction(() => location.pathname === "/projects" && document.title === "Projetos | Kadu Kessler");
	assert.equal(await interactivePage.$$eval("link[rel=canonical]", (els) => els.length), 1);
	await interactivePage.click("a[href='/#projects']");
	await interactivePage.waitForFunction(() => location.pathname === "/" && document.title === "Kadu Kessler | Full-Stack Developer");
	assert.equal(await interactivePage.$$eval("link[rel=canonical]", (els) => els.length), 1);
	assert.deepEqual(navigationErrors, []);
	await interactivePage.close();
	console.log("OK mobile dark theme and client navigation: project -> projects -> home");
	for (const route of ["/projects/", "/projects/pdv-fiscal/"]) assert.equal((await fetch(`${base}${route}`)).status, 200);
	for (const route of ["/missing", "/assets/missing.js", "/.server/server.mjs", "/%2e%2e%2fpackage.json"]) assert.equal((await fetch(`${base}${route}`)).status, 404, route);
	assert.equal((await fetch(`${base}/projects`, { method: "HEAD" })).status, 200);
	assert.equal((await fetch(`${base}/projects`, { method: "POST" })).status, 405);
	assert.equal((await fetch(`${base}/%ZZ`)).status, 400);
	console.log("OK server: trailing slash, HEAD, 404, private files, invalid URL, methods");
} finally {
	await browser?.close();
	server.closeAllConnections();
	await new Promise((resolve) => server.close(resolve));
}
