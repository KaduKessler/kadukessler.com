import {
	type ReactNode,
	startTransition,
	useEffect,
	useLayoutEffect,
	useMemo,
	useState,
} from "react";
import { useTranslation } from "react-i18next";
import {
	UNSAFE_createBrowserHistory as createBrowserHistory,
	createPath,
	parsePath,
	Router,
	type To,
} from "react-router-dom";
import i18n from "@/lib/i18n";
import { localePath, plainPath } from "@/lib/locale";

function createSiteHistory() {
	const history = createBrowserHistory({ window, v5Compat: true });
	// Links, push and replace all get their address here.
	history.createHref = (to: To) => {
		const path = typeof to === "string" ? parsePath(to) : to;
		return createPath({
			...path,
			pathname: localePath(path.pathname || "/", i18n.language),
		});
	};
	return history;
}

/** What the routes see: the same place, without the language. */
const read = (browser: ReturnType<typeof createSiteHistory>) => ({
	action: browser.action,
	location: {
		...browser.location,
		pathname: plainPath(browser.location.pathname),
	},
});

/** Puts the current address in the current language, in the same history entry. */
function alignAddress() {
	const { pathname, search, hash } = location;
	const wanted = localePath(plainPath(pathname), i18n.language);
	if (wanted !== pathname)
		history.replaceState(history.state, "", wanted + search + hash);
}

/**
 * BrowserRouter for a site with the language in the address. Routes only see
 * plain paths, so changing the language is not a navigation: nothing remounts
 * and the scroll stays put.
 */
export function SiteRouter({ children }: { children: ReactNode }) {
	const language = useTranslation().i18n.language;
	const [browser] = useState(createSiteHistory);
	const [state, setState] = useState(() => read(browser));

	useLayoutEffect(
		() =>
			browser.listen(() => {
				// An entry left behind in the other language follows the current one.
				alignAddress();
				const next = read(browser);
				startTransition(() => setState(next));
			}),
		[browser],
	);
	// biome-ignore lint/correctness/useExhaustiveDependencies: follows the language
	useEffect(alignAddress, [language]);

	// A new object for each language makes every link update its address.
	// biome-ignore lint/correctness/useExhaustiveDependencies: see above
	const navigator = useMemo(
		() => ({
			createHref: browser.createHref,
			encodeLocation: browser.encodeLocation,
			go: browser.go,
			push: browser.push,
			replace: browser.replace,
		}),
		[browser, language],
	);
	return (
		<Router
			location={state.location}
			navigationType={state.action}
			navigator={navigator}
		>
			{children}
		</Router>
	);
}
