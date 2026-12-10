<div align="center">
  <img src="public/favicon.svg" width="120" alt="RS monogram logo">
  <h1>Rajeev Sudharamachandran: CV and projects</h1>
  <h4>A fast, private CV website with a calm "aurora" look. Edit a text file, save, and the site updates itself.</h4>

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
- ✉️ **A contact form without showing your address** – messages go through the Web3Forms relay to
  your inbox. Your e-mail address is kept in Web3Forms, never on the site or in this repository.
- 🔏 **Privacy policies for the apps** – one page per app at `/privacy/<app>/`, all from one
  template, each based on what the app really does.
- 🌌 **Aurora design** – a deep dark page with soft, slowly drifting colour glows, glass-like
  cards, and sections that glide in as you scroll. A light version appears when the visitor's
  system is set to light. Anyone who turns on "reduce motion" gets a completely still page.
- ♿ **Easy to read and use** – readable contrast, keyboard friendly, and works on phones down to
  360 pixels wide.
- 🙈 **Private for visitors** – no cookies, no analytics, no trackers and no outside fonts. The
  only script is one small file of our own for the scroll effect, and the site works fully
  without it. A strict security policy blocks anything else from loading.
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

### Step 5 – Turn on the contact form

1. Go to [web3forms.com](https://web3forms.com), enter the e-mail address where messages should
   arrive, and press **Create Access Key**. The key arrives by e-mail.
2. Open `src/data/profile.json` and replace `REPLACE_WITH_WEB3FORMS_ACCESS_KEY` with the key.
   The key is a public site key, so it is safe in the page; your e-mail address stays in Web3Forms.
3. Until the key is in place, the form shows "being set up" and its button is greyed out.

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
| `privacy.json` | App privacy policies and their "Last updated" date |

- **New job:** in `career.json`, copy the first block under `"experience"`, paste it above, and
  change the title, sector, dates and points. Keep `"sector"` to a sector, never a name.
- **New app privacy policy:** in `privacy.json`, copy one app block, change the facts, and give it
  a new `"slug"`. The page appears at `/privacy/<slug>/`. Change `"lastUpdated"` whenever a
  policy changes.
- **Check before saving:** a missing comma or quote breaks the build. If the **Actions** tab
  shows a red cross, open it to see which line is wrong; the live site keeps the last good version.

## 🧩 How it works

```mermaid
flowchart LR
  A[You edit a file in src/data] --> B[Commit to main]
  B --> C[GitHub Actions builds the site with Astro]
  C --> D[GitHub Pages publishes it]
  D --> E[www.rajeevsudharamachandran.com]
  F[Visitor sends the contact form] --> G[Web3Forms relay] --> H[Your inbox]
```

- Astro turns the data files and page templates into plain HTML and CSS. The only script,
  `public/motion.js`, makes sections glide in as they scroll into view. Without it, everything is
  simply shown.
- The contact form is a normal web form. It posts to Web3Forms, which e-mails you and then sends
  the visitor to the **Thank you** page. A hidden trap field catches most spam robots.
- A Content-Security-Policy tag in every page allows only this site's own files and the form
  relay.

## ❓ FAQ

<details>
<summary><b>Does the site cost anything?</b></summary>

No. GitHub Pages and the Web3Forms free plan are free. You only pay your domain registrar for the domain.
</details>

<details>
<summary><b>Where do contact messages go, and is my e-mail address public?</b></summary>

To the address you gave Web3Forms. It is not in the page or in this repository, so visitors and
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

Static [Astro](https://astro.build) site. No client framework. Styles are plain CSS with dark
(default) and light tokens in `src/styles/global.css`, and system fonts only. Motion uses
transform and opacity only, page changes use CSS view transitions where the browser supports
them, and `prefers-reduced-motion: reduce` switches all of it off.

| Folder | What is in it |
| --- | --- |
| `src/data/` | All content, as JSON |
| `src/pages/` | Home, Experience, Projects, Contact, Thanks, 404, and `privacy/[app].astro` (one template for every app policy) |
| `src/layouts/Base.astro` | Page shell: header, footer, meta tags and the Content-Security-Policy |
| `src/components/ProjectCard.astro` | One project card |
| `public/` | `CNAME` (custom domain), the favicon and `motion.js` (the scroll reveal, about 1 KB) |
| `.github/workflows/deploy.yml` | Build and publish to GitHub Pages; actions pinned to full commit SHAs, least-privilege permissions |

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
