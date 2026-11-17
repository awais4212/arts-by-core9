"use client";
import { useState } from "react";

// Hides itself if the file is missing, so the dark placeholder behind it shows instead.
// fit: "cover" fills the box (crops), "contain" shows the whole image.
// bright: a Tailwind brightness class (change it to make images lighter or darker).
export default function SafeImage({
  src,
  alt = "",
  className = "",
  fit = "cover",
  bright = "brightness-110",
}) {
  const [ok, setOk] = useState(true);
  if (!src || !ok) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => setOk(false)}
      className={`absolute inset-0 h-full w-full ${
        fit === "contain" ? "object-contain" : "object-cover"
      } ${bright} ${className}`}
    />
  );
}