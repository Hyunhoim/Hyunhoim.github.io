import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import { unified } from '@astrojs/markdown-remark'
import math from 'remark-math'
import katex from 'rehype-katex'

export default defineConfig({
  site: 'https://hyunhoim.github.io',
  integrations: [mdx()],
  markdown: { processor: unified({remarkPlugins:[math], rehypePlugins:[katex]}) },
  devToolbar: {enabled:false}
})
