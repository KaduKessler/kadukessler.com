import { useCopy } from "@/components/portfolio/copy";
import { localePath, SITE } from "@/lib/locale";

// Most networks cut link descriptions near this length.
const MAX_DESCRIPTION = 155;

function shorten(text: string, max = MAX_DESCRIPTION) {
	if (text.length <= max) return text;
	const cut = text.slice(0, max - 1);
	return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

export function PageMetadata({
	title,
	description,
	pathname = "/",
	image,
	imageAlt,
}: {
	title?: string;
	description?: string;
	pathname?: string;
	/** A 1200x630 JPEG, see scripts/generate-og.mjs. */
	image?: string;
	imageAlt?: string;
}) {
	const l = useCopy();
	title ??= l(
		"Kadu Kessler | Desenvolvedor de sistemas",
		"Kadu Kessler | Full-Stack Developer",
	);
	imageAlt ??= l(
		"Kadu Kessler, desenvolvedor full-stack",
		"Kadu Kessler, Full-Stack Developer",
	);
	const url = SITE + localePath(pathname, l("pt", "en"));
	const english = SITE + localePath(pathname, "en");
	const imageUrl = `${SITE}${image ?? l("/images/og/home-pt.jpg", "/images/og/home.jpg")}`;
	const text = shorten(
		description ??
			l(
				"Desenvolvo sistemas web, integrações e automações para empresas. Santa Maria, RS.",
				"I develop web systems, integrations, and automations for businesses. Based in Santa Maria, RS, Brazil.",
			),
	);
	return (
		<>
			<title>{title}</title>
			<meta name="description" content={text} />
			<link rel="canonical" href={url} />
			<link rel="alternate" hrefLang="pt-BR" href={SITE + pathname} />
			<link rel="alternate" hrefLang="en" href={english} />
			<link rel="alternate" hrefLang="x-default" href={english} />
			<meta property="og:type" content="website" />
			<meta property="og:site_name" content="Kadu Kessler" />
			<meta property="og:locale" content={l("pt_BR", "en_US")} />
			<meta property="og:locale:alternate" content={l("en_US", "pt_BR")} />
			<meta property="og:url" content={url} />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={text} />
			<meta property="og:image" content={imageUrl} />
			<meta property="og:image:type" content="image/jpeg" />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content={imageAlt} />
			<meta property="twitter:card" content="summary_large_image" />
			<meta property="twitter:url" content={url} />
			<meta property="twitter:title" content={title} />
			<meta property="twitter:description" content={text} />
			<meta property="twitter:image" content={imageUrl} />
			<meta property="twitter:image:alt" content={imageAlt} />
		</>
	);
}
