import { SITE_URL } from "@/lib/site";
import { LOCATIONS } from "@/lib/locations";
import { WORK_CATEGORIES } from "@/lib/work";

export const dynamic = "force-static";

// Update this date when you make significant content changes.
const LAST_UPDATED = "2026-11-18";

export default function sitemap() {
  const pages = ["", "/services", "/our-work", "/about", "/clients", "/products", "/contact", "/locations"];

  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: p === "" ? 1 : 0.8,
    })),
    ...WORK_CATEGORIES.map((c) => ({
      url: `${SITE_URL}/our-work/${c.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    ...LOCATIONS.map((l) => ({
      url: `${SITE_URL}/locations/${l.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}