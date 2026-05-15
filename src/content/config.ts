import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const courses = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/courses" }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    motto: z.string(),
    duration: z.string().default("4 学时"),
    ppt: z.object({
      preview: z.string(),
      download: z.string(),
    }),
    docUrl: z.string(),
    materialsUrl: z.string(),
    tasks: z.object({
      basic: z.string(),
      intermediate: z.string(),
      advanced: z.string(),
    }),
    prompts: z
      .array(
        z.object({
          title: z.string(),
          content: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { courses };
