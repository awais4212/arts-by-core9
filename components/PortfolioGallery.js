"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { CATEGORIES, PORTFOLIO } from "@/lib/portfolio";

const labelOf = (id) => CATEGORIES.find((c) => c.id === id)?.label ?? "";

export default function PortfolioGallery({ initial = "all" }) {
  const [active, setActive] = useState(initial);
  const [openIndex, setOpenIndex] = useState(null);

  const items = active === "all" ? PORTFOLIO : PORTFOLIO.filter((i) => i.category === active);
  const current = openIndex !== null ? items[openIndex] : null;

  const tabs = [
    { id: "all", label: "All", count: PORTFOLIO.length },
    ...CATEGORIES.map((c) => ({
      id: c.id,
      label: c.label,
      count: PORTFOLIO.filter((i) => i.category === c.id).length,
    })),
  ];

  // Keyboard controls + lock page scroll while the preview is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i + 1) % items.length);
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIndex, items.length]);

  const choose = (id) => {
    setActive(id);
    setOpenIndex(null);
  };

  return (
    <>
      {/* Category tabs */}
      <div className="flex flex-wrap gap-3">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => choose(t.id)}
            className={`rounded-full border px-5 py-2.5 text-sm font-medium transition ${
              active === t.id
                ? "border-[#E4001B] bg-[#E4001B] text-white"
                : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            {t.label} <span className="ml-1 text-xs opacity-60">{t.count}</span>
          </button>
        ))}
      </div>

      {/* Masonry grid: every image keeps its own proportions, so nothing is cropped */}
      <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setOpenIndex(i)}
            className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 text-left transition hover:border-white/30"
            style={{ background: item.bg === "light" ? "#f1f1f1" : "#131316" }}
          >
            <Image
              src={item.src}
              alt={item.title}
              width={item.w}
              height={item.h}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="h-auto w-full transition duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-12 transition md:opacity-0 md:group-hover:opacity-100">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="text-[11px] text-white/65">{labelOf(item.category)}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Full-size preview */}
      {current && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setOpenIndex(null)}
        >
          <button
            aria-label="Close"
            onClick={() => setOpenIndex(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B]"
          >
            ✕
          </button>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex - 1 + items.length) % items.length);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:left-6"
          >
            ←
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex + 1) % items.length);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:right-6"
          >
            →
          </button>

          <div className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div
              className="overflow-hidden rounded-2xl"
              style={{ background: current.bg === "light" ? "#f1f1f1" : "#131316" }}
            >
              <Image
                src={current.src}
                alt={current.title}
                width={current.w}
                height={current.h}
                sizes="90vw"
                className="max-h-[78vh] w-auto max-w-[88vw] object-contain"
                priority
              />
            </div>
            <p className="mt-4 text-base font-semibold">{current.title}</p>
            <p className="text-xs text-white/55">{labelOf(current.category)}</p>
          </div>
        </div>
      )}
    </>
  );
}