import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // The last update. The publish date is the start of the file name.
    date: z.coerce.date(),
  }),
});

export const collections = { blog };
