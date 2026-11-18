"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { REVIEWS } from "@/lib/testimonials";
import { Container, Eyebrow, Heading, Button } from "./ui";

const fade =
  "[mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]";

// Turns the white review screenshots into dark ones: white background -> black, dark text -> white.
// hue-rotate puts the colours (green stars) back to normal. Remove this class to go back to white cards.
const DARK = "[filter:invert(1)_hue-rotate(180deg)_contrast(1.08)]";

const ALL = REVIEWS.map((_, i) => i);
// Row 2 starts halfway through the list so the two rows never look identical
const ROW_ONE = ALL;
const ROW_TWO = [...ALL.slice(Math.floor(ALL.length / 2)), ...ALL.slice(0, Math.floor(ALL.length / 2))];

function Row({ order, reverse = false, speed, onOpen }) {
  return (
    <div className="reviews-row overflow-hidden">
      <div className={fade}>
        <div
          className={`reviews-track flex w-max items-center gap-5 py-3 ${reverse ? "reverse" : ""}`}
          style={{ "--speed": `${speed}s` }}
        >
          {/* Two copies of the row make the loop seamless */}
          {[0, 1].map((copy) =>
            order.map((i) => (
              <button
                key={`${copy}-${i}`}
                onClick={() => onOpen(i)}
                aria-hidden={copy === 1}
                tabIndex={copy === 1 ? -1 : 0}
                aria-label={`Open client review ${i + 1}`}
                className="group relative h-[200px] w-[310px] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-lg transition duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-[#E4001B] hover:shadow-[0_18px_40px_-14px_rgba(228,0,27,0.6)] focus-visible:border-[#E4001B] md:h-[225px] md:w-[370px]"
              >
                <Image
                  src={REVIEWS[i].src}
                  alt={REVIEWS[i].alt}
                  fill
                  sizes="370px"
                  draggable={false}
                  className={`object-contain ${DARK}`}
                />
                {/* Small "view" hint on hover */}
                <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs opacity-0 backdrop-blur transition duration-300 group-hover:opacity-100">
                  ⤢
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
    <section className="overflow-hidden border-t border-white/10 py-14 md:py-20">
      {/* Animation styles live here so no other file needs changing */}
      <style>{`
        @keyframes reviews-scroll { to { transform: translateX(-50%); } }
        .reviews-track { animation: reviews-scroll var(--speed, 60s) linear infinite; }
        .reviews-track.reverse { animation-direction: reverse; }
        .reviews-row:hover .reviews-track,
        .reviews-row:focus-within .reviews-track,
        .reviews-row:active .reviews-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .reviews-row { overflow-x: auto; }
          .reviews-track { animation: none; }
        }
      `}</style>

      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>REVIEWS</Eyebrow>
            <Heading>Loved by creators and brands</Heading>
            <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-white/60">
              Words from the people we have worked with. Hover to pause, click to read.
            </p>
          </div>
          <Button href="/contact">Start your project →</Button>
        </div>
      </Container>

      <div className="mt-10 space-y-2">
        <Row order={ROW_ONE} speed={75} onOpen={setOpenIndex} />
        <Row order={ROW_TWO} reverse speed={90} onOpen={setOpenIndex} />
      </div>

      {/* Full-size review */}
      {openIndex !== null && (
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
            <div className="overflow-hidden rounded-2xl border border-white/15 bg-black">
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