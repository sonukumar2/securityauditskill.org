// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://securityauditskill.org',
  compressHTML: true, // the default drops spaces at line breaks before inline tags
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
