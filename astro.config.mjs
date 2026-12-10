// @ts-check
import { defineConfig } from 'astro/config';

// The public address of the site. GitHub Pages serves it with the custom
// domain in public/CNAME.
export default defineConfig({
  site: 'https://www.rajeevsudharamachandran.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Keep every stylesheet in its own file, so the Content-Security-Policy
    // can forbid inline styles.
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
});
