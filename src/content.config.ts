import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      rssDescription: z.string().optional(),
      rssForceGuid: z.string().optional(),
      alternativeTitles: z
        .object({ seo: z.string().optional(), social: z.string().optional() })
        .optional(),
      socialImage: image().optional(),
      author: z
        .object({
          name: z.string(),
          link: z.string(),
          twitterId: z.string(),
          facebookId: z.coerce.string(),
        })
        .optional(),
      date: z.object({ published: z.coerce.date(), modified: z.coerce.date() }),
    }),
});

const legal = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { blog, legal };
