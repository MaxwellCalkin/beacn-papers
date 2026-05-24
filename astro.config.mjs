import { defineConfig } from 'astro/config';

// If you publish at https://<user>.github.io/beacn-papers, keep `base` as below.
// If you serve at a root (custom domain or user-site repo), set base: '/'.
export default defineConfig({
  site: 'https://maxwellcalkin.github.io',
  base: '/beacn-papers',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
