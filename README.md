<div align="center">

# 🎨 Arts By Core9

**Full-service creative agency website — branding & identity, UI/UX design, product design and illustration.**

![Next.js](https://img.shields.io/badge/Next.js-App_Router-000000?logo=nextdotjs&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)
![Brand](https://img.shields.io/badge/Brand-%23E4001B-E4001B)
[![Live Site](https://img.shields.io/badge/Live-arts--by--core9.vercel.app-E4001B?logo=vercel&logoColor=white)](https://arts-by-core9.vercel.app/)

### 🌐 [View the live site → arts-by-core9.vercel.app](https://arts-by-core9.vercel.app/)

[Quick Start](#-quick-start) · [Editing Content](#-editing-content) · [Promo Banner](#-promo-banner-10-off-tapes) · [Structure](#-project-structure) · [Deployment](#-deployment)

</div>

---

## 📑 Table of Contents

- [Quick Start](#-quick-start)
- [Scripts](#-scripts)
- [Editing Content](#-editing-content)
- [Promo Banner (10% Off Tapes)](#-promo-banner-10-off-tapes)
- [Project Structure](#-project-structure)
- [Brand](#-brand)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Checklist](#-checklist)

---

## 🚀 Quick Start

```bash
# 1. install dependencies
npm install

# 2. start the dev server
npm run dev
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

<details>
<summary><b>▶ Run a production build locally</b></summary>

```bash
npm run build
npm start
```

</details>

---

## 🛠 Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm run dev`   | Start development server      |
| `npm run build` | Create a production build     |
| `npm start`     | Run the production build      |
| `npm run lint`  | Lint the code (if configured) |

---

## ✏️ Editing Content

Most text and images are data-driven, so you rarely need to touch page code. Click a row to jump to the file.

| To change…                                               | Edit                                  |
| -------------------------------------------------------- | ------------------------------------- |
| Services, featured work, clients, stats on the home page | [`lib/data.js`](lib/data.js)          |
| Portfolio items                                          | [`lib/portfolio.js`](lib/portfolio.js) |
| Location pages                                           | [`lib/locations.js`](lib/locations.js) |
| Site name, URLs, contact details                         | [`lib/site.js`](lib/site.js)          |

<details>
<summary><b>▶ How do I add a new location page?</b></summary>

1. Open `lib/locations.js` and add a new entry to the locations list.
2. Give it a unique `slug`.
3. The page is generated automatically at `/locations/<slug>` and appears in the locations list.

</details>

<details>
<summary><b>▶ How do I add a new portfolio item?</b></summary>

1. Open `lib/portfolio.js`.
2. Add a new item (title, category, image).
3. It shows up in the `/our-work` gallery automatically.

</details>

---

## 🏷 Promo Banner (10% Off Tapes)

The two crossing ticker tapes below the home page hero live in `components/CrossedTapes.js` and are rendered in `app/page.js`:

```jsx
</PageHero>

<CrossedTapes />
```

<details>
<summary><b>▶ Change the offer text</b></summary>

Edit the constants at the top of `CrossedTapes.js`:

```js
const MESSAGE = "10% OFF ON ALL SERVICES";
const SUB = "LET'S TALK";
```

</details>

<details>
<summary><b>▶ Adjust the look</b></summary>

| Setting | Where                                         |
| ------- | --------------------------------------------- |
| Tilt    | `rotate-[3deg]` / `rotate-[-3deg]`            |
| Speed   | `30s` in the `.tape-track` animation         |
| Colors  | `bg-[#E4001B]` (brand red) and `bg-white`     |

</details>

<details>
<summary><b>▶ Remove the promo when the offer ends</b></summary>

- [ ] Delete the `<CrossedTapes />` line from `app/page.js`
- [ ] Delete the `CrossedTapes` import from `app/page.js`
- [ ] (Optional) Delete `components/CrossedTapes.js`

</details>

> The animation is pure CSS and is disabled automatically for visitors who prefer reduced motion.

---

## 🗂 Project Structure

<details open>
<summary><b>app/</b> — pages and routing</summary>

```
app/
├── page.js              Home page (hero, promo tapes, services, work, clients, stats)
├── layout.js            Root layout (Header, Footer, global metadata)
├── globals.css          Global styles
├── icon.png             Favicon
├── robot.js             robots.txt generator
├── sitemap.js           sitemap.xml generator
├── about/               About page
├── clients/             Clients page
├── contact/             Contact page
├── locations/           Locations list
│   └── [slug]/          Dynamic page for each location
├── our-work/            Portfolio page
├── products/            Products page
└── services/            Services page
```

</details>

<details>
<summary><b>components/</b> — reusable UI</summary>

```
components/
├── BackToTop.js         Scroll-to-top button
├── ContactForm.js       Contact form
├── CrossedTapes.js      Crossing, scrolling promo tapes (10% off banner)
├── Footer.js            Site footer
├── Header.js            Site header and navigation
├── PortfolioGallery.js  Portfolio grid / gallery
├── Reveal.js            Scroll-reveal animation wrapper
├── SafeImage.js         Image wrapper with fallback handling
├── SocialIcons.js       Social media icons
└── ui.js                Shared UI: PageHero, Section, Eyebrow, Heading, Button, ImageCard
```

</details>

<details>
<summary><b>lib/</b> — content and config</summary>

```
lib/
├── data.js              Services, home work, clients and stats content
├── locations.js         Location data (used by /locations and /locations/[slug])
├── portfolio.js         Portfolio items
└── site.js              Site-wide config (name, URLs, contact details)
```

</details>

---

## 🎯 Brand

| Token       | Value                         |
| ----------- | ----------------------------- |
| Primary red | `#E4001B`                     |
| Background  | Near-black, with white text   |

---

## ☁️ Deployment

The site is **live on Vercel**: **[arts-by-core9.vercel.app](https://arts-by-core9.vercel.app/)**

Every push to the connected branch triggers an automatic redeploy.

<details>
<summary><b>▶ How to publish changes</b></summary>

```bash
git add .
git commit -m "Update content"
git push
```

Vercel builds the new version automatically. Pull requests and other branches get their own preview URLs.

</details>

<details>
<summary><b>▶ Check a build before pushing</b></summary>

```bash
npm run build
```

If this passes locally, the Vercel build should pass too.

</details>

<details>
<summary><b>▶ Redeploy from scratch (new Vercel project)</b></summary>

1. Push the repo to GitHub.
2. Import it in [Vercel](https://vercel.com).
3. Build with the default Next.js settings.

</details>

---

## 🩺 Troubleshooting

<details>
<summary><b>▶ Port 3000 is already in use</b></summary>

```bash
npm run dev -- -p 3001
```

</details>

<details>
<summary><b>▶ Changes aren't showing up</b></summary>

Delete the `.next` folder and restart the dev server:

```bash
rm -rf .next
npm run dev
```

</details>

<details>
<summary><b>▶ Images fail to load</b></summary>

Images go through `components/SafeImage.js`, which shows a fallback when a source is broken. Check the image path or URL in the relevant `lib/` data file.

</details>

---

## ✅ Checklist

- [x] Deployed on Vercel ([arts-by-core9.vercel.app](https://arts-by-core9.vercel.app/))
- [ ] Update contact details in `lib/site.js`
- [ ] Review services, work, clients and stats in `lib/data.js`
- [ ] Review portfolio items in `lib/portfolio.js`
- [ ] Review location pages in `lib/locations.js`
- [ ] Remove or update the promo tapes when the offer ends
- [ ] Check [`/sitemap.xml`](https://arts-by-core9.vercel.app/sitemap.xml) and [`/robots.txt`](https://arts-by-core9.vercel.app/robots.txt) on the live site
- [ ] (Optional) Connect a custom domain in Vercel
