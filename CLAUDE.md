# Portfolio website

README follows the global 'README for every repo' rule: install-first, plain language, layout.

- Static Astro site, no client framework. Deployed to GitHub Pages by
  `.github/workflows/deploy.yml` (actions pinned to full commit SHAs).
- JavaScript: only our own small files in `public/` (keep each under about 3 KB): `motion.js`
  (scroll reveal) and `depth.js` (Architect 3D pointer and scroll parallax; it only sets `--px`,
  `--py` and `--sy` on the hero's `[data-stage]`). No libraries, no network calls, no trackers,
  no inline scripts. Every page must work fully without them: content is visible by default, and
  the hidden "before reveal" state only applies once the script adds the `.motion` class.
- Themes: `src/data/site.json` names the theme; `astro.config.mjs` is the one place that maps it
  to `src/themes/<name>/` through the `@theme` alias. Each theme folder has `theme.css`,
  `Head.astro`, `Backdrop.astro` and `Hero.astro`; shared structure is in `src/styles/base.css`.
  No inline `style` attributes (the CSP forbids them): per-layer values go in classes.
  New theme = new folder + its name in the options list of `.github/workflows/switch-theme.yml`.
- Photo: `public/img/portrait-*.{avif,webp}`, from the public GitHub avatar, metadata stripped.
- Motion: transform and opacity only, and none at all under `prefers-reduced-motion: reduce`.
  Keep AA contrast, visible focus, no horizontal overflow at 360 px and no layout shift.
- All content lives in `src/data/*.json`. Pages only render it.
- Privacy rules for content: name, LinkedIn link and region only. Never add an e-mail address,
  phone number, street address, postcode, date of birth, staff or national insurance numbers,
  or any employer, trust, hospital or department name. Employers are shown by sector only.
- The private clinic project is described only: no link, code, screenshots or organisation names.
- Keep the Content-Security-Policy in `src/layouts/Base.astro` strict (`script-src 'self'`,
  `style-src 'self'`). No analytics, trackers, web fonts from other sites or third-party scripts.
  The only outside address allowed is the contact form target `https://api.web3forms.com`.
- Build: `npm ci` then `npm run build` (set `ASTRO_TELEMETRY_DISABLED=1`).
