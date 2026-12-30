import {defineCollection} from 'astro:content'
import {glob} from 'astro/loaders'
import {z} from 'astro/zod'
import {categories} from './blog'
export const collections = {
  posts: defineCollection({
    loader:glob({base:'./src/posts',pattern:'**/*.{md,mdx}'}),
    schema:z.object({
      title:z.string(), date:z.coerce.date(), category:z.enum(categories),
      tags:z.array(z.string().regex(/^[^/]+$/)).min(2).max(5),
      description:z.string(), order:z.number().default(0),
    })
  })
}
