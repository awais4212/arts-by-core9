"use client";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import Watermark from "./Watermark";

const PAGE = 24;

// Image sizes are unknown, so scale to the column width and keep the real proportions.
function Pic({ item, sizes, className = "" }) {
  return (
    <Image
      src={item.src}
      alt={item.title}
      width={0}
      height={0}
      sizes={sizes}
      draggable={false}
      style={{ width: "100%", height: "auto" }}
      className={className}
    />
  );
}

const bgOf = (item) => (item.bg === "light" ? "#f1f1f1" : "#131316");

function ExternalOrInternal({ href, className, children }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

export default function WorkGallery({ items, subs = [], title }) {
  const [sub, setSub] = useState("all");
  const [limit, setLimit] = useState(PAGE);
  const [openIndex, setOpenIndex] = useState(null);
  const [lightBg, setLightBg] = useState(null); // null = use the item's own background

  // Only show filters that actually have images, with their counts
  const tabs = useMemo(
    () =>
      subs
        .map((s) => ({ ...s, count: items.filter((i) => i.sub === s.id).length }))
        .filter((s) => s.count > 0),
    [items, subs]
  );

  // Keep the filter in sync with the address, e.g. /our-work/artworks#logos (also on back/forward)
  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace("#", "");
      setSub(tabs.some((t) => t.id === hash) ? hash : "all");
      setLimit(PAGE);
      setOpenIndex(null);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [tabs]);

  const shown = useMemo(
    () => (sub === "all" ? items : items.filter((i) => i.sub === sub)),
    [items, sub]
  );
  const visible = shown.slice(0, limit);
  const current = openIndex !== null ? shown[openIndex] : null;

  const choose = (id) => {
    setSub(id);
    setLimit(PAGE);
    setOpenIndex(null);
    const url = window.location.pathname + window.location.search + (id === "all" ? "" : `#${id}`);
    window.history.replaceState(null, "", url);
  };

  const close = () => {
    setOpenIndex(null);
    setLightBg(null);
  };

  // Keyboard controls + lock page scroll while the preview is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpenIndex((i) => (i + 1) % shown.length);
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + shown.length) % shown.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIndex, shown.length]);

  const previewBg = current
    ? lightBg === null
      ? bgOf(current)
      : lightBg
      ? "#f1f1f1"
      : "#131316"
    : "#131316";

  return (
    <>
      {/* Sub-category pills */}
      {tabs.length > 0 && (
        <div className="flex flex-wrap gap-2.5">
          {[{ id: "all", label: "All", count: items.length }, ...tabs].map((s) => (
            <button
              key={s.id}
              onClick={() => choose(s.id)}
              aria-pressed={sub === s.id}
              className={`rounded-full border px-5 py-2 text-[13px] font-medium transition ${
                sub === s.id
                  ? "border-[#E4001B] bg-[#E4001B] text-white"
                  : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              }`}
            >
              {s.label} <span className="ml-1 text-[11px] opacity-60">{s.count}</span>
            </button>
          ))}
        </div>
      )}

      {/* Masonry grid: every image keeps its own proportions */}
      {visible.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-white/10 bg-[#131316] p-8 text-center text-sm text-white/60">
          Nothing here yet. New work is added regularly.
        </p>
      ) : (
        <div className={`columns-1 gap-5 sm:columns-2 lg:columns-3 ${tabs.length > 0 ? "mt-8" : ""}`}>
          {visible.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setOpenIndex(i)}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 text-left transition hover:border-white/30"
              style={{ background: bgOf(item) }}
            >
              <Pic
                item={item}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="transition duration-500 group-hover:scale-[1.03]"
              />
              {item.watermark !== false && <Watermark />}
              <div className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 transition md:opacity-0 md:group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">{item.title}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Load more */}
      {shown.length > limit && (
        <div className="mt-2 flex justify-center">
          <button
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white/80 transition hover:border-[#E4001B] hover:text-white"
          >
            Load more ({shown.length - limit} left)
          </button>
        </div>
      )}

      {/* Call to action under the grid */}
      <div className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-[#131316] p-6">
        <p className="text-sm text-white/70">
          Want something like this? Tell us about your {title.toLowerCase()} project.
        </p>
        <Link
          href="/contact"
          className="btn-shine ml-auto inline-flex items-center gap-2 rounded-full bg-[#E4001B] px-6 py-2.5 text-sm font-semibold transition hover:bg-[#c40017]"
        >
          Get a quote →
        </Link>
      </div>

      {/* Full-size preview */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={close}
        >
          <button
            aria-label="Close"
            onClick={close}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B]"
          >
            ✕
          </button>

          {/* Switch the card behind transparent artwork */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightBg(previewBg === "#f1f1f1" ? false : true);
            }}
            className="absolute left-5 top-5 h-11 rounded-full border border-white/20 px-4 text-xs text-white/80 hover:border-[#E4001B] hover:text-white"
          >
            {previewBg === "#f1f1f1" ? "Dark background" : "Light background"}
          </button>

          {shown.length > 1 && (
            <>
              <button
                aria-label="Previous"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenIndex((openIndex - 1 + shown.length) % shown.length);
                }}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:left-6"
              >
                ←
              </button>
              <button
                aria-label="Next"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenIndex((openIndex + 1) % shown.length);
                }}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:right-6"
              >
                →
              </button>
            </>
          )}

          <div className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="relative overflow-hidden rounded-2xl" style={{ background: previewBg }}>
              <Image
                src={current.src}
                alt={current.title}
                width={1600}
                height={1000}
                sizes="90vw"
                draggable={false}
                style={{ width: "auto", height: "auto" }}
                className="max-h-[78vh] max-w-[88vw] object-contain"
                priority
              />
              {current.watermark !== false && <Watermark />}
            </div>
            <p className="mt-4 text-base font-semibold">{current.title}</p>
            <p className="text-xs text-white/55">
              {openIndex + 1} / {shown.length}
            </p>
            {current.link && (
              <ExternalOrInternal
                href={current.link}
                className="mt-3 rounded-full bg-[#E4001B] px-5 py-2 text-xs font-semibold transition hover:bg-[#c40017]"
              >
                {current.linkLabel || "Visit"} →
              </ExternalOrInternal>
            )}
          </div>
        </div>
      )}
    </>
  );
}