/**
 * Hue (oklch) of each project's cover, used to tint a card's border, top line
 * and arrow on hover. Lightness and chroma are shared, so every accent has the
 * same weight regardless of the cover's own colours. Projects not listed keep
 * the neutral hover.
 */
const ACCENT_HUE: Record<string, number> = {
	saldin: 142,
	"pdv-fiscal": 40,
	"bdk-hub": 55,
	"eloo-pericias-site": 70,
	"eloo-offices": 60,
	"eloo-offices-agenda": 60,
	"nutri-adelaine": 70,
	"anthro-lab": 215,
	"medidas-pessoais": 255,
	"mvp-honorarios": 305,
	bazarz: 70,
	"spotify-widget": 150,
	"eloo-contracheques": 105,
	"extrator-autos": 250,
	imediato: 150,
	transcritor: 165,
	profiletty: 250,
	"bdk-paddock": 30,
	amigopet: 205,
};

export function projectAccent(slug: string): string | undefined {
	const hue = ACCENT_HUE[slug];
	return hue === undefined ? undefined : `oklch(0.78 0.13 ${hue})`;
}
