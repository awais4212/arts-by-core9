import Link from "next/link";
import Image from "next/image";
import { PageHero, Section, Eyebrow, Heading, Button, Stat } from "@/components/ui";
import SocialIcons from "@/components/SocialIcons";
import TechStack from "@/components/TechStack";
import { CATEGORIES, PORTFOLIO } from "@/lib/portfolio";
import { PHILOSOPHY, STATS } from "@/lib/data";
import { LOCATIONS } from "@/lib/locations";

export const metadata = {
  title: "About Arts by Core9 — Art & Design Studio in San José, CA",
  description:
    "Arts by Core9 is an art and design studio in San José, California, creating logos, banners, Twitch panels and book covers for brands, creators and authors worldwide.",
  alternates: { canonical: "/about" },
};

const pick = (cat, i) => PORTFOLIO.filter((p) => p.category === cat)[i];

const PROCESS = [
  { n: "01", title: "Listen", text: "We start with your idea, your audience and what you want people to feel." },
  { n: "02", title: "Concept", text: "Sketches and directions that explore different looks before we commit." },
  { n: "03", title: "Create", text: "We build the final artwork with close attention to colour, character and detail." },
  { n: "04", title: "Deliver", text: "You get organised files for web, print and every platform you need." },
];

function CollageCell({ item, ratio }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#131316] ${ratio}`}
    >
      <Image
        src={item.src}
        alt={item.title}
        fill
        sizes="(min-width: 1024px) 22vw, 45vw"
        className="object-cover"
      />
    </div>
  );
}

export default function About() {
  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="WHO WE ARE"
        lines={["We turn bold ideas", "into unforgettable worlds."]}
        text="Arts by Core9 is an art and design studio in San José, California. We bring strategy, design and storytelling together to help ambitious brands stand out."
      >
        <Button href="/contact">Let&apos;s Talk →</Button>
        <Button href="/our-work" variant="outline">
          See our work
        </Button>
      </PageHero>

      {/* Story */}
      <Section>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>OUR STORY</Eyebrow>
            <Heading>Built on a love of bold visuals.</Heading>
            <div className="mt-6 max-w-[520px] space-y-4 text-sm leading-relaxed text-white/60">
              <p>
                Arts by Core9, also known as Core9 Digital, makes logos, stream banners and
                overlays, Twitch panels and book covers for gamers, streamers, authors and growing
                brands.
              </p>
              <p>
                Our background is in illustration, graphic design and game design, so we care about
                character, colour and the small details that make artwork feel alive. Every project
                starts with listening, then turns your idea into something people remember.
              </p>
              <p>
                We work with clients across the world and take on freelance and custom projects of
                every size.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href="/services">Explore services →</Button>
              <SocialIcons only={["Instagram", "Behance"]} />
            </div>
          </div>

          {/* Collage of real work */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-3">
              <CollageCell item={pick("logos", 0)} ratio="aspect-square" />
              <CollageCell item={pick("covers", 3)} ratio="aspect-[3/4]" />
            </div>
            <div className="mt-10 space-y-3">
              <CollageCell item={pick("covers", 5)} ratio="aspect-[3/4]" />
              <CollageCell item={pick("logos", 3)} ratio="aspect-square" />
            </div>
          </div>
        </div>
      </Section>

      {/* What we make */}
      <Section>
        <Eyebrow>WHAT WE MAKE</Eyebrow>
        <Heading>Four things, done really well.</Heading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const img = pick(c.id, c.preview[0]);
            return (
              <Link
                key={c.id}
                href={`/our-work?cat=${c.id}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/30"
              >
                <div className="relative aspect-[4/3] bg-[#1a1a1e]">
                  <Image
                    src={img.src}
                    alt={c.label}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold">{c.label}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/55">{c.desc}</p>
                  <p className="mt-4 text-xs font-semibold text-[#E4001B]">View work →</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Philosophy */}
      <Section>
        <Eyebrow>OUR PHILOSOPHY</Eyebrow>
        <Heading>Creativity with a point of view</Heading>
        <p className="mt-4 max-w-[560px] text-sm text-white/60">
          Great design should look exceptional, communicate clearly and make people feel something.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PHILOSOPHY.map((v, i) => (
            <div
              key={v.title}
              className="rounded-2xl border border-white/10 bg-[#131316] p-7 transition hover:border-white/25"
            >
              <span className="text-xs font-medium text-[#E4001B]">0{i + 1}</span>
              <h3 className="mt-8 text-xl font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-white/55">{v.sub}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Process */}
      <Section>
        <Eyebrow>HOW WE WORK</Eyebrow>
        <Heading>From first idea to final files.</Heading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((s) => (
            <div key={s.n} className="border-t border-white/15 pt-5">
              <span className="text-xs font-medium text-[#E4001B]">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Tools & tech stack */}
      <Section>
        <TechStack />
      </Section>

      {/* Studio stats */}
      <Section>
        <Eyebrow>THE STUDIO</Eyebrow>
        <Heading>Small team. Big creative energy.</Heading>
        <p className="mt-4 max-w-[560px] text-sm leading-relaxed text-white/60">
          A multidisciplinary team of designers, illustrators and makers working across identities,
          digital products and visual storytelling.
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {STATS.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </Section>

      {/* Locations (each chip opens its page) */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <Eyebrow>WHERE WE ARE</Eyebrow>
            <Heading>Based in San José. Working worldwide.</Heading>
            <p className="mt-5 max-w-[440px] text-sm leading-relaxed text-white/60">
              Our studio is in California and we are open to freelance projects from clients
              anywhere. Pick your location to see how we can help.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3">
            {LOCATIONS.map((l) => (
              <li key={l.slug}>
                <Link
                  href={`/locations/${l.slug}`}
                  className={`inline-block rounded-full px-5 py-2.5 text-sm transition ${
                    l.hq
                      ? "bg-[#E4001B] font-semibold text-white hover:bg-[#c40017]"
                      : "border border-white/15 text-white/75 hover:border-[#E4001B] hover:text-white"
                  }`}
                >
                  {l.name}
                  {l.hq && " · Studio"}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <Eyebrow>LET&apos;S CREATE TOGETHER</Eyebrow>
        <Heading>Have a project in mind?</Heading>
        <p className="mt-4 max-w-[520px] text-sm text-white/60">
          Tell us what you are imagining. We would love to hear about it and help bring it to life.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Button href="/contact">Start a conversation →</Button>
          <SocialIcons only={["Instagram", "Behance"]} />
        </div>
      </Section>
    </>
  );
}