# Arts By Core9

Website for **Arts By Core9**, a full-service creative agency offering branding & identity, UI/UX design, product design and illustration.

Built with **Next.js (App Router)** and **Tailwind CSS**.

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# production build
npm run build
npm start
```

## Project Structure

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

lib/
├── data.js              Services, home work, clients and stats content
├── locations.js         Location data (used by /locations and /locations/[slug])
├── portfolio.js         Portfolio items
└── site.js              Site-wide config (name, URLs, contact details)
```

## Editing Content

Most text and images are driven by data files, so you rarely need to touch page code:

| To change…                          | Edit                                   |
| ----------------------------------- | -------------------------------------- |
| Services, featured work, clients, stats on the home page | `lib/data.js`  |
| Portfolio items                     | `lib/portfolio.js`                     |
| Location pages                      | `lib/locations.js`                     |
| Site name, URLs, contact details    | `lib/site.js`                          |

## Promo Banner (10% Off Tapes)

The two crossing ticker tapes below the home page hero live in `components/CrossedTapes.js` and are rendered in `app/page.js`:

```jsx
</PageHero>

<CrossedTapes />
```

**Change the offer text**: edit the constants at the top of `CrossedTapes.js`:

```js
const MESSAGE = "10% OFF ON ALL SERVICES";
const SUB = "LET'S TALK";
```

**Adjust the look**:

- Tilt: `rotate-[3deg]` / `rotate-[-3deg]`
- Speed: `30s` in the `.tape-track` animation
- Colors: `bg-[#E4001B]` (brand red) and `bg-white`

**Remove the promo when the offer ends**: delete the `<CrossedTapes />` line and its import from `app/page.js`.

The animation is pure CSS and is disabled automatically for visitors who prefer reduced motion.

## Brand

- Primary red: `#E4001B`
- Background: near-black, with white text

## Deployment

The site can be deployed to [Vercel](https://vercel.com): push the repo, import it in Vercel, and it builds with the default Next.js settings.

## Scripts

| Command         | Description                    |
| --------------- | ------------------------------ |
| `npm run dev`   | Start development server       |
| `npm run build` | Create a production build      |
| `npm start`     | Run the production build       |
| `npm run lint`  | Lint the code (if configured)  |
