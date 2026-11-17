import Link from "next/link";
import Image from "next/image";
import { FOOTER_COLS, EMAIL } from "@/lib/data";
import { LOCATIONS } from "@/lib/locations";
import { Container } from "./ui";
import SocialIcons from "./SocialIcons";
import Reveal from "./Reveal";
import BackToTop from "./BackToTop";

const fade =
  "[mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]";

// Scrolling ticker of locations. Every name is a real link (the 2nd copy is only for the loop).
function LocationTicker() {
  return (
    <nav
      aria-label="Locations"
      className="marquee overflow-hidden rounded-full bg-[#E4001B] py-4 shadow-[0_20px_60px_-25px_rgba(228,0,27,0.8)]"
    >
      <div className={fade}>
        <ul className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) =>
            LOCATIONS.map((l) => (
              <li key={`${copy}-${l.slug}`} aria-hidden={copy === 1} className="flex items-center">
                <Link
                  href={`/locations/${l.slug}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="whitespace-nowrap px-6 text-[15px] font-medium transition hover:text-black"
                >
                  {l.name}
                </Link>
                <span aria-hidden className="text-xs text-white/60">
                  ✦
                </span>
              </li>
            ))
          )}
        </ul>
      </div>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      {/* Ambient glows */}
      <div aria-hidden className="glow-float pointer-events-none absolute -top-32 left-[15%] h-72 w-72 rounded-full bg-[#E4001B]/20 blur-[120px]" />
      <div aria-hidden className="glow-float-delay pointer-events-none absolute right-[8%] top-1/3 h-80 w-80 rounded-full bg-[#E4001B]/10 blur-[130px]" />

      <Container className="relative py-16">
        {/* Big call to action */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 md:flex-row md:items-end">
            <h2 className="max-w-[640px] text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
              Let&apos;s make something <span className="text-shimmer">unforgettable.</span>
            </h2>
            <Link
              href="/contact"
              className="btn-shine group inline-flex items-center gap-3 rounded-full bg-[#E4001B] px-7 py-4 text-sm font-semibold transition duration-300 hover:shadow-[0_12px_40px_-10px_#E4001B]"
            >
              Start a project
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
          </div>
        </Reveal>

        {/* Link columns */}
        <div className="mt-14 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <Reveal>
            <Image src="/logo.png" alt="Arts by Core9" width={220} height={70} className="h-14 w-auto" />
            <p className="mt-4 text-sm text-white/70">Creative ideas. Made unforgettable.</p>
            <a
              href={`mailto:${EMAIL}`}
              className="group mt-4 inline-flex items-center gap-1.5 text-sm text-[#E4001B]"
            >
              <span className="underline decoration-[#E4001B]/40 underline-offset-4 transition group-hover:decoration-[#E4001B]">
                {EMAIL}
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
            </a>
          </Reveal>

          {FOOTER_COLS.map((col, i) => (
            <Reveal key={col.title} delay={(i + 1) * 90}>
              <h4 className="mb-4 text-lg font-semibold">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group/link inline-flex items-center gap-0 text-[13px] text-white/60 transition-all duration-300 hover:gap-2 hover:text-white"
                    >
                      <span className="h-px w-0 bg-[#E4001B] transition-all duration-300 group-hover/link:w-3" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        {/* Location ticker */}
        <Reveal className="mt-14">
          <LocationTicker />
        </Reveal>

        {/* Socials */}
        <Reveal className="mt-10">
          <SocialIcons className="justify-center" />
        </Reveal>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row">
          <span>© 2026 Arts by Core9. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition hover:text-white">Privacy Policy</Link>
            <span className="h-3 w-px bg-white/20" />
            <Link href="#" className="transition hover:text-white">Terms of Service</Link>
          </div>
          <BackToTop />
        </div>
      </Container>

      {/* Giant faded wordmark */}
      <p
        aria-hidden
        className="pointer-events-none -mb-[1.5vw] select-none whitespace-nowrap text-center text-[9.5vw] font-bold leading-none tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.09)] [mask-image:linear-gradient(to_bottom,#000_25%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,#000_25%,transparent)]"
      >
        ARTS BY CORE9
      </p>
    </footer>
  );
}