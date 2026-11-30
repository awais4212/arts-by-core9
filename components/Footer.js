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

// Contact details
const PHONE_DISPLAY = "+1 737-294-6348";
const PHONE_HREF = "tel:+17372946348";
const ADDRESS_LINES = [
  "San Jose, CA, United States",
  "2150 N First St #95131 Ste 400 3004, San Jose, CA 95131",
];

// Opens your exact Google Maps location (new tab; opens the Maps app on phones)
const MAP_HREF = "https://maps.app.goo.gl/Ps26bv68aEriEdPn9";

// Opens Gmail compose in a new tab with our address pre-filled in "To"
const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

// Footer columns without "Products"
const COLS = FOOTER_COLS.filter(
  (col) => col.title.trim().toLowerCase() !== "products"
);

function UsFlag() {
  return (
    <svg
      aria-label="United States flag"
      role="img"
      viewBox="0 0 28 20"
      className="h-5 w-7 shrink-0 overflow-hidden rounded-[3px]"
    >
      <rect width="28" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * (20 / 13)} width="28" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <circle key={`${r}-${c}`} cx={2.2 + c * 3.8} cy={1.8 + r * 2.9} r="0.6" fill="#fff" />
        ))
      )}
    </svg>
  );
}

// Original full-color Gmail logo (inline SVG)
function GmailLogo() {
  return (
    <svg aria-label="Gmail" role="img" viewBox="0 0 48 48" className="h-5 w-5 shrink-0">
      <path fill="#4caf50" d="M45,16.2l-5,2.75l-5,4.75L35,40h7c1.657,0,3-1.343,3-3V16.2z" />
      <path fill="#1e88e5" d="M3,16.2l3.614,1.71L13,23.7V40H6c-1.657,0-3-1.343-3-3V16.2z" />
      <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17" />
      <path fill="#c62828" d="M3,12.298V16.2l10,7.5V11.2L9.876,8.859C9.132,8.301,8.228,8,7.298,8h0C4.924,8,3,9.924,3,12.298z" />
      <path fill="#fbc02d" d="M45,12.298V16.2l-10,7.5V11.2l3.124-2.341C38.868,8.301,39.772,8,40.702,8h0C43.076,8,45,9.924,45,12.298z" />
    </svg>
  );
}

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
        <div className="mt-14 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr_1fr_1.4fr]">
          <Reveal>
            <Image src="/logo.png" alt="Arts by Core9" width={220} height={70} className="h-14 w-auto" />
            <p className="mt-4 text-sm text-white/70">Creative ideas. Made unforgettable.</p>
          </Reveal>

          {COLS.map((col, i) => (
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

          {/* Contact us */}
          <Reveal delay={(COLS.length + 1) * 90}>
            <h4 className="mb-4 text-lg font-semibold">Contact us</h4>

            {/* Flag + phone + address */}
            <div className="flex items-start gap-3">
              <UsFlag />
              <div>
                <a
                  href={PHONE_HREF}
                  className="text-[15px] font-medium text-white transition hover:text-[#E4001B]"
                >
                  {PHONE_DISPLAY}
                </a>
                <address className="mt-2 text-[13px] not-italic leading-relaxed text-white/70">
                  <a
                    href={MAP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open our address in Google Maps"
                    className="block transition hover:text-white"
                  >
                    {ADDRESS_LINES.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </a>
                </address>
              </div>
            </div>

            {/* Gmail logo sits directly under the flag, email in white; opens Gmail compose */}
            <a
              href={GMAIL_COMPOSE_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Email us at ${EMAIL}`}
              className="group mt-3 flex items-center gap-3 text-[13px] text-white"
            >
              <span className="flex w-7 shrink-0 justify-center">
                <GmailLogo />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="underline decoration-white/40 underline-offset-4 transition group-hover:decoration-white">
                  {EMAIL}
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
              </span>
            </a>
          </Reveal>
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
            <Link href="/privacy-policy" className="transition hover:text-white">Privacy Policy</Link>
            <span className="h-3 w-px bg-white/20" />
            <Link href="/terms-of-service" className="transition hover:text-white">Terms of Service</Link>
          </div>
          <BackToTop />
        </div>
      </Container>

      {/* Giant wordmark: solid red gradient fill, clearly visible, fades softly toward the bottom */}
      
    </footer>
  );
}