export type Text = [pt: string, en: string];

type Area = [number, number, number, number];

export type Shot = {
	src: string;
	alt: Text;
	width: number;
	height: number;
	/** The same screen captured on a phone, used there instead. */
	phone?: { src: string; width: number; height: number };
	/** Part shown on phones, in pixels of that image: x, y, width, height. */
	crop: Area;
	/** Part shown on larger screens; the whole image if missing. */
	frame?: Area;
};

export type Chapter = {
	title: Text;
	body: Text;
	points?: Text[];
	/** A screenshot, or the caption of the project's interactive simulation. */
	media: Shot | { demo: Text };
};

export type Case = {
	/** What matters most to a reader; the full list is in the details. */
	stack: string[];
	/** What Kadu did in it, in a few words. */
	role?: Text;
	headline: Text;
	/** Replaces the "Problem" label where there was none to solve. */
	problemLabel?: Text;
	problem: Text;
	chapters: Chapter[];
	care?: { title: Text; items: { title: Text; body: Text }[] };
	result: { title: Text; body: Text };
};
