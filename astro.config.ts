import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live domain is the default. The GitHub Pages workflow overrides both values
// so the same build also works under https://<org>.github.io/<repo>/.
const site = process.env.SITE_URL || 'https://littlebudsschool.in';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  redirects: {
    // The old WordPress logo linked here. Astro does not add the base path to a redirect target itself.
    '/home': base.endsWith('/') ? base : `${base}/`,
  },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/home/') })],
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: [400, 500, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      weights: [400, 600],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Helvetica', 'Arial', 'sans-serif'],
    },
  ],
});
