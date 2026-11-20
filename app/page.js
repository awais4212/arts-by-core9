import { PageHero, Section, Eyebrow, Heading, Button, ImageCard } from "@/components/ui";
import CrossedTapes from "@/components/CrossedTapes";
import { CLIENTS, STATS } from "@/lib/data";
import Testimonials from "@/components/Testimonials";
import AwardsRecognition from "@/components/AwardsRecognition";
import HomeMap from "@/components/HomeMap";

const P = "/images/portfolio";

// Services section: each service shows a real piece of work and links to its portfolio page
const HOME_SERVICES = [
  { title: "Branding & Identity", image: `${P}/logos/logos_1.webp`, href: "/our-work/artworks#logos" },
  { title: "UI/UX Design", image: `${P}/websites/portfolio.webp`, href: "/our-work/websites" },
  { title: "Product Design", image: `${P}/websites/e-commerce.jpg`, href: "/our-work/websites" },
  { title: "Illustration", image: `${P}/artwork/artwork-10.webp`, href: "/our-work/artworks#illustrations" },
  { title: "Comic & Graphic Novels", image: `${P}/comics/comics-1.jpg`, href: "/our-work/comics" },
  { title: "Book Cover Design", image: `${P}/covers/covers-01.webp`, href: "/our-work/artworks#book-covers" },
  { title: "Digital Graphics", image: `${P}/banners/banners-01.webp`, href: "/our-work/twitch#banners" },
  { title: "Motion Design", image: `${P}/animations/animation-1.jpg`, href: "/our-work/animations" },
];

// Portfolio section: four featured pieces
const HOME_WORK = [
  { title: "Illustrations", sub: "Featured artwork", image: `${P}/artwork/artwork-10.webp`, href: "/our-work/artworks#illustrations" },
  { title: "Book Covers", sub: "Featured covers", image: `${P}/covers/covers-01.webp`, href: "/our-work/artworks#book-covers" },
  { title: "Logo Design", sub: "Featured logos", image: `${P}/logos/logos_1.webp`, href: "/our-work/artworks#logos" },
  { title: "Comics", sub: "Featured comics", image: `${P}/comics/comics-1.jpg`, href: "/our-work/comics" },
];

export default function Home() {
  return (
    <>
      <PageHero
        large
        eyebrow="CREATIVE AGENCY"
        lines={[
          "Design. Illustrate.",
          <>
            Bring <span className="text-[#E4001B]">Ideas</span> to Life.
          </>,
        ]}
        text="A full-service creative agency crafting stunning visuals, powerful stories and unforgettable brands."
      >
        <Button href="/contact">Let&apos;s Talk →</Button>
        <Button href="/our-work" variant="outline">
          Explore Our Work <span className="text-xs">▶</span>
        </Button>
      </PageHero>

      {/* Promo tapes: 10% off */}
      <CrossedTapes />

      {/* Services */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
          <div>
            <Eyebrow>OUR SERVICES</Eyebrow>
            <Heading>End-to-end creative solutions</Heading>
            <p className="mt-5 text-sm leading-relaxed text-white/60">
              From bold branding to captivating illustrations, we turn ideas into impactful designs.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {HOME_SERVICES.map((s) => (
              <ImageCard
                key={s.title}
                title={s.title}
                sub="See our work"
                image={s.image}
                aspect="aspect-[4/5]"
                href={s.href}
              />
            ))}
          </div>
        </div>
      </Section>

      {/* Work */}
      <Section>
        <Eyebrow>OUR WORK</Eyebrow>
        <Heading>A portfolio that speaks</Heading>
        <p className="mt-4 text-sm text-white/60">
          A selection of work across branding, illustration, comics and digital design.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {HOME_WORK.map((w) => (
            <ImageCard
              key={w.title}
              title={w.title}
              sub={w.sub}
              image={w.image}
              aspect="aspect-[3/4]"
              titleClass="text-base"
              href={w.href}
            />
          ))}
        </div>
      </Section>

      {/* Clients */}
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>OUR CLIENTS</Eyebrow>
            <Heading>Trusted by leading brands</Heading>
          </div>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {CLIENTS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Awards & Recognition */}
      <AwardsRecognition />

      {/* World map */}
      <HomeMap />

      {/* Stats */}
      <Section className="!py-10">
        <ul className="flex flex-wrap gap-x-12 gap-y-4 text-xl font-semibold">
          {STATS.map((s) => (
            <li key={s.label}>
              {s.value} {s.label.replace(/^./, (c) => c.toUpperCase())}
            </li>
          ))}
        </ul>
      </Section>

      {/* Testimonials */}
      <Testimonials />
    </>
  );
}