import { defineConfig } from 'astro/config';

// Old WordPress addresses keep working: each one redirects to its new page.
export default defineConfig({
  site: 'https://suvaciresearch.com',
  trailingSlash: 'ignore',
  redirects: {
    '/projects': '/research',
    '/the-research-group-2': '/people',
    '/article-in-journals': '/teaching',
    '/contact-us': '/contact',
    '/srg-lab': '/research',
    '/new': '/news',
    '/hakkinda': '/',
  },
});
