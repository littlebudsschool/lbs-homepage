import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { youtubeId } from './lib/youtube';

/** One Markdown file per event in src/content/events/. */
const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      startDate: z.coerce.date(),
      /** Last day, for events that run over several days. */
      endDate: z.coerce.date().optional(),
      time: z.string().optional(),
      location: z.string().optional(),
      /** Who it is for, for example "Classes: 5th to 10th". */
      audience: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().default(''),
    }),
});

/** A single file, src/content/gallery/gallery.yaml, holding the photo and video lists in display order. */
const gallery = defineCollection({
  loader: glob({ pattern: 'gallery.yaml', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      photos: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            /** Also show this photo on the home page, which uses the first three marked this way. */
            showOnHome: z.boolean().default(false),
          }),
        )
        .default([]),
      videos: z
        .array(
          z
            .object({
              title: z.string(),
              /** A YouTube link, or… */
              youtube: z.url().optional(),
              /** …a video file in public/media/, written as "media/name.mp4". */
              file: z.string().optional(),
            })
            .refine((v) => Boolean(v.youtube) !== Boolean(v.file), {
              message: 'Give each video either a "youtube" link or a "file", not both.',
            })
            .refine((v) => !v.youtube || Boolean(youtubeId(v.youtube)), {
              message: 'This does not look like a YouTube video link.',
            }),
        )
        .default([]),
    }),
});

export const collections = { events, gallery };
