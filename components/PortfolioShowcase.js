import Link from "next/link";

const P = "/images/portfolio";

const HOME_WORK = [
  { title: "Illustrations", sub: "Featured artwork", image: `${P}/artwork/artwork-10.webp`, href: "/our-work/artworks#illustrations", icon: "image" },
  { title: "Book Covers", sub: "Featured covers", image: `${P}/covers/covers-01.webp`, href: "/our-work/artworks#book-covers", icon: "book" },
  { title: "Logo Design", sub: "Featured logos", image: `${P}/logos/logos_1.webp`, href: "/our-work/artworks#logos", icon: "pen" },
  { title: "Comics", sub: "Featured comics", image: `${P}/comics/comics-1.webp`, href: "/our-work/comics", icon: "smile" },
];

function Icon({ name }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  if (name === "image")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="M21 16l-5-5-8 8" />
      </svg>
    );
  if (name === "book")
    return (
      <svg {...common}>
        <path d="M2 5h7a3 3 0 013 3v12a2 2 0 00-2-2H2z" />
        <path d="M22 5h-7a3 3 0 00-3 3v12a2 2 0 012-2h8z" />
      </svg>
    );
  if (name === "pen")
    return (
      <svg {...common}>
        <path d="M12 3l5 6-2 6H9L7 9z" />
        <path d="M12 15v6" />
        <circle cx="12" cy="10" r="1.2" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <path d="M9 9.5h.01M15 9.5h.01" />
    </svg>
  );
}

function Arrow({ className = "" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function PortfolioShowcase() {
  return (
    <section className="relative overflow-hidden bg-black py-20 sm:py-24">
      {/* Diagonal red streaks */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 -top-10 h-[140%] w-40 rotate-[28deg] bg-gradient-to-b from-[#E4001B]/50 via-[#E4001B]/10 to-transparent blur-[2px]" />
        <div className="absolute left-[18%] -top-20 h-[120%] w-16 rotate-[28deg] bg-gradient-to-b from-[#E4001B]/25 to-transparent" />
        <div className="absolute -right-10 -top-10 h-[140%] w-48 rotate-[28deg] bg-gradient-to-b from-[#E4001B]/45 via-[#E4001B]/10 to-transparent blur-[2px]" />
        <div className="absolute right-[22%] -top-20 h-[120%] w-14 rotate-[28deg] bg-gradient-to-b from-[#E4001B]/20 to-transparent" />
        <div className="absolute -bottom-32 -left-20 h-72 w-[60%] rotate-[-18deg] bg-gradient-to-r from-[#E4001B]/40 to-transparent blur-2xl" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Badge */}
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-3 rounded-full border border-[#E4001B]/60 bg-[#E4001B]/10 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-[0_0_18px_rgba(228,0,27,0.25)]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4001B] shadow-[0_0_10px_#E4001B]" />
            Our Work
          </span>
          <span className="hidden h-px w-56 bg-gradient-to-r from-white/20 to-transparent sm:block" />
        </div>

        {/* Heading */}
        <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
          A portfolio that{" "}
          <span className="relative inline-block italic text-[#E4001B]">
            speaks
            <svg
              aria-hidden
              viewBox="0 0 200 14"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-0 h-3 w-[110%]"
            >
              <path
                d="M2 10 C 50 2, 120 2, 198 6"
                fill="none"
                stroke="#E4001B"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        <p className="mt-6 text-sm text-white/75 sm:text-base">
          A selection of work across branding, illustration, comics and digital design.
        </p>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_WORK.map((w) => (
            <Link
              key={w.title}
              href={w.href}
              className="group relative overflow-hidden rounded-2xl border border-[#E4001B]/70 bg-gradient-to-b from-[#1a0508] to-black shadow-[0_0_24px_rgba(228,0,27,0.22)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_38px_rgba(228,0,27,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#E4001B]/30 via-black to-[#E4001B]/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={w.image}
                  alt={w.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center gap-4 border-t border-white/10 bg-black/60 px-5 py-5">
                <span className="text-[#E4001B]">
                  <Icon name={w.icon} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold text-white">{w.title}</h3>
                  <p className="mt-0.5 text-xs text-white/60">{w.sub}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4001B]/70 bg-[#E4001B]/20 text-white shadow-[0_0_14px_rgba(228,0,27,0.5)] transition group-hover:bg-[#E4001B]">
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* View all */}
        <div className="mt-14 flex items-center gap-6">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E4001B]/70" />
          <Link
            href="/our-work"
            className="inline-flex items-center gap-3 rounded-full border border-[#E4001B] bg-black/60 px-9 py-4 text-base font-semibold text-white shadow-[0_0_24px_rgba(228,0,27,0.45)] transition hover:bg-[#E4001B]"
          >
            View All Projects
            <Arrow className="text-[#E4001B] group-hover:text-white" />
          </Link>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E4001B]/70" />
        </div>
      </div>
    </section>
  );
}