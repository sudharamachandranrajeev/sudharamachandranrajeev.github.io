<div align="center">
  <img src="public/favicon.svg" width="120" alt="RS monogram logo">
  <h1>Rajeev Sudharamachandran: CV and projects</h1>
  <h4>A fast, private CV website with four looks you can switch in a few clicks. Edit a text file, save, and the site updates itself.</h4>

  <p>
    <img src="https://img.shields.io/badge/built%20with-Astro-orange" alt="Built with Astro">
    <img src="https://img.shields.io/badge/hosting-GitHub%20Pages-blue" alt="Hosting: GitHub Pages">
    <img src="https://img.shields.io/badge/JavaScript-one%20small%20own%20file-green" alt="JavaScript: one small file of our own">
    <img src="https://img.shields.io/badge/trackers-none-green" alt="No trackers">
  </p>

  <p>
    <a href="#-what-it-does">What it does</a> •
    <a href="#-get-started">Get started</a> •
    <a href="#%EF%B8%8F-updating">Updating</a> •
    <a href="#-change-the-theme">Change the theme</a> •
    <a href="#-how-it-works">How it works</a> •
    <a href="#-faq">FAQ</a> •
    <a href="#-for-developers">For developers</a>
  </p>
</div>

This is the code for **www.rajeevsudharamachandran.com**: an online CV, a showcase of the apps
Rajeev has built, a contact form, and the privacy policies the Play Store asks for. It is written
for the site owner. For example: you change job, open one file, change a few lines, and a few
minutes later the live site shows the new role.

> [!WARNING]
> Everything in this repository is public once it is pushed. Never add an e-mail address, phone
> number, home address, postcode, date of birth, staff number or the name of an employer, hospital
> or department. Employers are shown by **sector only**.

## ✨ What it does

- 🧾 **A full CV** – summary, career timeline, skills, systems, education and development, on the
  **Experience** page. It also prints cleanly.
- 🧩 **Project cards** – every app with a plain-English promise, what it runs on, what it is built
  with, and links to its source and downloads.
- ✉️ **A contact form without showing your address** – messages go through the Formspree relay to
  your inbox. Your e-mail address is kept in Formspree, never on the site or in this repository.
- 🔏 **Privacy policies for the apps** – one page per app at `/privacy/<app>/`, all from one
  template, each based on what the app really does.
- 🎨 **Four looks, a few clicks to switch** – Signature (default), Architect 3D, Calm and Aurora. Every visitor sees
  the look you picked. Your photo can be shown or hidden. Anyone who turns on "reduce motion"
  gets a completely still page, whatever the look.
- ♿ **Easy to read and use** – readable contrast, keyboard friendly, and works on phones down to
  360 pixels wide.
- 🙈 **Private for visitors** – no cookies, no analytics, no trackers and no outside fonts. The
  only scripts are two small files of our own for the motion effects, and the site works fully
  without them. A strict security policy blocks anything else from loading.
- 🚀 **Publishes itself** – every change saved to the `main` branch is built and published by
  GitHub within a few minutes.

## 🚀 Get started

These steps are for the site owner, and you only do them once. They take about 30 minutes, plus
waiting time for the domain to switch over.

### Step 1 – Put the code on GitHub

1. On GitHub, create a **public** repository named exactly `sudharamachandranrajeev.github.io`.
2. Push this folder to it (branch `main`).
3. In the repository, open **Settings → Pages**. Under **Build and deployment → Source**, choose
   **GitHub Actions**.

The first build starts by itself. Watch it under the **Actions** tab; a green tick means the site
is live at `https://sudharamachandranrajeev.github.io`.

### Step 2 – Prove the domain is yours (do this before changing DNS)

This stops anyone else from claiming your domain on GitHub.

1. On GitHub, click your picture (top right) → **Settings** → **Pages** (left menu) →
   **Add a domain**.
2. Type `rajeevsudharamachandran.com` and press **Add domain**. GitHub shows a **TXT record**: a
   name starting `_github-pages-challenge-` and a value.
3. Sign in to your domain registrar (the company you bought the domain from) and open the DNS
   settings for `rajeevsudharamachandran.com`. Add a record of type **TXT** with that name and
   value. Save.

   > [!TIP]
   > While you are signed in, turn on two-factor sign-in (2FA) for your registrar account and
   > switch on the domain lock (also called transfer lock or registrar lock). Then no one can
   > move or repoint your domain with only your password.
4. Back on GitHub, press **Verify**. It can take up to an hour to work. Keep the TXT record
   afterwards.

### Step 3 – Point the domain at GitHub Pages

Still in your domain registrar's DNS settings:

1. Delete the old **A** record for `@` (the "parked domain" page) and any old **CNAME** for `www`.
2. Add these four **A** records, each with name `@`:

   | Type | Name | Points to |
   | --- | --- | --- |
   | A | @ | `185.199.108.153` |
   | A | @ | `185.199.109.153` |
   | A | @ | `185.199.110.153` |
   | A | @ | `185.199.111.153` |

3. Add one **CNAME** record: name `www`, points to `sudharamachandranrajeev.github.io`.
4. Wait. Changes usually show within an hour, sometimes up to 24 hours.

### Step 4 – Switch on the custom domain and HTTPS

1. In the repository, open **Settings → Pages**. Under **Custom domain**, type
   `www.rajeevsudharamachandran.com` and press **Save**. (The `public/CNAME` file already holds
   this name, so it stays set after every build.)
2. When the DNS check turns green, tick **Enforce HTTPS**. The padlock certificate is free and
   renews by itself.

### Step 5 – Connect the contact form

The form is connected to a Formspree form already. To use a different one:

1. Go to [formspree.io](https://formspree.io), sign up for a free account, and click **+ New Form**.
2. Copy the form endpoint URL (it looks like `https://formspree.io/f/abcdefgh`).
3. Open `src/data/profile.json` and replace the `"formEndpoint"` address with your endpoint URL. The form ID is a public endpoint, so it is safe in the page; your e-mail
   address stays in Formspree.
4. If the address is not a valid Formspree one, the form shows "being set up" and its button is greyed out.

### Step 6 – Check your LinkedIn link

Your LinkedIn address is already in `src/data/profile.json` (`linkedinUrl`). If it ever changes,
put the new full address there. The LinkedIn buttons only appear when the address is a real
LinkedIn profile link.

## ⬆️ Updating

All the words on the site live in four files in `src/data/`. Edit one on GitHub (open it and
press the pencil ✏️ icon), then press **Commit changes**. The site rebuilds within a few minutes.

| File | What it holds |
| --- | --- |
| `profile.json` | Name, headline, region, LinkedIn link, the "At a glance" figures, form key |
| `career.json` | Summary, jobs, skills, systems, education, development |
| `projects.json` | The project cards. `"featured": true` puts a card on the home page |
| `privacy.json` | App privacy policies and their "Last updated" date, plus the date of this website's own notice (`websiteUpdated`) |
| `site.json` | Which look the site uses, and whether your photo shows. Easiest changed with **Switch theme** (below) |

- **New job:** in `career.json`, copy the first block under `"experience"`, paste it above, and
  change the title, sector, dates and points. Keep `"sector"` to a sector, never a name.
- **New app privacy policy:** in `privacy.json`, copy one app block, change the facts, and give it
  a new `"slug"`. The page appears at `/privacy/<slug>/`. Change `"lastUpdated"` whenever a
  policy changes.
- **Check before saving:** a missing comma or quote breaks the build. If the **Actions** tab
  shows a red cross, open it to see which line is wrong; the live site keeps the last good version.

## 🎨 Change the theme

The site has four looks. Every visitor sees the one you pick, and it stays until you pick again.

| Theme | What it looks like |
| --- | --- |
| **signature** (Signature, default) | Pure monochrome black, white and neutral greys with editorial serif headings, an animated calligraphic signature, flowing ink-ribbon hairlines and fluid animations. |
| **architect** (Architect 3D) | Light grey and black, like an architect's model: floating glass panels, wireframe cubes, a big 3D headline and small red squares. The panels shift gently as the mouse moves. |
| **calm** (Calm) | Clean white pages, one quiet blue, plenty of space and very easy reading. Close to the style of NHS websites. |
| **aurora** (Aurora) | Dark page with soft drifting colour glows and glass cards. Turns light if the visitor's device is set to light mode. |

To switch:

1. On GitHub, open the repository **sudharamachandranrajeev.github.io**.
2. Click the **Actions** tab at the top.
3. In the list on the left, click **Switch theme**.
4. On the right, click the grey **Run workflow** button. A small box opens.
5. Under **Which look should the website use?**, pick `signature`, `architect`, `calm` or `aurora`.
6. Tick or untick **Show your photo on the home page**.
7. Click the green **Run workflow** button in the box.

A new line appears with a yellow dot (running). After about 1 to 2 minutes it turns into a green
tick, and the new look is live. Refresh the site to see it (on a phone, pull down to refresh).

If it shows a red cross instead, click it to read why. The live site keeps its old look until a
run succeeds. The photo is your GitHub profile picture, stored in the site itself.

## 🧩 How it works

```mermaid
flowchart LR
  A[You edit a file in src/data] --> B[Commit to main]
  B --> C[GitHub Actions builds the site with Astro]
  C --> D[GitHub Pages publishes it]
  D --> E[www.rajeevsudharamachandran.com]
  F[Visitor sends the contact form] --> G[Formspree relay] --> H[Your inbox]
```

- Astro turns the data files and page templates into plain HTML and CSS. `src/data/site.json`
  names the theme, and only that theme's files go into the build.
- Two small scripts of our own add motion: `public/motion.js` makes sections glide in as they
  scroll into view, and `public/depth.js` moves the Signature and Architect 3D layers with the
  mouse and the scroll. Without them, everything is simply shown, still.
- The **Switch theme** workflow edits `site.json`, saves that change to `main` as
  `github-actions[bot]`, and then runs the normal publish step.
- The contact form is a normal web form. It posts to Formspree, which e-mails you. On its free
  plan the visitor may see a short spam check and then Formspree's own thank-you page; sending them to
  the site's **Thank you** page needs a paid plan and is set in Formspree. A hidden trap field catches most spam robots.
- A Content-Security-Policy tag in every page allows only this site's own files and the form
  relay.

## ❓ FAQ

<details>
<summary><b>Does the site cost anything?</b></summary>

No. GitHub Pages and the Formspree free plan are free. You only pay your domain registrar for the domain.
</details>

<details>
<summary><b>Where do contact messages go, and is my e-mail address public?</b></summary>

To the address you gave Formspree. It is not in the page or in this repository, so visitors and
spam robots cannot see it.
</details>

<details>
<summary><b>Will the site go down if a build fails?</b></summary>

No. A failed build publishes nothing, and the last good version stays live.
</details>

<details>
<summary><b>Why is the clinic project shown without a link?</b></summary>

Its repository is private. The card describes it in general terms only, with no link, no code,
no screenshots and no organisation names.
</details>

<details>
<summary><b>I see a "not secure" warning on the new domain</b></summary>

GitHub needs a little time after the DNS change to issue the certificate. Wait an hour, then tick
**Enforce HTTPS** under **Settings → Pages**.
</details>

## 🛠 For developers

Static [Astro](https://astro.build) site. No client framework. Styles are plain CSS: shared
structure in `src/styles/base.css`, colours, fonts and decoration in the active theme. System
fonts only. Motion uses transform and opacity only (plus the drawn strokes of the
Signature theme), page changes use CSS view transitions where
the browser supports them, and `prefers-reduced-motion: reduce` switches all of it off.

| Folder | What is in it |
| --- | --- |
| `src/data/` | All content, as JSON |
| `src/pages/` | Home, Experience, Projects, Contact, Thanks, 404, and `privacy/[app].astro` (one template for every app policy) |
| `src/layouts/Base.astro` | Page shell: header, footer, meta tags and the Content-Security-Policy |
| `src/components/` | `ProjectCard.astro` (one project card) and `Portrait.astro` (the photo) |
| `src/styles/base.css` | Shared structure for every theme |
| `src/themes/<name>/` | One folder per theme: `theme.css`, `Head.astro`, `Backdrop.astro` and `Hero.astro` |
| `public/` | `CNAME` (custom domain), the favicon, `motion.js` (scroll reveal), `depth.js` (Signature and Architect 3D parallax) and `img/` (the photo as AVIF and WebP, no metadata) |
| `.github/workflows/deploy.yml` | Build and publish to GitHub Pages; other workflows can call it too. Actions pinned to full commit SHAs, least-privilege permissions |
| `.github/workflows/switch-theme.yml` | **Switch theme**: edits `site.json`, commits, then calls `deploy.yml` |

### How themes work

`astro.config.mjs` is the one place that picks the theme. It reads `src/data/site.json` and
points the `@theme/...` import alias at `src/themes/<theme>/`. `Base.astro` loads
`@theme/theme.css` (after `base.css`), `@theme/Head.astro` and `@theme/Backdrop.astro`; the home
page loads `@theme/Hero.astro`. All other pages and all content are shared.

To add a theme:

1. Copy a theme folder, for example `src/themes/calm/` to `src/themes/mytheme/`, and change it.
   Keep the four file names.
2. Add `mytheme` to the `options` list in `.github/workflows/switch-theme.yml`.

To try a theme locally, change `src/data/site.json`, then restart `npm run dev` (the theme is
read when the server starts).

You need Node.js 22.23 or newer.

```sh
npm ci                 # install exactly the locked versions
npm run dev            # live preview at http://localhost:4321
npm run build          # build the site into dist/
npm run preview        # serve dist/ to check the real build
```

Set `ASTRO_TELEMETRY_DISABLED=1` to stop the Astro command-line tool sending anonymous usage
statistics. The deploy workflow sets it.

## Licence

© Rajeev Sudharamachandran. All rights reserved. The CV details and words on this site may not be
reused without permission.
