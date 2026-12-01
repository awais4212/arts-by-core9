"use client";
import { useEffect, useRef } from "react";

const FX_CSS = `
/* Glow that follows the finger / mouse */
.hero-spot{
  opacity:0;
  transition:opacity .6s ease;
  mix-blend-mode:screen;
  background:radial-gradient(
    circle 230px at var(--mx,50%) var(--my,40%),
    rgba(228,0,27,.4),
    rgba(228,0,27,.12) 45%,
    transparent 72%
  );
}
.hero-fx[data-active] .hero-spot{opacity:1}

/* Tap ripple */
.hero-ripple{
  position:absolute;
  width:20px;
  height:20px;
  margin:-10px 0 0 -10px;
  border-radius:9999px;
  border:1.5px solid rgba(255,90,110,.95);
  box-shadow:0 0 24px rgba(228,0,27,.7),inset 0 0 14px rgba(228,0,27,.5);
  animation:heroRipple .9s cubic-bezier(.2,.7,.2,1) forwards;
}
@keyframes heroRipple{
  from{opacity:.95;transform:scale(1)}
  to{opacity:0;transform:scale(13)}
}

@media (prefers-reduced-motion:reduce){
  .hero-ripple{display:none}
}
`;

/**
 * Interactive layer for the hero. Render it as a direct child of the hero <section>
 * (the section must be `relative`). It:
 *  - shows a red glow that follows the finger / mouse
 *  - fires a ripple on every tap
 *  - writes --hero-p (0 to 1) on the section while scrolling, used for the parallax
 */
export default function HeroFX() {
  const layer = useRef(null);
  const rippleBox = useRef(null);

  useEffect(() => {
    const el = layer.current;
    const box = rippleBox.current;
    const hero = el?.parentElement;
    if (!el || !box || !hero) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fadeTimer = 0;
    let raf = 0;

    const setSpot = (e) => {
      const r = hero.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    const show = () => {
      clearTimeout(fadeTimer);
      el.dataset.active = "1";
    };
    const hide = (delay) => {
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        delete el.dataset.active;
      }, delay);
    };

    const ripple = (e) => {
      if (reduce || box.childElementCount > 6) return;
      const r = hero.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "hero-ripple";
      s.style.left = `${e.clientX - r.left}px`;
      s.style.top = `${e.clientY - r.top}px`;
      s.addEventListener("animationend", () => s.remove());
      box.appendChild(s);
    };

    const onDown = (e) => {
      setSpot(e);
      show();
      ripple(e);
    };
    const onMove = (e) => {
      setSpot(e);
      show();
    };
    const onUp = () => hide(700);
    const onLeave = () => hide(0);

    hero.addEventListener("pointerdown", onDown);
    hero.addEventListener("pointermove", onMove);
    hero.addEventListener("pointerup", onUp);
    hero.addEventListener("pointercancel", onUp);
    hero.addEventListener("pointerleave", onLeave);

    // Scroll progress for the parallax (0 at top, 1 when the hero has scrolled away)
    const update = () => {
      raf = 0;
      const h = hero.offsetHeight || 1;
      const p = Math.min(Math.max(window.scrollY / h, 0), 1);
      hero.style.setProperty("--hero-p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      update();
    }

    return () => {
      hero.removeEventListener("pointerdown", onDown);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerup", onUp);
      hero.removeEventListener("pointercancel", onUp);
      hero.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      clearTimeout(fadeTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={layer}
      aria-hidden
      className="hero-fx pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {/* Slow floating glows (phones and tablets) */}
      <div className="glow-float absolute -right-24 top-[18%] h-72 w-72 rounded-full bg-[#E4001B]/30 blur-[90px] lg:hidden" />
      <div className="glow-float-delay absolute -left-28 bottom-[22%] h-64 w-64 rounded-full bg-[#ff3b52]/20 blur-[90px] lg:hidden" />

      <div className="hero-spot absolute inset-0" />
      <div ref={rippleBox} className="absolute inset-0" />
      <style>{FX_CSS}</style>
    </div>
  );
}