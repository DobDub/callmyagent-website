// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// Where the site is served from. The deploy workflow passes the values GitHub Pages
// reports (actions/configure-pages), so a custom domain needs no code change.
// Locally and in CI tests they fall back to the GitHub Pages project URL.
const site = process.env.SITE_URL || 'https://dobdub.github.io';
const base = process.env.BASE_PATH || '/callmyagent-website';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [react(), sitemap()],
});
