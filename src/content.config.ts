import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.url() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    file: z.string(),
    summary: z.string(),
    chips: z.array(z.string()),
    status: z.enum(['Deployed', 'Live demo', 'In progress', 'Planned', 'Discontinued']),
    meta: z.string(),
    art: z.enum(['metro', 'sprout']),
    order: z.number(),
    links: z.array(link),
    arch: z.array(z.object({ label: z.string(), colour: z.enum(['cream', 'blueL', 'lav', 'yellow']) })),
    archNote: z.string(),
    sections: z.array(
      z.object({ title: z.string(), body: z.string(), kind: z.enum(['arch', 'links']).optional() }),
    ),
  }),
});

const beyond = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/beyond' }),
  schema: z.object({
    file: z.string(),
    title: z.string(),
    order: z.number(),
    lines: z.array(z.string()),
    links: z.array(link).default([]),
  }),
});

export const collections = { projects, beyond };
