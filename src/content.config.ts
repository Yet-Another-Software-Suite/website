import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

// The topics a post can be filed under, in the order the blog's topic filters show them.
export const BLOG_TOPICS = ["YAMS", "YAGSL", "YALL", "YAPL", "YAMG", "Tuning", "Guides", "Community"] as const;

const blog = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
	schema: z
		.object({
			title: z.string(),
			sortDate: z.coerce.date(),
			// One or more of BLOG_TOPICS, for the blog's topic filters and the labels on its cards.
			topics: z.array(z.enum(BLOG_TOPICS)).min(1),
			displayDate: z.string().optional(),
			excerpt: z.string(),
			image: z.string().optional(),
			imageAlt: z.string().optional(),
			imagePosition: z.string().default("center"),
			// Show the header image uncropped at its natural aspect ratio.
			imageFull: z.boolean().default(false),
			logoHeader: z.boolean().default(false),
			// Keep the post unlisted until `sortDate` (its exact time) has passed: its page works by its link, but it has
			// no card, isn't linked from other posts, isn't in the sitemap and isn't indexed. Without it, a post dated
			// in the future is listed with its date: see src/data/blogDates.js.
			hideUntilDate: z.boolean().default(false),
			source: z.string().optional(),
		})
		.refine((data) => Boolean(data.image) !== data.logoHeader, {
			message: "Each post needs exactly one of `image` or `logoHeader: true`.",
		})
		.refine((data) => !data.image || Boolean(data.imageAlt), {
			message: "`imageAlt` is required whenever `image` is set.",
		}),
});

export const collections = { blog };
