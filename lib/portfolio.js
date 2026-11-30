// lib/portfolio.js
// Every image in public/images/portfolio, sorted into a category (work page slug) and sub-filter.
// To move an image, change its category/sub below. To rename one, add it to TITLES.
const BASE = "/images/portfolio";

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const p2 = (n) => String(n).padStart(2, "0");

// Build file names like logos_1.webp from numbers
const files = (prefix, nums, ext = "webp", pad = false) =>
  nums.map((n) => `${prefix}${pad ? p2(n) : n}.${ext}`);

// Optional nicer names, keyed by "folder/file-name-without-extension"
export const TITLES = {
  "websites/portfolio": "Portfolio Website",
  "websites/e-commerce": "E-commerce Website",
  "websites/restaurent": "Restaurant Website",
  // "logos/logos_1": "Last Frontier Toys",
};

// Transparent logos with dark artwork: list their ids here so they sit on a light card
export const LIGHT_BG = new Set([
  // "logos/logos_11",
]);

// dir = folder inside public/images/portfolio, file = full file name WITH extension
const make = (dir, file, category, sub, label) => {
  const name = file.replace(/\.[^.]+$/, "");
  const id = `${dir}/${name}`;
  return {
    id,
    category,
    sub,
    title: TITLES[id] ?? label,
    src: `${BASE}/${dir}/${file}`,
    bg: LIGHT_BG.has(id) ? "light" : "dark",
  };
};

const batch = (dir, list, category, sub, label) =>
  list.map((file, i) => make(dir, file, category, sub, `${label} ${p2(i + 1)}`));

export const ITEMS = [
  // ---------- Artworks ----------
  ...batch("logos", files("logos_", range(1, 30)), "artworks", "logos", "Logo"),
  ...batch("covers", files("covers-", range(1, 14), "webp", true), "artworks", "book-covers", "Book cover"),
  ...batch(
    "artwork",
    files("artwork-", [6, ...range(10, 29), 32, 34, 35]),
    "artworks",
    "illustrations",
    "Illustration"
  ),

  // ---------- Animations ----------
  ...batch("animations", ["animation-1.webp", "animation-2.webp", "animation-3.webp"], "animations", undefined, "Animation"),

  // ---------- Comics ----------
  ...batch("comics", files("comics-", [1, 2, 3], "webp"), "comics", undefined, "Comic"),

  // ---------- Websites ----------
  ...batch("websites", ["portfolio.webp", "e-commerce.jpg", "restaurent.jpeg"], "websites", undefined, "Website"),

  // ---------- Twitch Stuff ----------
  ...batch("twitch", files("twitch-", range(1, 31), "webp", true), "twitch", "panels", "Twitch panel"),
  ...batch("overlays", files("overlay-", range(1, 3), "webp", true), "twitch", "overlays", "Overlay"),
  make("other", "webcam-overlay.webp", "twitch", "overlays", "Webcam overlay"),
  ...batch("banners", files("banners-", range(1, 18), "webp", true), "twitch", "banners", "Banner"),

  // ---------- Video Editing ----------
  ...batch("video", ["video-editing.webp", "video-editing-2.jpg"], "video-editing", undefined, "Video edit"),

  // ---------- Social Media ----------
  make("other", "youtube.webp", "social-media", "youtube", "YouTube graphic"),
  make("other", "youtube-banner.webp", "social-media", "youtube", "YouTube banner"),
  make("other", "youtube-tag.webp", "social-media", "youtube", "YouTube tag"),
  make("other", "tags-06.webp", "social-media", "tags", "Tag 06"),
  make("other", "tags-07.webp", "social-media", "tags", "Tag 07"),
  make("other", "tags-08.webp", "social-media", "tags", "Tag 08"),
  make("other", "twitter-tag.webp", "social-media", "tags", "Twitter tag"),
  make("other", "twitch.webp", "social-media", "tags", "Twitch graphic"),

  // ---------- More Designs ----------
  ...batch("other", files("other-", range(1, 23)), "more-designs", undefined, "Design"),
];

// ---------- Backwards compatibility ----------
// app/about, app/locations/[slug] and app/products still import PORTFOLIO and CATEGORIES.
const legacy = (category, sub, newCategory, w, h) =>
  ITEMS.filter((i) => i.category === category && i.sub === sub).map((i) => ({
    ...i,
    category: newCategory,
    w,
    h,
  }));

export const PORTFOLIO = [
  ...legacy("artworks", "logos", "logos", 1000, 1000),
  ...legacy("twitch", "banners", "banners", 1800, 720),
  ...legacy("twitch", "panels", "twitch", 1400, 990),
  ...legacy("artworks", "book-covers", "covers", 800, 1200),
];

export const CATEGORIES = [
  {
    id: "logos",
    label: "Logo Design",
    title: "Logos that people remember.",
    desc: "Mascot, emblem and wordmark logos built for gamers, streamers, local businesses and brands that want a strong first impression.",
    includes: ["Mascot & esports logos", "Emblem and badge designs", "Wordmarks and brand marks", "Full file pack for web and print"],
    preview: [0, 1, 3, 8],
    previewGrid: "grid-cols-2",
    cellRatio: "aspect-square",
  },
  {
    id: "banners",
    label: "Banners",
    title: "Banners and screens that set the scene.",
    desc: "Channel banners, header artwork and stream screens that match your logo and look the same on every platform.",
    includes: ["YouTube and Twitch banners", "Starting soon and offline screens", "Social media headers", "Sized for each platform"],
    preview: [2, 3],
    previewGrid: "grid-cols-1",
    cellRatio: "aspect-[16/8]",
  },
  {
    id: "twitch",
    label: "Twitch Panels",
    title: "Twitch panels that look professional.",
    desc: "Custom panel sets for your channel page so viewers can find your schedule, rules, socials and donations at a glance.",
    includes: ["About, schedule and rules panels", "Socials, donate and Discord panels", "Custom characters and icons", "Matched to your channel theme"],
    preview: [0, 1],
    previewGrid: "grid-cols-2",
    cellRatio: "aspect-[4/3]",
  },
  {
    id: "covers",
    label: "Book Covers",
    title: "Covers that earn a second look.",
    desc: "Book covers for fiction, fantasy, thrillers and children's books, designed to stand out in a store and match the story inside.",
    includes: ["Ebook and print covers", "Full wrap covers with spine", "Series branding", "Marketing and promo graphics"],
    preview: [3, 4, 5],
    previewGrid: "grid-cols-3",
    cellRatio: "aspect-[2/3]",
  },
];