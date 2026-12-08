import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
const reflexoes = defineCollection({
  loader: glob({ pattern: "*.mdx", base: "./src/content/reflexoes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    slug: z.string(),
    author: z.string(),
    publishedAt: z.coerce.date().nullable(),
    reviewedAt: z.coerce.date().nullable(),
    approved: z.boolean(),
    demo: z.boolean(),
    tags: z.array(z.string()),
    image: z.string().nullable(),
    alt: z.string().nullable(),
    questions: z.array(z.string()).optional(),
    references: z.array(z.string()),
  }),
});
export const collections = { reflexoes };
