import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TAG_SLUGS, TOOL_SLUGS } from './taxonomy';

// Guides and short articles at /guides/{filename}. Files starting with "_" are ignored (see _example-guide.md).
const guides = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    type: z.enum(['guide', 'article']),
    tag: z.enum(TAG_SLUGS),
    title: z.string(),
    summary: z.string(),                 // one-line card dek; also the meta description
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('OKtoPress team'),
    draft: z.boolean().default(false),
    pillar: z.boolean().default(false),
    // 16:9 cover (1200x675) for cards, the guide hero, og:image and Article.image.
    // src is the .webp; a -640.webp (cards) and a .jpg twin (og/schema) must sit beside it.
    cover: z.object({ src: z.string().regex(/^\/images\/.+\.webp$/), alt: z.string().min(10) }).optional(),
    startHereOrder: z.number().int().min(1).max(5).optional(),
    relatedTools: z.array(z.enum(TOOL_SLUGS)).default([]),
    directAnswer: z.string().optional(), // the 40–60 word opening
    cta: z.enum(['customer', 'shop']).optional(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    howTo: z.array(z.object({ name: z.string(), text: z.string() })).optional(),
    sources: z.array(z.object({ text: z.string(), url: z.string().url().optional() })).default([]), // numbered [1], [2] in the body
  }).refine((d) => !d.pillar || d.startHereOrder != null, { message: 'pillar: true requires startHereOrder' }),
});
export const collections = { guides };
