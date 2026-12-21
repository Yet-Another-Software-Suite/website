// @ts-check

import { readdirSync, readFileSync } from "node:fs";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Blog posts with `hideUntilDate: true` whose date hasn't come yet stay out of the sitemap
// (see src/data/blogDates.js).
const hiddenPosts = readdirSync("./src/content/blog")
	.filter((f) => f.endsWith(".md"))
	.filter((f) => {
		const front = readFileSync(`./src/content/blog/${f}`, "utf-8").split("---")[1] ?? "";
		const date = front.match(/^sortDate:\s*(\S+)/m)?.[1];
		return /^hideUntilDate:\s*true/m.test(front) && date && new Date(date) > new Date();
	})
	.map((f) => `/blog/${f.replace(/\.md$/, "")}/`);

// https://astro.build/config
export default defineConfig({
	site: "https://yassrobotics.com",

	prefetch: true,

	// Posts that were renamed after they were published.
	redirects: {
		"/blog/yams-a301-and-more": "/blog/yams-a301-wrapper",
		"/quiz-acknowledgment": "/quiz-disclaimer",
	},

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [sitemap({ filter: (page) => !hiddenPosts.some((path) => page.endsWith(path)) })],
});
