import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const muc = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/muc' }),
  schema: z.object({
    muc: z.number().int().min(1).max(8),
    slug: z.string(),
    title: z.string(),
    shortTitle: z.string(),
    shortDesc: z.string(),
    readTime: z.string().default('3 phút đọc'),
    banSeLamDuoc: z.string(),
    nhoNhanh: z.array(
      z.object({
        icon: z.enum(['check', 'warn', 'tip', 'cross']),
        text: z.string(),
      })
    ),
  }),
});

const boPhan = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/bo-phan' }),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    order: z.number().int().default(100),
    updatedAt: z.string().optional(),
  }),
});

export const collections = { muc, boPhan };
