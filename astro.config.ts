import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { articleMarkdown } from './src/markdown/plugin';
import { site } from './src/site/config';

export default defineConfig({
  site: site.siteUrl,
  publicDir: './static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  integrations: [react(), mdx(), sitemap()],
  markdown: {
    syntaxHighlight: 'prism',
    processor: satteri({
      features: { directive: true, smartPunctuation: false },
      mdastPlugins: [articleMarkdown],
    }),
  },
});
