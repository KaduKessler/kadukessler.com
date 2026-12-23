import { type ComponentType, lazy, Suspense, useEffect } from "react";
import { BrowserRouter, Route } from "react-router-dom";
import { NotFoundPage } from "@/components/ui/not-found-context";
import { ToastProvider } from "@/components/ui/toast";
import { BLOG_ENABLED } from "@/lib/flags";
import { applyDetectedLanguage } from "@/lib/i18n";
import { PortfolioRoutes } from "./components/portfolio/navigation";

// Lazy so the 404 page's parallax-starfield motion usage never loads on
// the routes people actually land on.
const NotFound = lazy(() =>
	import("@/components/ui/not-found").then((m) => ({ default: m.NotFound })),
);
const Blog = lazy(() =>
	import("@/components/pages/blog").then((m) => ({ default: m.Blog })),
);
const BlogPost = lazy(() =>
	import("@/components/pages/blog-post").then((m) => ({ default: m.BlogPost })),
);
const ProjectDetail = lazy(() =>
	import("@/components/pages/project-detail").then((m) => ({
		default: m.ProjectDetail,
	})),
);
// Dev-only data switcher; the DEV guard removes it from production builds.
const DataToggle = import.meta.env.DEV
	? lazy(() =>
			import("@/components/dev/data-toggle").then((m) => ({
				default: m.DataToggle,
			})),
		)
	: null;

// Dev-only motion playground at /lab; stripped from production builds.
const Lab = import.meta.env.DEV
	? lazy(() => import("@/components/dev/lab").then((m) => ({ default: m.Lab })))
	: null;

export default function App({
	initialHome: InitialHome,
	initialProjectsPage: InitialProjectsPage,
	initialProjectDetail: InitialProjectDetail,
	initialNotFound: InitialNotFound,
}: {
	initialHome?: ComponentType;
	initialProjectsPage?: ComponentType;
	initialProjectDetail?: ComponentType;
	initialNotFound?: ComponentType;
}) {
	useEffect(() => {
		applyDetectedLanguage();
	}, []);

	const notFound = InitialNotFound ? (
		<InitialNotFound />
	) : (
		<Suspense fallback={null}>
			<NotFound />
		</Suspense>
	);

	return (
		<ToastProvider>
			<NotFoundPage value={notFound}>
				<BrowserRouter>
					<PortfolioRoutes
						initial={{ Home: InitialHome, Projects: InitialProjectsPage }}
					>
						<Route
							path="/projects/:slug"
							element={
								InitialProjectDetail ? (
									<InitialProjectDetail />
								) : (
									<Suspense fallback={null}>
										<ProjectDetail />
									</Suspense>
								)
							}
						/>
						{Lab && (
							<Route
								path="/lab"
								element={
									<Suspense fallback={null}>
										<Lab />
									</Suspense>
								}
							/>
						)}
						{BLOG_ENABLED && (
							<>
								<Route
									path="/blog"
									element={
										<Suspense fallback={null}>
											<Blog />
										</Suspense>
									}
								/>
								<Route
									path="/blog/:slug"
									element={
										<Suspense fallback={null}>
											<BlogPost />
										</Suspense>
									}
								/>
							</>
						)}
						<Route path="*" element={notFound} />
					</PortfolioRoutes>
				</BrowserRouter>
			</NotFoundPage>
			{DataToggle && new URLSearchParams(location.search).has("data") && (
				<Suspense fallback={null}>
					<DataToggle />
				</Suspense>
			)}
		</ToastProvider>
	);
}
