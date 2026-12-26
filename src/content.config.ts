import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts are Markdown files in src/content/blog. Set draft: true to keep one out of the site.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    /** Slug of the tool this post is about, so the post can link to it. */
    tool: z.string().optional(),
    /** Shows the working tool at the top of the post, in place of the big picture. */
    showTool: z.boolean().default(false),
    /** Thumbnail path, for example /blog/name.svg. A .png with the same name is used for link previews. */
    image: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
