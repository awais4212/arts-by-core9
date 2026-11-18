"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

// Old links like /our-work?cat=logos still work: they jump to the new category pages.
const MAP = {
  logos: "/our-work/artworks#logos",
  covers: "/our-work/artworks#book-covers",
  banners: "/our-work/twitch#banners",
  twitch: "/our-work/twitch#panels",
  artworks: "/our-work/artworks",
  animations: "/our-work/animations",
  comics: "/our-work/comics",
  websites: "/our-work/websites",
  "video-editing": "/our-work/video-editing",
  "social-media": "/our-work/social-media",
};

export default function LegacyWorkRedirect() {
  const params = useSearchParams();
  const router = useRouter();
  const cat = params.get("cat");

  useEffect(() => {
    if (cat && MAP[cat]) router.replace(MAP[cat]);
  }, [cat, router]);

  return null;
}