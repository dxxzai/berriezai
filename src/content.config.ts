import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const chapters = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/chapters" }),
  schema: z.object({
  title: z.string(),
  chapter: z.number(),
  date: z.date().optional(),
  legacyDiscussion: z.union([z.number(), z.string()]).optional()
})
});

export const collections = {
  chapters,
};