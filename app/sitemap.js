import { SITE_URL } from "@/lib/site";
import { LOCATIONS } from "@/lib/locations";

// Update this date when you make significant content changes.
const LAST_UPDATED = "2026-11-17";

export default function sitemap() {
  const pages = ["", "/services", "/our-work", "/about", "/clients", "/products", "/contact", "/locations"];

  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: p === "" ? 1 : 0.8,
    })),
    ...LOCATIONS.map((l) => ({
      url: `${SITE_URL}/locations/${l.slug}`,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}