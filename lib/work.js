// lib/work.js
import { ITEMS } from "./portfolio";

const of = (category) => ITEMS.filter((i) => i.category === category);

export const WORK_CATEGORIES = [
  {
    slug: "artworks",
    title: "Artworks",
    blurb:
      "Logos, mascots, book covers and illustrated artworks by Arts by Core9, made for brands, creators and authors.",
    image: "/artworks.webp",
    subs: [
      { id: "logos", label: "Logos" },
      { id: "book-covers", label: "Book Covers" },
      { id: "illustrations", label: "Illustrations" },
    ],
    items: of("artworks"),
  },
  {
    slug: "animations",
    title: "Animations",
    blurb: "Animated logos, explainers and transitions that bring brands to life, by Arts by Core9.",
    image: "/animations.webp",
    subs: [],
    items: of("animations"),
  },
  {
    slug: "comics",
    title: "Comics",
    blurb: "Comic and graphic novel art, from story development to finished pages, by Arts by Core9.",
    image: "/comics.webp",
    subs: [],
    items: of("comics"),
  },
  {
    slug: "websites",
    title: "Websites",
    blurb: "Fast, responsive, SEO-friendly websites designed and built by Arts by Core9.",
    image: "/websites.webp",
    subs: [],
    items: of("websites"),
  },
  {
    slug: "twitch",
    title: "Twitch Stuff",
    blurb: "Twitch panels, overlays, stream banners and starting-soon screens by Arts by Core9.",
    image: "/twitch-stuff.webp",
    subs: [
      { id: "panels", label: "Panels" },
      { id: "overlays", label: "Overlays" },
      { id: "banners", label: "Banners & Screens" },
    ],
    items: of("twitch"),
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    blurb: "Clean, punchy video edits for YouTube, streams and social clips by Arts by Core9.",
    image: "/video-editing.webp",
    subs: [],
    items: of("video-editing"),
  },
  {
    slug: "social-media",
    title: "Social Media",
    blurb: "YouTube and social graphics, tags and headers that keep your brand consistent online.",
    image: "/images/portfolio/other/youtube-banner.webp",
    subs: [
      { id: "youtube", label: "YouTube" },
      { id: "tags", label: "Tags & Headers" },
    ],
    items: of("social-media"),
  },
  {
    slug: "more-designs",
    title: "More Designs",
    blurb: "A wider mix of graphics and design work from Arts by Core9.",
    image: "/images/portfolio/other/other-1.webp",
    subs: [],
    items: of("more-designs"),
  },
];

export const getWorkCategory = (slug) => WORK_CATEGORIES.find((c) => c.slug === slug);