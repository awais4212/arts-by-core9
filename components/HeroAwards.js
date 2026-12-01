"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";

// Hero award badges. Files live in /public/images/awards/
// `zoom` enlarges a badge inside its tile (use it when the image has empty space around it).
// Raise or lower the number to taste: 1 = normal, 1.5 = 50% bigger.
const AWARDS = [
  { src: "/images/awards/clutch.webp", alt: "Clutch award badge", zoom: 1.5 },
  { src: "/images/awards/inc5000.webp", alt: "Inc. 5000 award badge", zoom: 1.5 },
  { src: "/images/awards/goodfirms.webp", alt: "GoodFirms award badge", zoom: 1 },
  { src: "/images/awards/techreviewer.webp", alt: "DesignRush award badge", zoom: 1 },
  { src: "/images/awards/designrush.webp", alt: "Top Graphic Design Companies badge", zoom: 1 },
];

/* ------------------------------------------------------------------ */
/* Desktop: one row of badges, bottom-right of the hero                */
/* ------------------------------------------------------------------ */
const ROW_CSS = `
/* Entrance: badges rise in one after another */
.ha-in{
  opacity:0;
  animation:ha-in .7s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:calc(var(--i) * 70ms + 500ms);
}
@keyframes ha-in{
  from{opacity:0;transform:translateY(12px) scale(.94)}
  to{opacity:1;transform:none}
}

/* Idle: very gentle float (separate "translate" property so hover can use transform) */
.ha-tile{
  position:relative;
  overflow:hidden;
  animation:ha-float 6s ease-in-out infinite;
  animation-delay:calc(var(--i) * -0.7s);
  transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease;
}
@keyframes ha-float{
  0%,100%{translate:0 0}
  50%{translate:0 -3px}
}
.ha-tile:hover{
  transform:translateY(-3px) scale(1.08);
  border-color:#E4001B;
  box-shadow:0 12px 28px rgba(228,0,27,.5);
}

/* Soft red shine that sweeps across each badge */
.ha-tile::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background:linear-gradient(115deg,transparent 35%,rgba(228,0,27,.22) 50%,transparent 65%);
  transform:translateX(-130%);
  animation:ha-shine 6s ease-in-out infinite;
  animation-delay:calc(var(--i) * .5s + 1.5s);
}
@keyframes ha-shine{
  0%,55%{transform:translateX(-130%)}
  85%,100%{transform:translateX(130%)}
}

@media (prefers-reduced-motion:reduce){
  .ha-tile,.ha-tile::after,.ha-in{animation:none}
  .ha-in{opacity:1}
}
`;

export function HeroAwardsPanel() {
  return (
    <aside aria-label="Awards and recognition">
      <style>{ROW_CSS}</style>

      {/* Heading */}
      <div className="mb-4 flex items-center justify-center gap-4">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E4001B] sm:w-16" />
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/70">
          Awards &amp; Recognition
        </p>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E4001B] sm:w-16" />
      </div>

      {/* Badge row (no background panel) */}
      <ul className="flex items-center gap-3 xl:gap-4">
        {AWARDS.map((a, i) => (
          <li key={a.src} className="ha-in" style={{ "--i": i }}>
            <div
              className="ha-tile flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-white p-2 shadow-[0_8px_22px_rgba(0,0,0,0.45)] xl:h-24 xl:w-24 xl:p-2.5"
              style={{ "--i": i }}
            >
              <Image
                src={a.src}
                alt={a.alt}
                width={160}
                height={160}
                sizes="96px"
                className="h-full w-full object-contain"
                style={{ transform: `scale(${a.zoom || 1})` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile / tablet: swipeable strip that also auto-scrolls on its own  */
/* ------------------------------------------------------------------ */
const STRIP_CSS = `
.hs-scroller{
  scrollbar-width:none;
  -ms-overflow-style:none;
  overscroll-behavior-x:contain;
  -webkit-overflow-scrolling:touch;
  -webkit-mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent);
  mask-image:linear-gradient(to right,transparent,#000 8%,#000 92%,transparent);
}
.hs-scroller::-webkit-scrollbar{display:none}
`;

const AUTO_SPEED = 28; // px per second
const RESUME_AFTER = 1600; // ms after the finger lifts

export function HeroAwardsStrip() {
  const scroller = useRef(null);
  // 4 identical copies: we keep scrollLeft inside the 2nd copy so it can loop both ways
  const row = [...AWARDS, ...AWARDS, ...AWARDS, ...AWARDS];

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let pos = 0;
    let inited = false;
    let touching = false;
    let visible = true;
    let resumeTimer = 0;

    const unit = () => el.scrollWidth / 4; // width of one copy

    // Keep scrollLeft inside [unit, 2*unit): every copy looks the same, so this is seamless
    const wrap = () => {
      const u = unit();
      if (!u) return;
      if (el.scrollLeft >= u * 2) el.scrollLeft -= u;
      else if (el.scrollLeft < u) el.scrollLeft += u;
    };

    const hold = () => {
      touching = true;
      clearTimeout(resumeTimer);
    };
    const release = () => {
      clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        touching = false;
        pos = el.scrollLeft;
      }, RESUME_AFTER);
    };
    const onScroll = () => {
      if (touching) wrap();
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      const u = unit();
      if (!u || !visible) return;
      if (!inited) {
        pos = u;
        el.scrollLeft = pos;
        inited = true;
        return;
      }
      if (touching || reduce) return;
      pos += AUTO_SPEED * dt;
      if (pos >= u * 2) pos -= u;
      el.scrollLeft = pos;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0 }
    );
    io.observe(el);

    el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("touchend", release, { passive: true });
    el.addEventListener("touchcancel", release, { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      io.disconnect();
      el.removeEventListener("touchstart", hold);
      el.removeEventListener("touchend", release);
      el.removeEventListener("touchcancel", release);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      role="group"
      aria-label="Awards and recognition"
      className="mt-9 w-full min-w-0 max-w-full lg:hidden"
    >
      <style>{STRIP_CSS}</style>

      {/* Heading */}
      <div className="mb-3 flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E4001B]" />
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/70">
          Awards &amp; Recognition
        </p>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#E4001B]" />
      </div>

      <div
        ref={scroller}
        className="hs-scroller w-full max-w-full overflow-x-auto overflow-y-hidden py-1"
      >
        <ul className="flex w-max">
          {row.map((a, i) => {
            const dup = i >= AWARDS.length;
            return (
              <li key={`${i}-${a.src}`} aria-hidden={dup || undefined} className="shrink-0 pr-3">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white p-2 shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition duration-150 active:scale-95 active:border-[#E4001B] sm:h-24 sm:w-24">
                  <Image
                    src={a.src}
                    alt={dup ? "" : a.alt}
                    width={160}
                    height={160}
                    sizes="96px"
                    draggable={false}
                    className="h-full w-full object-contain"
                    style={{ transform: `scale(${a.zoom || 1})` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}