"use client";

import { useState } from "react";
import Link from "next/link";

const GROUPS = [
  { id: "artworks", label: "Artworks", items: ["Character Design", "Digital Illustration", "Book Cover Design", "Logo & Branding", "Key Art & Posters", "Concept Art", "Fan Art & Commissions", "Custom Stickers & Merch Art"] },
  { id: "animations", label: "Animations", items: ["2D Character Animation", "Logo Animation", "Motion Graphics", "Animated Stream Alerts", "Explainer Animations", "Social Media Loops", "Intro & Outro Animations", "Storyboarding"] },
  { id: "comics", label: "Comics", items: ["Comic Page Layouts", "Line Art & Inking", "Coloring & Shading", "Lettering", "Webcomic Production", "Graphic Novel Art", "Comic Cover Art", "Character Sheets"] },
  { id: "websites", label: "Websites", items: ["Portfolio Websites", "Business Websites", "E-commerce Stores", "Landing Pages", "Website Redesign", "SEO-Friendly Builds", "Speed Optimization", "Maintenance & Support"] },
  { id: "uiux", label: "UI/UX", items: ["Website UI Design", "Mobile App UI Design", "User Flows & Journeys", "Wireframes & Prototypes", "Design Systems", "Responsive Layouts", "Landing Page Design", "Usability Reviews"] },
  { id: "twitch", label: "Twitch", items: ["Stream Overlays", "Webcam Frames", "Twitch Panels", "Animated Alerts", "Emotes & Badges", "Channel Banners", "Starting Soon Screens", "Full Stream Packages"] },
  { id: "video", label: "Video", items: ["YouTube Video Editing", "Short-Form Reels & Shorts", "Highlight Reels", "Color Correction", "Sound Design & Mixing", "Subtitles & Captions", "Thumbnails", "Promo & Trailer Edits"] },
  { id: "social", label: "Social Media", items: ["Post & Carousel Design", "Story Templates", "Profile & Cover Graphics", "Content Calendars", "Reels & Short Video", "Brand Style Kits", "Highlight Covers", "Ad Creatives"] },
];

export default function ServicePackageBuilder() {
  const [group, setGroup] = useState(GROUPS[0].id);
  const [picked, setPicked] = useState([]);
  const current = GROUPS.find((g) => g.id === group);

  const toggle = (item) =>
    setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]));

  const quoteHref = `/contact?services=${encodeURIComponent(picked.join(", "))}`;

  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      {/* Picker */}
      <div className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 sm:p-7">
        <div className="flex flex-wrap gap-2">
          {GROUPS.map((g) => {
            const count = g.items.filter((i) => picked.includes(i)).length;
            const on = g.id === group;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroup(g.id)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  on
                    ? "border-[#E4001B] bg-[#E4001B] text-white"
                    : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                }`}
              >
                {g.label}
                {count > 0 && (
                  <span className={`ml-2 rounded-full px-1.5 py-0.5 text-[10px] ${on ? "bg-white/25" : "bg-[#E4001B] text-white"}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <ul key={current.id} className="pkg-fade mt-6 grid gap-3 sm:grid-cols-2">
          {current.items.map((item) => {
            const on = picked.includes(item);
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => toggle(item)}
                  aria-pressed={on}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition ${
                    on
                      ? "border-[#E4001B] bg-[#E4001B]/10 text-white shadow-[0_10px_28px_-16px_rgba(228,0,27,0.9)]"
                      : "border-white/10 bg-white/[0.03] text-white/80 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border text-xs transition ${
                      on ? "border-[#E4001B] bg-[#E4001B] text-white" : "border-white/25 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                  {item}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Summary */}
      <aside className="h-fit rounded-2xl border border-white/10 bg-[#131316] p-6 lg:sticky lg:top-28">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Your package</h3>
          <span className="rounded-full bg-[#E4001B] px-3 py-1 text-xs font-semibold">
            {picked.length} selected
          </span>
        </div>

        {picked.length === 0 ? (
          <p className="mt-5 text-sm leading-relaxed text-white/55">
            Pick the services you need from the left. They will appear here and go straight to
            our team with your quote request.
          </p>
        ) : (
          <ul className="mt-5 max-h-64 space-y-2 overflow-y-auto pr-1">
            {picked.map((item) => (
              <li key={item} className="flex items-center justify-between gap-3 rounded-lg bg-white/[0.04] px-3 py-2 text-sm">
                <span className="text-white/85">{item}</span>
                <button
                  type="button"
                  onClick={() => toggle(item)}
                  aria-label={`Remove ${item}`}
                  className="text-white/40 transition hover:text-[#E4001B]"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            href={quoteHref}
            aria-disabled={picked.length === 0}
            className={`rounded-full px-6 py-3 text-sm font-semibold transition ${
              picked.length === 0
                ? "pointer-events-none bg-white/10 text-white/40"
                : "bg-[#E4001B] text-white hover:bg-[#c40017]"
            }`}
          >
            Get a quote →
          </Link>
          {picked.length > 0 && (
            <button type="button" onClick={() => setPicked([])} className="text-xs text-white/50 transition hover:text-white">
              Clear all
            </button>
          )}
        </div>
      </aside>

      <style>{`
        .pkg-fade { animation: pkg-fade .3s ease; }
        @keyframes pkg-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .pkg-fade { animation: none; } }
      `}</style>
    </div>
  );
}