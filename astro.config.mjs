import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.rgomezdesign.com',
  // The Systems tab is gone: its two pages moved (Nov 2026)
  redirects: {
    '/work/portfolio-system': '/work/this-portfolio',
    '/work/tend-system': '/work/tend',
  },
});
