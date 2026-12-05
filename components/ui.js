import Link from "next/link";
import SafeImage from "./SafeImage";
import { HeroAwardsPanel, HeroAwardsStrip } from "./HeroAwards";
import HeroFX from "./HeroFX";

export const RED = "#E4001B";

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function Section({ children, className = "" }) {
  return (
    <section className="border-t border-white/10">
      <Container className={`py-14 md:py-20 ${className}`}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }) {
  return (
    <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#E4001B]">
      {children}
    </p>
  );
}

// Home hero eyebrow: glowing pill badge with a star icon, shine sweep and fading underline
function HeroEyebrow({ children }) {
  return (
    <div className="mb-7 max-w-full">
      <div className="eyebrow-badge relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full border border-[#E4001B]/50 bg-[#E4001B]/10 py-2 pl-2 pr-5 shadow-[0_0_28px_-6px_rgba(228,0,27,0.7)] backdrop-blur-md">
        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#E4001B] text-white shadow-[0_0_12px_rgba(228,0,27,0.9)]">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
            <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
          </svg>
        </span>
        <span className="min-w-0 text-[11px] font-semibold uppercase tracking-[0.2em] text-white sm:text-xs sm:tracking-[0.28em]">
          {children}
        </span>
      </div>
      <span
        aria-hidden
        className="mt-3 block h-px w-full max-w-[260px] bg-gradient-to-r from-[#E4001B] via-[#E4001B]/40 to-transparent shadow-[0_0_10px_rgba(228,0,27,0.6)]"
      />
    </div>
  );
}

export function Heading({ children, className = "" }) {
  return (
    <h2 className={`text-3xl font-semibold leading-tight tracking-tight md:text-[40px] ${className}`}>
      {children}
    </h2>
  );
}

export function Button({ href, children, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition";
  const styles =
    variant === "primary"
      ? "bg-[#E4001B] text-white hover:bg-[#c40017]"
      : "border border-white/15 bg-transparent text-white hover:border-white/40";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function CoreBadge() {
  return (
    <div className="mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center rounded-full bg-[#E4001B] p-[12%]">
      <div className="flex h-full w-full items-center justify-center rounded-full border-[3px] border-white bg-[#050507]">
        <div className="flex h-[36%] w-[86%] items-center justify-center rounded-[30px] bg-[#1d1d21]">
          <span className="rounded-[26px] border border-white/10 bg-[#0d0d0f] px-6 py-7 text-xl font-semibold tracking-wide">
            CORE9
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero background: poster image + looping silk video.                 */
/* Files live in /public/images: hero-silk.jpg, hero-silk.mp4          */
/* ------------------------------------------------------------------ */
const HERO_POSTER = "/images/hero-silk.jpg";
const HERO_VIDEO = "/images/hero-silk.mp4";

/*
  Mobile tuning knobs (in HERO_CSS below):
  - --hero-focus : which part of the video is shown on phones ("72% 50%" = x y).
                   Raise x to move toward the right edge, lower it to move left.
  - brightness / saturate in the max-width:1023.98px block: raise for a brighter video.
  - .hero-blackred : black layer on phones/tablets. Raise the alpha numbers
                   (.92 / .65 / .15) for more black, lower them for more red.
*/
const HERO_CSS = `
/* Full-screen hero (dvh = real visible height on phones, vh as fallback) */
.hero-full{min-height:100vh;min-height:100dvh}

/* Video framing */
.hero-media{object-position:var(--hero-focus,72% 50%)}
@media (min-width:1024px){
  .hero-media{object-position:right center}
}

/* Phones and tablets: brighter video, parallax and fade-on-scroll */
@media (max-width:1023.98px){
  .hero-media{filter:brightness(1.15) saturate(1.3) contrast(1.05)}
  .hero-parallax{
    transform:translate3d(0,calc(var(--hero-p,0) * 60px),0) scale(1.18);
    will-change:transform;
  }
  .hero-content{
    opacity:calc(1 - var(--hero-p,0) * .9);
    transform:translate3d(0,calc(var(--hero-p,0) * -24px),0);
  }
}

/* Phones and tablets: black + red background instead of flat red.
   Black sits behind the text (left/top) and fades into the red video (right/bottom). */
.hero-blackred{display:none}
@media (max-width:1023.98px){
  .hero-blackred{
    display:block;
    position:absolute;
    inset:0;
    pointer-events:none;
    background:
      linear-gradient(120deg,rgba(5,5,7,.92) 0%,rgba(5,5,7,.65) 40%,rgba(5,5,7,.15) 75%,rgba(5,5,7,0) 100%),
      linear-gradient(to top,rgba(5,5,7,.85) 0%,rgba(5,5,7,0) 40%);
  }
}

/* Staggered entrance */
.hero-rise{
  opacity:0;
  animation:heroRise .8s cubic-bezier(.2,.8,.2,1) forwards;
  animation-delay:var(--d,0ms);
}
@keyframes heroRise{
  from{opacity:0;transform:translateY(22px);filter:blur(6px)}
  to{opacity:1;transform:none;filter:none}
}

.trust-track{animation:trustScroll 30s linear infinite}
@keyframes trustScroll{
  0%{transform:translateX(0)}
  100%{transform:translateX(-50%)}}
.trust-wrap:active .trust-track{animation-play-state:paused}

/* Shine sweeping across the "Award-winning agency" badge */
.eyebrow-badge::after{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.28) 50%,transparent 65%);
  transform:translateX(-130%);
  animation:eyebrowShine 4.5s ease-in-out infinite;
}
@keyframes eyebrowShine{
  0%,55%{transform:translateX(-130%)}
  90%,100%{transform:translateX(130%)}
}

@media (prefers-reduced-motion:reduce){
  .trust-track{animation:none}
  .eyebrow-badge::after{animation:none}
  .hero-silk-video{display:none}
  .hero-rise{opacity:1;animation:none}
  .hero-parallax,.hero-content{transform:none !important;opacity:1 !important}}
`;

function SilkBackground() {
  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden bg-[#050507]">
      {/* Parallax wrapper (moves slowly on phones while scrolling) */}
      <div className="hero-parallax absolute inset-0">
        {/* Poster shows instantly and stays as the fallback */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HERO_POSTER}
          alt=""
          className="hero-media absolute inset-0 h-full w-full object-cover"
        />
        <video
          className="hero-silk-video hero-media absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      {/* Desktop: fade on the left so the headline stays readable */}
      <div className="absolute inset-0 hidden bg-gradient-to-r from-[#050507] via-[#050507]/40 to-transparent lg:block" />

      {/* Phones and tablets: light scrims only, so the video stays visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050507]/50 via-[#050507]/5 to-[#050507]/55 lg:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/45 to-transparent lg:hidden" />

      {/* Phones and tablets: black + red blend (styles in HERO_CSS above) */}
      <div className="hero-blackred" />

      {/* Soft fade at the bottom so the hero blends into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050507] to-transparent" />
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Scrolling "featured in" strip along the bottom of the hero          */
/* ------------------------------------------------------------------ */
const TRUST = [
  { name: "Forbes", cls: "font-serif text-[30px] font-bold tracking-tight" },
  { name: "Financial Times", cls: "font-serif text-[24px] font-semibold tracking-tight" },
  { name: "Inc. 5000", cls: "font-sans text-[28px] font-extrabold tracking-tight" },
];

const TRUST_MASK =
  "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)";

function TrustStrip() {
  const row = Array.from({ length: 4 }).flatMap(() => TRUST);
  return (
    <div className="absolute inset-x-0 bottom-0 z-10 w-full max-w-full pb-8">
      {/* Heading above the press logos */}
      <div className="mb-4 flex items-center justify-center gap-4 px-6">
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E4001B] sm:w-20" />
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-white/60">
          Featured in
        </p>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E4001B] sm:w-20" />
      </div>
      <div
        className="trust-wrap w-full max-w-full overflow-hidden"
        style={{ WebkitMaskImage: TRUST_MASK, maskImage: TRUST_MASK }}
      >
        <ul className="trust-track flex w-max items-center">
          {[0, 1].map((copy) =>
            row.map((t, i) => (
              <li
                key={`${copy}-${i}`}
                aria-hidden={copy === 1}
                className={`shrink-0 whitespace-nowrap px-12 text-white/80 ${t.cls}`}
              >
                {t.name}
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export function PageHero({
  eyebrow,
  lines,
  text,
  children,
  visual,
  trust = false,
  large = false,
  awards = false,
}) {
  const content = (
    <>
      {large ? (
        <div className="hero-rise" style={{ "--d": "60ms" }}>
          <HeroEyebrow>{eyebrow}</HeroEyebrow>
        </div>
      ) : (
        <Eyebrow>{eyebrow}</Eyebrow>
      )}

      <h1
        className={`font-semibold leading-[1.1] tracking-tight ${
          large
            ? "text-[2rem] min-[400px]:text-4xl md:text-[56px] [text-shadow:0_2px_30px_rgba(0,0,0,.5)] lg:[text-shadow:none]"
            : "text-4xl md:text-5xl"
        }`}
      >
        {lines.map((line, i) => (
          <span
            key={i}
            className={`block ${large ? "hero-rise" : ""}`}
            style={large ? { "--d": `${170 + i * 120}ms` } : undefined}
          >
            {line}
          </span>
        ))}
      </h1>

      <p
        className={`mt-6 max-w-[460px] text-base leading-relaxed ${
          large
            ? "hero-rise text-white/80 [text-shadow:0_1px_18px_rgba(0,0,0,.6)] lg:text-white/60 lg:[text-shadow:none]"
            : "text-white/60"
        }`}
        style={large ? { "--d": "430ms" } : undefined}
      >
        {text}
      </p>

      {children && (
        <div
          className={`mt-8 flex flex-wrap gap-3 ${large ? "hero-rise" : ""}`}
          style={large ? { "--d": "550ms" } : undefined}
        >
          {children}
        </div>
      )}
    </>
  );

  // Custom visual (e.g. Core9 badge) keeps the two-column layout
  if (visual) {
    return (
      <section>
        <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div className="min-w-0">{content}</div>
          <div className="min-w-0">{visual}</div>
        </Container>
      </section>
    );
  }

  // Full-screen hero (when `large`): fills the visible screen and tucks under the 88px header
  const heightClass = large ? "hero-full" : "min-h-[380px] md:min-h-[440px]";

  return (
    <section className={`relative overflow-hidden ${large ? "-mt-[88px]" : ""}`}>
      <SilkBackground />

      {/* Interactive layer: finger glow, tap ripples, scroll parallax */}
      {large && <HeroFX />}

      <Container
        className={`relative z-10 flex items-center ${heightClass} ${
          large
            ? `pt-[88px] ${trust ? "pb-40 sm:pb-32" : "pb-12"}`
            : trust
            ? "pt-12 pb-32"
            : "py-12"
        }`}
      >
        {/* min-w-0 + w-full: lets the column shrink to the screen instead of growing to the marquee width */}
        <div className={`w-full min-w-0 max-w-[640px] ${large ? "hero-content" : ""}`}>
          {content}
          {/* Phones and tablets: compact swipeable strip under the buttons */}
          {awards && (
            <div
              className={large ? "hero-rise" : undefined}
              style={large ? { "--d": "680ms" } : undefined}
            >
              <HeroAwardsStrip />
            </div>
          )}
        </div>
      </Container>

      {/* Desktop: one slim row of award badges, bottom-right above the Pay Now button */}
      {awards && (
        <div className="absolute bottom-36 right-6 z-10 hidden lg:block">
          <HeroAwardsPanel />
        </div>
      )}

      {trust && <TrustStrip />}
    </section>
  );
}

// Card: full image visible (object-contain) in the top area, title strip underneath.
export function ImageCard({ title, sub, image, aspect = "aspect-[4/3]", titleClass = "text-sm", href }) {
  const inner = (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/30 ${aspect}`}
    >
      {/* Image area (leaves room for the title strip) */}
      <div className="absolute inset-x-0 top-0 bottom-[68px] bg-[#1a1a1e]">
        <SafeImage
          src={image}
          alt={title}
          fit="contain"
          className="p-2 transition duration-500 group-hover:scale-105"
        />
      </div>
      {/* Title strip */}
      <div className="absolute inset-x-0 bottom-0 flex h-[68px] flex-col justify-center border-t border-white/5 bg-[#131316] px-4">
        <h3 className={`font-semibold leading-snug ${titleClass}`}>{title}</h3>
        {sub && <p className="mt-0.5 text-[11px] text-white/55">{sub}</p>}
      </div>
    </div>
  );
  return href ? <Link href={href} className="block">{inner}</Link> : inner;
}

// Card with an image strip on top (About, Products)
export function MediaCard({ title, sub, image, imageClass = "h-28", href }) {
  const inner = (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/25">
      <div className={`relative w-full bg-[#1e1e22] ${imageClass}`}>
        <SafeImage src={image} alt={title} />
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-white/50">{sub}</p>
      </div>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function Stat({ value, label }) {
  return (
    <div>
      <p className="text-5xl font-semibold text-[#E4001B] md:text-6xl">{value}</p>
      <p className="mt-2 text-sm text-white/55">{label}</p>
    </div>
  );
}