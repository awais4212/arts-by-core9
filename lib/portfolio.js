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
  ...batch("animations", ["animation-1.jpg", "animation-2.jpg", "animations-3.jpg"], "animations", undefined, "Animation"),

  // ---------- Comics ----------
  ...batch("comics", files("comics-", [1, 2, 3], "jpg"), "comics", undefined, "Comic"),

  // ---------- Websites ----------
  ...batch(
    "websites",
    ["portfolio.webp", "e-commerce.jpg", "restaurent.jpeg"],
    "websites",
    undefined,
    "Website"
  ),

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