import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import generateSitemap from "vite-plugin-sitemap";
import { posts, projects } from "./.velite/index.js";

const BLOG_ENABLED = process.env.VITE_BLOG_ENABLED === "true";
const projectRoutes = projects
	.filter((project) => !project.draft)
	.map((project) => `projects/${project.slug}`);
const blogRoutes = posts.map((post) => `blog/${post.slug}`);
const dynamicRoutes = [
	"projects",
	...projectRoutes,
	...(BLOG_ENABLED ? ["blog", ...blogRoutes] : []),
];

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		tailwindcss(),
		generateSitemap({
			hostname: "https://kadukessler.com",
			dynamicRoutes: [
				...dynamicRoutes,
				"en",
				...dynamicRoutes.map((route) => `en/${route}`),
			],
			changefreq: "weekly",
			priority: 0.8,
		}),
	],
	resolve: {
		alias: {
			"@": path.resolve(import.meta.dirname, "./src"),
			content: path.resolve(import.meta.dirname, "./.velite"),
		},
	},
});
