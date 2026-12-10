import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const article = z.object({
  title: z.string(),
  date: z.coerce.date(),
  location: z.string().optional(),
  cover: z.string().optional(),
  excerpt: z.string(),
  membersOnly: z.boolean().default(false),
});

export const collections = {
  stories: defineCollection({ loader: md('stories'), schema: article }),
  blog: defineCollection({ loader: md('blog'), schema: article }),
  vlogs: defineCollection({
    loader: md('vlogs'),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string().optional(),
      youtube: z.string().default(''),
      description: z.string().optional(),
    }),
  }),
  books: defineCollection({
    loader: md('books'),
    schema: z.object({
      title: z.string(),
      date: z.coerce.date(),
      cover: z.string().optional(),
      blurb: z.string(),
      price: z.string().optional(),
      buyUrl: z.string().optional(),
    }),
  }),
};
