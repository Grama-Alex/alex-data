import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: 'https://grama-alex.github.io',
  base: isGitHubPages ? '/alex-data' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
