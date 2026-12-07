"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const STUDIO = {
  instagram: "https://www.instagram.com/artsbycore9/",
  behance: "https://www.behance.net/artsbycore9/",
  discord: "https://discord.gg/your-invite", // TODO: replace
};

const TEAM = [
  {
    name: "Shane Walker",
    role: "Team Lead",
    img: "/images/team/sw.webp",
    bio: "Shane keeps every project on track, from the first brief to the final files. He works with clients to shape their ideas, guides the design team, and makes sure each piece is delivered on time and exactly as promised.",
    instagram: "https://www.instagram.com",
    discord:""
  },
  {
    name: "Kate Grace",
    role: "Senior Designer",
    img: "/images/team/kate.webp",
    bio: "Kate leads the visual side of our projects, from logos and brand identities to book covers and stream graphics. She turns rough ideas into clean, memorable designs and pays close attention to the details that make a brand look consistent everywhere it appears.",
    instagram: "https://www.instagram.com/somewherekatee/",
    discord:""
  },

  // {
  //   name: "Emma",
  //   role: "Artist & Illustrator",
  //   img: "/images/team/emma.png",
  //   bio: "Emma brings characters and stories to life through expressive illustration. From detailed character art to full scenes, she builds visual worlds that give a story or brand its own look and feel.",
  //   instagram: "https://www.instagram.com/__emma__0.1/",
  // },
  {
    name: "Amelia Jones",
    role: "Writer · Illustrator · Creative Mind",
    img: "/images/team/amelia-jones.webp",
    bio: "Amelia combines storytelling with illustration, creating character art, book covers, and animation that match the story behind them. Her work gives authors and creators visuals with a clear voice and real personality.",
    instagram: "https://www.instagram.com/ameliajonesross.01/",
    discord:""
  },

  //   { name: "Member Five", role: "Role Here", img: "/images/team/member5.jpg", bio: "Short bio here." },
].map((m) => ({ ...STUDIO, ...m }));

/* ---------- icons ---------- */
const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-4 w-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const DiscordIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
  </svg>
);

const BehanceIcon = () => (
  <span className="text-[13px] font-black leading-none">Bē</span>
);

function Socials({ member, size = "h-9 w-9" }) {
  const items = [
    { href: member.discord, label: "Discord", icon: <DiscordIcon /> },
    { href: member.instagram, label: "Instagram", icon: <InstagramIcon /> },
    { href: member.behance, label: "Behance", icon: <BehanceIcon /> },
  ];
  return (
    <div className="flex items-center gap-2">
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${member.name} on ${s.label}`}
          className={`${size} grid place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition hover:scale-110 hover:border-transparent hover:bg-[var(--c1)]`}
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

/* ---------- avatar with fallback ---------- */
function Photo({ member, className = "" }) {
  const [failed, setFailed] = useState(false);
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  if (failed) {
    return (
      <div
        className={`grid place-items-center bg-gradient-to-br from-[var(--c1)] to-[#7a0009] text-3xl font-black text-white ${className}`}
      >
        {initials}
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={member.img}
      alt={member.name}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

/* ---------- tilt card ---------- */
function TiltCard({ member }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) scale(1.03)`;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform =
        "perspective(900px) rotateX(0) rotateY(0) scale(1)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-transform duration-200 ease-out will-change-transform hover:border-[var(--c1)]/60"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Photo
          member={member}
          className="h-full w-full transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(260px circle at var(--mx) var(--my), rgba(225,6,19,0.4), transparent 60%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 translate-y-10 p-4 transition duration-300 group-hover:translate-y-0">
          <h3 className="text-lg font-extrabold text-white">{member.name}</h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--c2)]">
            {member.role}
          </p>
          <div className="mt-3 opacity-0 transition duration-300 group-hover:opacity-100">
            <Socials member={member} size="h-8 w-8" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function TeamPage() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((i) => (i + 1) % TEAM.length), 4000);
    return () => clearInterval(t);
  }, [paused]);

  const onHeroMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const m = TEAM[active];

  return (
    <main
      className="min-h-screen overflow-hidden bg-[var(--bg)] text-white"
      // Theme: red / near-black / white. Tweak these two reds if needed.
      style={{ "--c1": "#e10613", "--c2": "#ff3b3b", "--bg": "#07070a" }}
    >
      <style>{`
        @keyframes tm-marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        @keyframes tm-marquee-rev { from { transform: translateX(-50%) } to { transform: translateX(0) } }
        @keyframes tm-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @keyframes tm-pop { from { opacity: 0; transform: translateY(18px) scale(.97) } to { opacity: 1; transform: none } }
        @keyframes tm-pulse { 0%,100% { box-shadow: 0 0 20px rgba(225,6,19,.5) } 50% { box-shadow: 0 0 42px rgba(225,6,19,.9) } }
        .tm-pop { animation: tm-pop .5s ease both }
      `}</style>

      {/* HERO */}
      <section
        ref={heroRef}
        onMouseMove={onHeroMove}
        className="relative px-5 pb-20 pt-32 sm:px-8 lg:px-16"
        style={{ "--x": "50%", "--y": "30%" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(520px circle at var(--x) var(--y), rgba(225,6,19,0.25), transparent 65%)",
          }}
        />
        <div
          className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-[var(--c1)]/25 blur-3xl"
          style={{ animation: "tm-float 6s ease-in-out infinite" }}
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[var(--c1)]/15 blur-3xl"
          style={{ animation: "tm-float 8s ease-in-out infinite" }}
        />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-[var(--c1)]">
            Our Team
          </p>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] sm:text-6xl lg:text-8xl">
            Meet the <span className="text-[var(--c1)]">minds</span> behind the
            ArtsbyCore9.
          </h1>
          <p className="mt-6 max-w-xl text-base text-white/60 sm:text-lg">
            A crew of illustrators, designers and storytellers. Hover or tap a
            face to meet them.
          </p>

          {/* spotlight */}
          <div
            className="mt-14 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              key={active}
              className="tm-pop relative mx-auto w-full max-w-md"
            >
              <div className="absolute -inset-3 rounded-[2rem] bg-[var(--c1)] opacity-50 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15">
                <Photo member={m} className="aspect-[4/5] w-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-[var(--c1)] px-3 py-1 text-xs font-bold">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(TEAM.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div>
              <div key={`t-${active}`} className="tm-pop">
                <p className="text-sm font-bold uppercase tracking-widest text-[var(--c1)]">
                  {m.role}
                </p>
                <h2 className="mt-2 text-4xl font-black sm:text-5xl">
                  {m.name}
                </h2>
                <p className="mt-4 max-w-md text-white/65">{m.bio}</p>
                <div className="mt-6">
                  <Socials member={m} />
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {TEAM.map((t, i) => (
                  <button
                    key={t.name}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-label={`Show ${t.name}`}
                    className={`relative h-14 w-14 overflow-hidden rounded-full border-2 transition duration-300 ${
                      i === active
                        ? "scale-110 border-[var(--c1)]"
                        : "border-white/15 opacity-60 hover:opacity-100"
                    }`}
                    style={
                      i === active
                        ? { animation: "tm-pulse 2s ease-in-out infinite" }
                        : undefined
                    }
                  >
                    <Photo member={t} className="h-full w-full text-sm" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CROSSING RIBBONS (same style as home page ticker) */}
      <div className="relative h-36 overflow-hidden">
        <div className="absolute -left-[5%] top-5 w-[110%] -rotate-2 overflow-hidden bg-[var(--c1)] py-3 shadow-[0_0_40px_rgba(225,6,19,0.5)]">
          <div
            className="flex w-max whitespace-nowrap text-xl font-black uppercase tracking-wider text-white sm:text-2xl"
            style={{ animation: "tm-marquee 30s linear infinite" }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="px-4">
                MEET THE CREW ✦
              </span>
            ))}
          </div>
        </div>
        <div className="absolute -left-[5%] top-14 w-[110%] rotate-2 overflow-hidden bg-white py-3">
          <div
            className="flex w-max whitespace-nowrap text-xl font-black uppercase tracking-wider text-black sm:text-2xl"
            style={{ animation: "tm-marquee-rev 30s linear infinite" }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <span key={i} className="px-4">
                MADE WITH PASSION ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* GRID (5 members, centered) */}
      <section className="px-5 py-24 sm:px-8 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-[var(--c1)]">
            The Crew
          </p>
          <h2 className="mt-3 text-4xl font-black sm:text-5xl">
            Creators who live for the{" "}
            <span className="text-[var(--c1)]">craft</span>
          </h2>
          <p className="mt-3 max-w-xl text-white/60">
            Every logo, banner and page is made by real artists who care about
            your story.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4 sm:gap-6">
            {TEAM.map((t) => (
              <div
                key={t.name}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-1rem)] lg:w-[calc(20%-1.2rem)]"
              >
                <TiltCard member={t} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-5 pb-10 sm:px-8 lg:px-16">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center sm:p-10">
          {[
            ["200+", "Projects delivered"],
            ["100+", "Happy clients"],
            ["20+", "Countries served"],
          ].map(([n, l]) => (
            <div key={l}>
              <div className="text-3xl font-black text-[var(--c1)] sm:text-5xl">
                {n}
              </div>
              <div className="mt-1 text-xs text-white/60 sm:text-sm">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-24 text-center sm:px-8">
        <h2 className="mx-auto max-w-3xl text-4xl font-black sm:text-6xl">
          Let&apos;s make something{" "}
          <span className="text-[var(--c1)]">unforgettable.</span>
        </h2>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-[var(--c1)] px-8 py-4 font-bold text-white transition hover:scale-105 hover:shadow-[0_0_40px_rgba(225,6,19,0.7)]"
        >
          Start a project →
        </Link>
      </section>
    </main>
  );
}
