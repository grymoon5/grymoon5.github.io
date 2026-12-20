import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blogCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['build-in-public', 'case-studies', 'career']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    geospatialTech: z.array(z.string()).optional(),
  }),
});

const assetSchema = z.object({
  src: z.string(),
  alt: z.string(),
  placeholder: z.boolean().default(false),
  aspectRatio: z.string().optional(),
}).optional();

const evidenceLinkSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['production', 'beta', 'prototype', 'in-progress', 'archived']),
    role: z.string(),
    problem: z.string(),
    contribution: z.string(),
    outcome: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    evidenceLinks: z.array(evidenceLinkSchema).default([]),
    cover: assetSchema,
    order: z.number().int().nonnegative().default(999),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
  }).superRefine((record, ctx) => {
    if (!record.draft && record.status === 'production' && record.evidenceLinks.length === 0) {
      ctx.addIssue({ code: 'custom', path: ['evidenceLinks'], message: 'Published production work requires at least one evidence link.' });
    }
  }),
});

const talksCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/talks' }),
  schema: z.object({
    title: z.string(),
    event: z.string(),
    date: z.coerce.date().optional(),
    year: z.number().int().optional(),
    format: z.enum(['conference', 'workshop', 'panel', 'interview', 'mentorship']),
    description: z.string(),
    role: z.string().optional(),
    recordingUrl: z.string().url().optional(),
    slidesUrl: z.string().url().optional(),
    eventUrl: z.string().url().optional(),
    photo: assetSchema,
    videoThumbnail: assetSchema,
    audienceSize: z.number().int().positive().optional(),
    audienceEvidence: z.string().url().optional(),
    order: z.number().int().nonnegative().default(999),
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
  }).superRefine((record, ctx) => {
    if (record.audienceSize && !record.audienceEvidence) {
      ctx.addIssue({ code: 'custom', path: ['audienceEvidence'], message: 'Audience size requires an evidence URL.' });
    }
  }),
});

const mediaCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/media' }),
  schema: z.object({
    title: z.string(),
    outlet: z.string(),
    publicationDate: z.coerce.date(),
    description: z.string(),
    label: z.string().default('SpotMe'),
    sourceLinks: z.array(evidenceLinkSchema).min(1),
    preview: assetSchema,
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
  }),
});

const recognitionCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/recognition' }),
  schema: z.object({
    name: z.string(),
    organisation: z.string(),
    date: z.coerce.date().optional(),
    year: z.number().int(),
    result: z.enum(['winner', 'finalist', 'shortlisted', 'nominee']),
    verificationUrl: z.string().url(),
    officialNameVerified: z.boolean().default(false),
    image: assetSchema,
    featured: z.boolean().default(false),
    draft: z.boolean().default(true),
  }).superRefine((record, ctx) => {
    if (!record.draft && !record.officialNameVerified) {
      ctx.addIssue({ code: 'custom', path: ['officialNameVerified'], message: 'Published recognition requires a verified official name.' });
    }
  }),
});

export const collections = {
  blog: blogCollection,
  projects: projectsCollection,
  talks: talksCollection,
  media: mediaCollection,
  recognition: recognitionCollection,
};
