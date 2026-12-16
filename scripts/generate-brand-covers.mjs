// Builds the cover for projects that have no screenshot to show (a logo or app
// icon only). Every one gets the same card: dark tonal background with a soft
// glow in the project's accent colour and the logo centred, so they read as a
// set next to the real screenshots.
//
// Run `pnpm brand-covers`, then `pnpm og` so the share images follow.
import sharp from "sharp";

const W = 1280;
const H = 720;
const DIR = "public/images/projects";
// "plain": logo only. "app": logo on the left, abstract UI sketch on the right.
const STYLE = process.env.COVER_STYLE ?? "plain";

/** logo: file in DIR; crop: optional {left, top, width, height}; size: logo width. */
const COVERS = [
	{
		out: "eloo-contracheques-cover.webp",
		label: "Eloo Contracheques",
		sketch: "payslip",
		logo: "eloo-contracheques-logo.webp",
		accent: "#4a78c8",
		size: 340,
		appSize: 270,
	},
	{
		out: "extrator-autos-cover.webp",
		label: "Extrator Autos",
		sketch: "files",
		logo: "extrator-autos-logo.webp",
		accent: "#3f7fd0",
		size: 340,
		appSize: 270,
	},
	{
		out: "eloo-offices-agenda-cover.webp",
		label: "Eloo Offices Agenda",
		sketch: "calendar",
		logo: "eloo-offices-agenda-icon-white.webp",
		accent: "#f08a24",
		size: 320,
		appSize: 250,
	},
	{
		out: "amigopet-cover.webp",
		sketch: "shop",
		logo: "amigopet-logo.webp",
		accent: "#3aa5b3",
		size: 780,
		appSize: 500,
	},
	{
		out: "bdk-paddock-cover.webp",
		sketch: "countdown",
		logo: "bdk-paddock-logo.webp",
		crop: { left: 0, top: 342, width: 1024, height: 340 },
		accent: "#e0221f",
		size: 620,
		appSize: 440,
	},
];

/**
 * Language-free sketches of each product's own screen, drawn in the project's
 * accent colour. Each takes (accent) and returns SVG shapes inside the area
 * x 700-1100, y 170-560.
 */
const bar = (x, y, w, o = 0.2, h = 9) =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="#fff" fill-opacity="${o}"/>`;
const panel = (x, y, w, h, accent, o = 0.1) =>
	`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${accent}" fill-opacity="${o}" stroke="#fff" stroke-opacity="0.08"/>`;

const SKETCHES = {
	// Payslip: title, label/value rows, highlighted total.
	payslip: (a) => {
		let out = panel(720, 170, 360, 390, a, 0.07) + bar(748, 202, 140, 0.4, 11);
		for (let i = 0; i < 5; i++) {
			const y = 248 + i * 42;
			out += bar(748, y, 120 + (i % 3) * 30, 0.2) + bar(990, y, 60, 0.16);
		}
		out +=
			`<rect x="748" y="478" width="304" height="52" rx="12" fill="${a}" fill-opacity="0.3"/>` +
			bar(768, 500, 90, 0.5, 10) +
			bar(962, 500, 70, 0.55, 10);
		return out;
	},
	// File list with a progress bar on each row.
	files: (a) => {
		let out = bar(700, 180, 160, 0.2, 12);
		for (let i = 0; i < 4; i++) {
			const y = 220 + i * 92;
			const done = [1, 1, 0.62, 0.18][i];
			out +=
				panel(700, y, 400, 76, a, 0.1) +
				`<rect x="722" y="${y + 20}" width="28" height="36" rx="5" fill="#fff" fill-opacity="0.2"/>` +
				bar(766, y + 20, 150, 0.4) +
				`<rect x="766" y="${y + 46}" width="300" height="8" rx="4" fill="#fff" fill-opacity="0.1"/>` +
				`<rect x="766" y="${y + 46}" width="${300 * done}" height="8" rx="4" fill="${a}" fill-opacity="0.85"/>`;
		}
		return out;
	},
	// Month grid with a few booked cells.
	calendar: (a) => {
		const booked = new Set([2, 5, 6, 9, 12, 16, 17, 20]);
		let out = bar(700, 180, 130, 0.35, 12);
		for (let i = 0; i < 28; i++) {
			const x = 700 + (i % 7) * 58;
			const y = 220 + Math.floor(i / 7) * 82;
			const on = booked.has(i);
			out += `<rect x="${x}" y="${y}" width="50" height="70" rx="10" fill="${a}" fill-opacity="${on ? 0.5 : 0.08}" stroke="#fff" stroke-opacity="0.07"/>`;
			if (on) out += bar(x + 8, y + 50, 34, 0.5, 6);
		}
		return out;
	},
	// Product cards: round image placeholder, name, price.
	shop: (a) => {
		let out = bar(700, 180, 150, 0.3, 12);
		for (let i = 0; i < 4; i++) {
			const x = 700 + (i % 2) * 208;
			const y = 220 + Math.floor(i / 2) * 172;
			out +=
				panel(x, y, 192, 156, a, 0.1) +
				`<circle cx="${x + 96}" cy="${y + 56}" r="34" fill="${a}" fill-opacity="0.45"/>` +
				bar(x + 24, y + 108, 110, 0.35) +
				bar(x + 24, y + 128, 60, 0.18, 8);
		}
		return out;
	},
	// Race hub: countdown boxes above a calendar list.
	countdown: (a) => {
		let out = bar(700, 180, 150, 0.3, 12);
		for (let i = 0; i < 4; i++) {
			const x = 700 + i * 102;
			out += panel(x, 220, 94, 96, a, 0.16 - i * 0.02) + bar(x + 20, 252, 54, 0.6, 16) + bar(x + 28, 286, 38, 0.2, 7);
		}
		for (let i = 0; i < 3; i++) {
			const y = 340 + i * 74;
			out += panel(700, y, 400, 62, a, 0.08) + bar(722, y + 18, 40, 0.5, 26) + bar(782, y + 20, 160, 0.35) + bar(782, y + 38, 100, 0.16, 7);
		}
		return out;
	},
};

function sketch(kind, accent) {
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">${SKETCHES[kind](accent)}</svg>`);
}

/** Project name under an icon-only logo (proper noun, same in every language). */
function caption(text, y) {
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><text x="${W / 2}" y="${y}" text-anchor="middle" font-family="Segoe UI, Inter, Arial, sans-serif" font-size="40" font-weight="600" letter-spacing="-0.5" fill="#fff" fill-opacity="0.92">${text}</text></svg>`);
}

function background(accent) {
	return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<defs>
<radialGradient id="glow" cx="50%" cy="46%" r="62%">
<stop offset="0" stop-color="${accent}" stop-opacity="0.34"/>
<stop offset="0.55" stop-color="${accent}" stop-opacity="0.08"/>
<stop offset="1" stop-color="${accent}" stop-opacity="0"/>
</radialGradient>
<pattern id="dots" width="32" height="32" patternUnits="userSpaceOnUse">
<circle cx="1" cy="1" r="1" fill="#fff" fill-opacity="0.07"/>
</pattern>
<radialGradient id="fade" cx="50%" cy="50%" r="70%">
<stop offset="0.35" stop-color="#fff"/>
<stop offset="1" stop-color="#000"/>
</radialGradient>
<mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
</defs>
<rect width="${W}" height="${H}" fill="#141414"/>
<rect width="${W}" height="${H}" fill="url(#dots)" mask="url(#m)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
</svg>`);
}

async function build({ out, logo, crop, accent, size, appSize, sketch: kind, label }) {
	const app = STYLE === "app";
	let mark = sharp(`${DIR}/${logo}`);
	if (crop) mark = mark.extract(crop);
	const resized = await mark
		.resize({ width: app ? appSize : size })
		.png()
		.toBuffer({ resolveWithObject: true });

	// Pad first: a blur is clipped at the image edge and would show as a flat cut.
	const PAD = 80;
	const shadow = await sharp(resized.data)
		.extend({
			top: PAD,
			bottom: PAD,
			left: PAD,
			right: PAD,
			background: { r: 0, g: 0, b: 0, alpha: 0 },
		})
		.ensureAlpha()
		.modulate({ brightness: 0 })
		.blur(22)
		.linear([1, 1, 1, 0.5], [0, 0, 0, 0])
		.toBuffer();

	const left = Math.round(
		app ? 380 - resized.info.width / 2 : (W - resized.info.width) / 2,
	);
	const top = Math.round((H - resized.info.height) / 2) - (label && !app ? 30 : 0);

	await sharp(background(accent))
		.composite([
			...(app ? [{ input: sketch(kind, accent), left: 0, top: 0 }] : []),
			{ input: shadow, left: left - PAD, top: top - PAD + 14 },
			{ input: resized.data, left, top },
			...(label && !app ? [{ input: caption(label, top + resized.info.height + 62), left: 0, top: 0 }] : []),
		])
		.webp({ quality: 88 })
		.toFile(`${DIR}/${out}`);
	console.log(`[brand-cover] ${out}`);
}

for (const cover of COVERS) await build(cover);
