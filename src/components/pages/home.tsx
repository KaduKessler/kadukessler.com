import { lazy, type RefObject, Suspense, useEffect, useRef } from "react";

import { useLocation } from "react-router-dom";
import { Closing, Signature, Tools } from "@/components/dev/editions";
import { Ambient } from "@/components/dev/explore";
import { PersonalAbout } from "@/components/dev/personal-about";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";

import { OriginHero } from "@/components/sections/origin-hero";
import { Projects } from "@/components/sections/projects";
import { Background } from "@/components/ui/background";
import { FloatingNav } from "@/components/ui/floating-nav";
import { PageMetadata } from "@/components/ui/page-metadata";
import { BackToTop, ScrollProgress } from "@/components/ui/scroll-utils";
import { useHomeMotion } from "@/components/ui/use-home-motion";
import { scrollBehavior } from "@/lib/scroll";

const ProjectPreview =
	import.meta.env.DEV &&
	new URLSearchParams(location.search).has("homeProjects")
		? lazy(() => import("@/prototypes/home-projects"))
		: null;

const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: "Kadu Kessler",
	url: "https://kadukessler.com",
	jobTitle: "Full-Stack Developer",
	worksFor: {
		"@type": "Organization",
		name: "2M/MPE",
		url: "https://mpe.com.br/quem-somos/",
	},
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "PUCRS",
		url: "https://www.pucrs.br",
	},
	address: {
		"@type": "PostalAddress",
		addressLocality: "Santa Maria",
		addressRegion: "RS",
		addressCountry: "BR",
	},
	sameAs: [
		"https://github.com/kadukessler",
		"https://linkedin.com/in/kadukessler",
	],
	email: "kadukessler@gmail.com",
};

export function Home({
	active = true,
	restore = false,
}: {
	active?: boolean;
	restore?: boolean;
} = {}) {
	const { hash } = useLocation();
	const main = useRef<HTMLElement>(null);
	useEffect(() => {
		if (!active || restore || !hash) return;
		const el = document.getElementById(hash.replace("#", ""));
		if (!el) return;
		let cancelled = false;
		// Wait for the fonts so the section lands where it will stay.
		void document.fonts.ready.then(() => {
			if (!cancelled) el.scrollIntoView({ behavior: scrollBehavior() });
		});
		return () => {
			cancelled = true;
		};
	}, [hash, active, restore]);

	return (
		<main
			ref={main}
			data-edition="author"
			data-subtle
			data-fluid
			data-refined
			data-origin
			className="relative mx-auto flex max-w-2xl flex-col gap-12 px-4 pt-32 pb-16 sm:px-6 md:gap-14 md:pt-40 md:pb-24"
		>
			{active && (
				<>
					<PageMetadata />
					<script type="application/ld+json">
						{JSON.stringify(personJsonLd)}
					</script>
				</>
			)}
			<Background />
			<Ambient active={active} />
			<ScrollProgress />
			<FloatingNav refined />
			<HomeMotion fluid main={main} />
			<OriginHero subtle fluid />

			<div id="projects" tabIndex={-1}>
				{ProjectPreview ? (
					<Suspense fallback={<div className="min-h-screen" />}>
						<ProjectPreview />
					</Suspense>
				) : (
					<Projects />
				)}
			</div>

			<div id="about">
				<PersonalAbout mode={1} subtle />
			</div>

			<div id="experience">
				<Experience />
			</div>

			<div id="education">
				<Education />
			</div>

			<div id="stack">
				<Tools />
			</div>

			<div id="contact">
				<Closing author />
			</div>
			<Signature />

			<BackToTop />
		</main>
	);
}

function HomeMotion({
	main,
	fluid,
}: {
	main: RefObject<HTMLElement | null>;
	fluid: boolean;
}) {
	useHomeMotion(main, fluid);
	return null;
}
