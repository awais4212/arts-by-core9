"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Section, Eyebrow, Heading } from "@/components/ui";

const SERVICES = [
  {
    id: "artworks",
    tab: "Artworks",
    title: "Artwork & Illustration Services",
    text: "Illustrations, characters and key art that give your story, brand or game a look nobody else has. From first sketch to final render, we handle the whole process.",
    text2: "Every piece is made to fit your style and your audience, and delivered in the formats you need for print and digital.",
    href: "/our-work/artworks",
    items: [
      "Character Design",
      "Digital Illustration",
      "Book Cover Design",
      "Logo & Branding",
      "Key Art & Posters",
      "Concept Art",
      "Fan Art & Commissions",
      "Custom Stickers & Merch Art",
    ],
  },
  {
    id: "animations",
    tab: "Animations",
    title: "Animation & Motion Services",
    text: "Motion that brings ideas to life. We animate characters, logos and scenes so your content stands out and keeps people watching.",
    text2: "From short loops to full animated sequences, we plan, design and animate every frame.",
    href: "/our-work/animations",
    items: [
      "2D Character Animation",
      "Logo Animation",
      "Motion Graphics",
      "Animated Stream Alerts",
      "Explainer Animations",
      "Social Media Loops",
      "Intro & Outro Animations",
      "Storyboarding",
    ],
  },
  {
    id: "comics",
    tab: "Comics",
    title: "Comic & Graphic Novel Services",
    text: "Stories told panel by panel. We turn your script or idea into polished comics, from layout to final colors.",
    text2: "Whether it's a short strip or a full graphic novel, we keep the art and pacing consistent from page to page.",
    href: "/our-work/comics",
    items: [
      "Comic Page Layouts",
      "Line Art & Inking",
      "Coloring & Shading",
      "Lettering",
      "Webcomic Production",
      "Graphic Novel Art",
      "Comic Cover Art",
      "Character Sheets",
    ],
  },
  {
    id: "websites",
    tab: "Websites Design",
    title: "Website Design",
    text: "Sites that look as good as they work. We design and build fast, responsive websites that fit your brand and turn visitors into customers.",
    text2: "From portfolios to online stores, we take care of design, development and launch.",
    href: "/our-work/websites",
    items: [
      "Portfolio Websites",
      "Business Websites",
      "E-commerce Stores",
      "Landing Pages",
      "Website Redesign",
      "SEO-Friendly Builds",
      "Speed & Performance Optimization",
      "Maintenance & Support",
    ],
  },
  {
    id: "uiux",
    tab: "UI/UX",
    title: "UI/UX Design Services",
    text: "We design how your website or app looks and how people use it. Clear layouts, smooth navigation and a polished interface make visitors stay, click and come back.",
    text2: "Every screen is planned around your users and your brand, and handed over as clean, developer-ready designs.",
    href: "/our-work/websites",
    items: [
      "Website UI Design",
      "Mobile App UI Design",
      "User Flows & Journeys",
      "Wireframes & Prototypes",
      "Design Systems & Style Guides",
      "Responsive Layouts",
      "Landing Page Design",
      "Usability Reviews & Redesign",
    ],
  },
  {
    id: "twitch",
    tab: "Twitch Stuff",
    title: "Twitch & Streaming Assets",
    text: "Panels, overlays and alerts that make your channel look professional from day one. Everything matches, so your stream feels like a brand.",
    text2: "We design full packages or single pieces, ready to upload to Twitch, YouTube and more.",
    href: "/our-work/twitch",
    items: [
      "Stream Overlays",
      "Webcam Frames",
      "Twitch Panels",
      "Animated Alerts",
      "Emotes & Badges",
      "Channel Banners",
      "Starting Soon Screens",
      "Full Stream Packages",
    ],
  },
  {
    id: "video",
    tab: "Video Editing",
    title: "Video Editing Services",
    text: "Edits that keep people watching. We cut, pace and polish your footage so every video feels sharp and holds attention.",
    text2: "Perfect for YouTubers, streamers and brands that want consistent, high-quality content.",
    href: "/our-work",
    items: [
      "YouTube Video Editing",
      "Short-Form Reels & Shorts",
      "Highlight Reels",
      "Color Correction",
      "Sound Design & Mixing",
      "Subtitles & Captions",
      "Thumbnails",
      "Promo & Trailer Edits",
    ],
  },
  {
    id: "social",
    tab: "Social Media",
    title: "Social Media Content",
    text: "Content that stops the scroll. We create posts, stories and graphics that keep your feed consistent and on brand.",
    text2: "We design to fit each platform, so everything looks right wherever your audience sees it.",
    href: "/our-work",
    items: [
      "Post & Carousel Design",
      "Story Templates",
      "Profile & Cover Graphics",
      "Content Calendars",
      "Reels & Short Video",
      "Brand Style Kits",
      "Highlight Covers",
      "Ad Creatives",
    ],
  },
];

// Loose match so "comics", "Comics" and "websites design" all find their tab
const norm = (v) => (v || "").toLowerCase().replace(/[^a-z]/g, "");
const findTab = (value) => {
  const n = norm(value);
  if (!n) return null;
  return SERVICES.find((s) => norm(s.id) === n || norm(s.tab) === n) || null;
};

export default function ServiceTabs() {
  const params = useSearchParams();
  const urlTab = params.get("tab");

  const [active, setActive] = useState(SERVICES[0].id);
  const boxRef = useRef(null);
  const current = SERVICES.find((s) => s.id === active) || SERVICES[0];

  // Select the tab from the link, then scroll to the box.
  // Reads both Next's params and the real browser address, so it works either way.
  useEffect(() => {
    const fromBrowser = new URLSearchParams(window.location.search).get("tab");
    const match = findTab(urlTab) || findTab(fromBrowser);
    if (!match) return;
    setActive(match.id);
    const t = setTimeout(() => {
      boxRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => clearTimeout(t);
  }, [urlTab]);

  return (
    <Section>
      <div ref={boxRef} id="explore" className="scroll-mt-28">
        <div className="text-center">
          <Eyebrow>OUR SERVICES</Eyebrow>
          <Heading>Explore What We Create</Heading>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/60">
            Choose what you need and explore how we can bring your idea to life.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0b] lg:grid lg:grid-cols-[320px_1fr]">
          {/* Tabs */}
          <div
            role="tablist"
            aria-orientation="vertical"
            className="flex gap-2 overflow-x-auto border-b border-white/10 bg-[#141414] p-3 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-b-0 lg:border-r lg:p-0"
          >
            {SERVICES.map((s) => {
              const on = s.id === active;
              return (
                <button
                  key={s.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(s.id)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-5 py-3 text-left text-sm font-semibold transition-colors lg:rounded-none lg:px-7 lg:py-6 ${
                    on
                      ? "bg-[#E4001B] text-white"
                      : "text-white/80 hover:bg-white/5 hover:text-white lg:border-t lg:border-white/10 lg:first:border-t-0"
                  }`}
                >
                  {s.tab}
                </button>
              );
            })}
          </div>

          {/* Panel */}
          <div key={current.id} role="tabpanel" className="services-panel p-6 sm:p-10 lg:p-12">
            <p className="text-lg text-white/50">{current.tab}</p>
            <h3 className="mt-1 text-3xl font-bold leading-tight sm:text-4xl">{current.title}</h3>

            <p className="mt-6 text-sm leading-relaxed text-white/65">{current.text}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/65">{current.text2}</p>

            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {current.items.map((item) => (
                <li key={item} className="border-b border-white/15">
                  <Link
                    href={current.href}
                    className="group flex items-center justify-between py-3.5 text-sm text-white/90 transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 bg-[#E4001B]" />
                      {item}
                    </span>
                    <span className="text-[#E4001B] transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="rounded-md bg-[#E4001B] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#ff1a35]"
              >
                Get a Quote →
              </Link>
              <Link
                href={current.href}
                className="text-sm font-semibold text-white transition hover:text-[#E4001B]"
              >
                View Our Work →
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .services-panel { animation: services-fade 0.35s ease; }
        @keyframes services-fade {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .services-panel { animation: none; }
        }
      `}</style>
    </Section>
  );
}