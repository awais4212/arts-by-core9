"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { REVIEWS } from "@/lib/testimonials";
import { Container, Heading, Button } from "./ui";

const fade =
  "[mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]";

// Turns the white review screenshots into dark ones: white background -> black, dark text -> white.
// hue-rotate puts the colours (green stars) back to normal. Remove this class to go back to white cards.
const DARK = "[filter:invert(1)_hue-rotate(180deg)_contrast(1.08)]";

const ALL = REVIEWS.map((_, i) => i);

// Repeat the list until one half of the loop is wide enough to fill big screens
const BASE = ALL.length
  ? Array.from({ length: Math.max(1, Math.ceil(8 / ALL.length)) }).flatMap(() => ALL)
  : [];

function Row({ onOpen }) {
  // Keep the pace calm no matter how many reviews there are
  const speed = Math.max(45, BASE.length * 7);

  return (
    <div className="reviews-row overflow-hidden">
      <div className={fade}>
        <div className="reviews-track flex w-max items-center gap-6 py-8" style={{ "--speed": `${speed}s` }}>
          {/* Two copies make the loop seamless */}
          {[0, 1].map((copy) =>
            BASE.map((i, k) => (
              <button
                key={`${copy}-${k}`}
                onClick={() => onOpen(i)}
                aria-hidden={copy === 1}
                tabIndex={copy === 1 ? -1 : 0}
                aria-label={`Open client review ${i + 1}`}
                className="review-card group relative h-[230px] w-[340px] shrink-0 overflow-hidden rounded-3xl border border-white/15 bg-black shadow-[0_20px_50px_-25px_rgba(0,0,0,0.9)] transition duration-500 hover:-translate-y-2 hover:scale-[1.04] hover:border-[#E4001B] hover:shadow-[0_25px_60px_-15px_rgba(228,0,27,0.65)] focus-visible:border-[#E4001B] md:h-[280px] md:w-[440px]"
              >
                <Image
                  src={REVIEWS[i].src}
                  alt={REVIEWS[i].alt}
                  fill
                  sizes="440px"
                  draggable={false}
                  className={`object-contain p-1 ${DARK}`}
                />

                {/* Red accent line on hover */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#E4001B] via-[#ff4d63] to-[#E4001B] transition duration-500 group-hover:scale-x-100" />

                {/* "Read" hint on hover */}
                <span className="pointer-events-none absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-[11px] font-medium text-white opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                  Read full review <span aria-hidden>⤢</span>
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [openIndex, setOpenIndex] = useState(null);
  const total = REVIEWS.length;

  // Keyboard controls + lock page scroll while the preview is open
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setOpenIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIndex, total]);

  return (
    <section className="relative overflow-hidden border-t border-white/10 py-16 md:py-24">
      {/* Animation styles live here so no other file needs changing */}
      <style>{`
        @keyframes reviews-scroll { to { transform: translateX(-50%); } }
        .reviews-track { animation: reviews-scroll var(--speed, 60s) linear infinite; }
        .reviews-row:hover .reviews-track,
        .reviews-row:focus-within .reviews-track,
        .reviews-row:active .reviews-track { animation-play-state: paused; }
        @keyframes reviews-glow {
          0%, 100% { opacity: .55; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: .9; transform: translate(-50%, -50%) scale(1.12); }
        }
        .reviews-glow { animation: reviews-glow 7s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .reviews-row { overflow-x: auto; }
          .reviews-track { animation: none; }
          .reviews-glow { animation: none; }
        }
      `}</style>

      {/* Red ambient glow behind the row */}
      <div
        aria-hidden
        className="reviews-glow pointer-events-none absolute left-1/2 top-[62%] h-[320px] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4001B]/25 blur-[120px]"
      />

      <Container className="relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {/* Bigger, bolder REVIEWS label */}
            <p className="text-base font-extrabold uppercase tracking-[0.25em] text-[#E4001B] md:text-xl">
              REVIEWS
            </p>
            <Heading>
              Loved by creators <span className="text-[#E4001B]">and brands</span>
            </Heading>
            <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-white/60">
              Real words from the people we have worked with. Hover to pause, click to read.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            {total > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-white/80 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-[#E4001B] shadow-[0_0_10px_2px_#E4001B]" />
                {total} verified client reviews
              </span>
            )}
            <Button href="/contact">Start your project →</Button>
          </div>
        </div>
      </Container>

      <div className="relative mt-8">
        <Row onOpen={setOpenIndex} />
      </div>

      {/* Full-size review */}
      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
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
            aria-label="Previous review"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex - 1 + total) % total);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:left-6"
          >
            ←
          </button>
          <button
            aria-label="Next review"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((openIndex + 1) % total);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 text-xl text-white hover:border-[#E4001B] hover:text-[#E4001B] md:right-6"
          >
            →
          </button>

          <div className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_80px_-20px_rgba(228,0,27,0.5)]">
              <Image
                src={REVIEWS[openIndex].src}
                alt={REVIEWS[openIndex].alt}
                width={1000}
                height={700}
                sizes="90vw"
                draggable={false}
                className={`max-h-[78vh] w-auto max-w-[88vw] object-contain ${DARK}`}
                priority
              />
            </div>
            <p className="mt-4 text-xs text-white/55">
              {openIndex + 1} / {total}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}