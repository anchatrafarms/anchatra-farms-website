import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/data/site.js';

// On GitHub Pages the site lives in a sub-folder; everywhere else (Vercel, locally) it is at /
const onGitHubPages = Boolean(process.env.GITHUB_PAGES);

export default defineConfig({
  // The live address comes from `url` in src/data/site.js — change it there when you buy a domain
  site: onGitHubPages ? 'https://anchatrafarms.github.io' : site.url,
  base: onGitHubPages ? '/anchatra-farms-website' : '/',
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // Pages marked noindex stay out of the sitemap
      filter: (page) => !/\/(image-credits|404)\/?$/.test(page),
    }),
  ],
});
