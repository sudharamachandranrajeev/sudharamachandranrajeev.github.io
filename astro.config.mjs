// @ts-check
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// The one place that picks the theme. src/data/site.json names it, and
// `@theme/...` imports then point at src/themes/<theme>/. Only that theme's
// files go into the build. The "Switch theme" workflow edits site.json.
const site = JSON.parse(readFileSync(new URL('./src/data/site.json', import.meta.url), 'utf8'));
const theme = String(site.theme);
const themeDir = fileURLToPath(new URL(`./src/themes/${theme}`, import.meta.url)).replace(/\\/g, '/');
if (!/^[a-z0-9-]+$/.test(theme) || !existsSync(themeDir)) {
  throw new Error(`src/data/site.json: unknown theme "${theme}". Use the name of a folder in src/themes/.`);
}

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
  vite: {
    resolve: {
      alias: { '@theme': themeDir },
    },
  },
});
