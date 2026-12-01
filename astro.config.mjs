import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://dea-m.net',
  trailingSlash: 'always',
  vite: { plugins: [tailwind()] },
});
