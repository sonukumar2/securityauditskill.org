// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://securityauditskill.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
