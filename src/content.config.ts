import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  // The last update. The publish date is the start of the file name.
  date: z.coerce.date(),
  // Listed under "Selected writing" on the home page, with its description.
  featured: z.boolean().default(false),
  // Listed on the Archive page instead of the home page.
  archived: z.boolean().default(false),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/blog' }),
  schema,
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/pages' }),
  schema,
});

export const collections = { blog, pages };
