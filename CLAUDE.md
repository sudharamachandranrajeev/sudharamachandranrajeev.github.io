# Portfolio website

README follows the global 'README for every repo' rule: install-first, plain language, layout.

- Static Astro site, no client framework. Deployed to GitHub Pages by
  `.github/workflows/deploy.yml` (actions pinned to full commit SHAs).
- JavaScript: only `public/motion.js`, our own small file (keep it under about 3 KB). It adds the
  scroll reveal and nothing else: no libraries, no network calls, no trackers, no inline scripts.
  Every page must work fully without it: content is visible by default, and the hidden "before
  reveal" state only applies once the script adds the `.motion` class.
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
