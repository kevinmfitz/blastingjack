import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Blasting Jack Team'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    heroImage: z.string().optional(),
    // Optional "next step" box at the end of a post: points to a service page and lists what to have ready.
    nextStep: z.object({
      heading: z.string(),
      service: z.object({ href: z.string(), label: z.string() }),
      intro: z.string(),
      bring: z.array(z.string()),
    }).optional(),
  }),
});

export const collections = { blog };
