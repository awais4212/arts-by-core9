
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
  "2150 N First St #95131 Ste 400 3004, San Jose, CA, United States",
];

const MAP_HREF =
  "https://maps.app.goo.gl/Ps26bv68aEriEdPn9";

const GMAIL_COMPOSE_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;

// Award badges
const BADGES = [
  { src: "/images/awards/award-1.webp", alt: "Award badge 1" },
  { src: "/images/awards/award-2.webp", alt: "Award badge 2" },
  { src: "/images/awards/award-3.webp", alt: "Award badge 3" },
];

// Footer columns without Products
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
        <rect
          key={i}
          y={i * (20 / 13)}
          width="28"
          height={20 / 13}
          fill="#B22234"
        />
      ))}

      <rect
        width="12"
        height={(20 / 13) * 7}
        fill="#3C3B6E"
      />

      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={2.2 + c * 3.8}
            cy={1.8 + r * 2.9}
            r="0.6"
            fill="#fff"
          />
        ))
      )}
    </svg>
  );
}

// Phone icon
function PhoneIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="#E4001B"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.8 19.8 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.8 19.8 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.34 1.78.66 2.62a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.46-1.23a2 2 0 012.11-.45c.84.32 1.72.54 2.62.66A2 2 0 0122 16.92z" />
    </svg>
  );
}

// Email icon
function MailIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="#E4001B"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

// Scrolling locations ticker
function LocationTicker() {
  return (
    <nav
      aria-label="Locations"
      className="marquee w-full overflow-hidden rounded-full bg-[#E4001B] py-3 shadow-[0_20px_60px_-25px_rgba(228,0,27,0.8)] sm:py-4"
    >
      <div className={fade}>
        <ul className="marquee-track flex w-max items-center">
          {[0, 1].map((copy) =>
            LOCATIONS.map((l) => (
              <li
                key={`${copy}-${l.slug}`}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center"
              >
                <Link
                  href={`/locations/${l.slug}`}
                  tabIndex={copy === 1 ? -1 : undefined}
                  className="whitespace-nowrap px-4 text-xs font-medium transition hover:text-black sm:px-6 sm:text-sm"
                >
                  {l.name}
                </Link>

                <span
                  aria-hidden
                  className="text-xs text-white/60"
                >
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
    <footer className="relative isolate w-full overflow-hidden border-t border-white/10 bg-black">

      {/* Ambient red glows */}
      <div
        aria-hidden
        className="glow-float pointer-events-none absolute -top-32 left-[15%] h-64 w-64 rounded-full bg-[#E4001B]/20 blur-[100px] sm:h-72 sm:w-72 sm:blur-[120px]"
      />

      <div
        aria-hidden
        className="glow-float-delay pointer-events-none absolute right-[8%] top-1/3 h-64 w-64 rounded-full bg-[#E4001B]/10 blur-[110px] sm:h-80 sm:w-80 sm:blur-[130px]"
      />

      <Container className="relative w-full py-10 sm:py-12 lg:py-16">

        {/* CTA Section */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 sm:gap-8 sm:pb-12 md:flex-row md:items-end lg:pb-14">

            <h2 className="max-w-[640px] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Let&apos;s make something{" "}
              <span className="text-shimmer">
                unforgettable.
              </span>
            </h2>

            <Link
              href="/contact"
              className="btn-shine group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#E4001B] px-7 py-3.5 text-sm font-semibold transition duration-300 hover:shadow-[0_12px_40px_-10px_#E4001B] sm:w-auto sm:py-4"
            >
              Start a project

              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </Link>

          </div>
        </Reveal>

        {/* Footer Columns */}
        <div className="mt-10 grid min-w-0 grid-cols-2 gap-x-5 gap-y-10 sm:mt-12 sm:gap-x-8 sm:gap-y-12 md:grid-cols-3 lg:mt-14 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1.4fr] lg:gap-8">

          {/* Brand */}
          <Reveal className="col-span-2 min-w-0 sm:col-span-1">

            <Link href="/" className="inline-block">
              <Image
                src="/new_logo.webp"
                alt="Arts by Core9"
                width={220}
                height={70}
                priority={false}
                className="h-11 w-auto object-contain sm:h-12 lg:h-14"
              />
            </Link>

            <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-white/70">
              Transforming Ideas Into Impactful Designs.
            </p>

          </Reveal>

          {/* Dynamic Footer Columns */}
          {COLS.map((col, i) => (
            <Reveal
              key={col.title}
              delay={(i + 1) * 90}
              className="min-w-0"
            >

              <h4 className="mb-4 text-base font-semibold sm:text-lg">
                {col.title}
              </h4>

              <ul className="space-y-2.5">

                {col.links.map((l) => (
                  <li key={l.label}>

                    <Link
                      href={l.href}
                      className="group/link inline-flex max-w-full items-start gap-0 text-[12px] leading-relaxed text-white/60 transition-all duration-300 hover:gap-2 hover:text-white sm:text-[13px]"
                    >
                      <span className="mt-[9px] h-px w-0 shrink-0 bg-[#E4001B] transition-all duration-300 group-hover/link:w-3" />

                      <span className="min-w-0 break-words">
                        {l.label}
                      </span>
                    </Link>

                  </li>
                ))}

              </ul>

            </Reveal>
          ))}

          {/* Contact Us */}
          <Reveal
            className="col-span-2 min-w-0 sm:col-span-2 lg:col-span-1"
            delay={(COLS.length + 1) * 90}
          >

            <h4 className="mb-4 text-base font-semibold sm:text-lg">
              Contact us
            </h4>

            <div className="space-y-3.5">

              {/* Address */}
              <a
                href={MAP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open our address in Google Maps"
                className="flex min-w-0 items-start gap-3 text-xs leading-relaxed text-white/70 transition hover:text-white sm:text-[13px]"
              >

                <span className="mt-0.5 flex w-7 shrink-0 justify-center">
                  <UsFlag />
                </span>

                <address className="min-w-0 break-words not-italic">
                  {ADDRESS_LINES.map((line) => (
                    <div key={line}>
                      {line}
                    </div>
                  ))}
                </address>

              </a>

              {/* Phone */}
              <a
                href={PHONE_HREF}
                className="group flex min-w-0 items-center gap-3 text-xs text-white/70 transition hover:text-white sm:text-[13px]"
              >

                <span className="flex w-7 shrink-0 justify-center">
                  <PhoneIcon />
                </span>

                <span className="min-w-0 break-words">
                  {PHONE_DISPLAY}
                </span>

              </a>

              {/* Email */}
              <a
                href={GMAIL_COMPOSE_HREF}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email us at ${EMAIL}`}
                className="group flex min-w-0 items-start gap-3 text-xs text-white/70 transition hover:text-white sm:text-[13px]"
              >

                <span className="flex w-7 shrink-0 justify-center">
                  <MailIcon />
                </span>

                <span className="min-w-0 break-all">
                  {EMAIL}
                </span>

              </a>

            </div>

            {/* Award Badges */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-4">

              {BADGES.map((b) => (
                <span
                  key={b.src}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white p-1.5 shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_8px_24px_-8px_rgba(228,0,27,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgba(255,255,255,0.3),0_12px_28px_-6px_rgba(228,0,27,0.7)] sm:h-14 sm:w-14 lg:h-16 lg:w-16"
                >

                  <Image
                    src={b.src}
                    alt={b.alt}
                    width={56}
                    height={56}
                    className="h-full w-full rounded-full object-contain"
                  />

                </span>
              ))}

            </div>

          </Reveal>

        </div>

        {/* Location Ticker */}
        <Reveal className="mt-10 w-full sm:mt-14">
          <LocationTicker />
        </Reveal>

        {/* Social Icons */}
        <Reveal className="mt-8 sm:mt-10">
          <SocialIcons className="justify-center" />
        </Reveal>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-center text-xs text-white/50 sm:mt-10 md:flex-row md:gap-4 md:text-left">

          {/* Copyright */}
          <span className="leading-relaxed">
            © 2026 Arts by Core9. All rights reserved.
          </span>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">

            <Link
              href="/privacy-policy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-white/20" />

            <Link
              href="/terms-of-service"
              className="transition hover:text-white"
            >
              Terms of Service
            </Link>

          </div>

          {/* Back To Top */}
          <div className="flex justify-center">
            <BackToTop />
          </div>

        </div>

      </Container>

    </footer>
  );
}
