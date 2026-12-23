import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./lib/i18n";
import { plainPath } from "./lib/locale";

async function start() {
	const rootElement = document.getElementById("root");
	if (!rootElement) return;

	const address = window.location.pathname.replace(/\/+$/, "") || "/";
	const pathname = plainPath(address);
	// The server answers unknown addresses with this page already drawn.
	const missing = rootElement.dataset.prerenderPath === "/404";
	// React takes ownership of the metadata embedded in the HTTP snapshot.
	if (
		missing ||
		pathname === "/" ||
		pathname === "/projects" ||
		pathname.startsWith("/projects/")
	) {
		document.head
			.querySelectorAll(
				"title, meta[name='description'], meta[name='robots'], link[rel='canonical'], link[rel='alternate'][hreflang], meta[property^='og:'], meta[property^='twitter:']",
			)
			.forEach((element) => {
				element.remove();
			});
	}
	const initialHome =
		pathname === "/"
			? (await import("./components/pages/home")).Home
			: undefined;
	const initialProjectsPage =
		pathname === "/projects"
			? (await import("./components/pages/projects")).ProjectsPage
			: undefined;
	const initialProjectDetail = pathname.startsWith("/projects/")
		? (await import("./components/pages/project-detail")).ProjectDetail
		: undefined;
	const initialNotFound = missing
		? (await import("./components/ui/not-found")).NotFound
		: undefined;
	const app = (
		<App
			initialHome={initialHome}
			initialProjectsPage={initialProjectsPage}
			initialProjectDetail={initialProjectDetail}
			initialNotFound={initialNotFound}
		/>
	);

	if (
		rootElement.hasChildNodes() &&
		rootElement.dataset.prerenderPath === address
	) {
		hydrateRoot(rootElement, app);
	} else if (missing) {
		// Same page, drawn over the saved one: clearing it first would flash.
		createRoot(rootElement).render(app);
	} else {
		rootElement.replaceChildren();
		document.head.querySelector("link[rel='canonical']")?.remove();
		createRoot(rootElement).render(app);
	}
}

void start();
