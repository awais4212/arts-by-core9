import Link from "next/link";
import Image from "next/image";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import { PORTFOLIO } from "@/lib/portfolio";

export const metadata = {
  title: "Products & Solutions — Arts by Core9",
  description:
    "Brand starter kits, digital launch packs and illustration libraries from Arts by Core9, made to help brands move forward.",
  alternates: { canonical: "/products" },
};

const pick = (cat, i) => PORTFOLIO.filter((p) => p.category === cat)[i];

// Each card shows a collage of real portfolio images.
// "wide" makes the first image span the full width of the collage.
const PRODUCT_CARDS = [
  {
    title: "Brand starter kit",
    sub: "Identity essentials for new ventures",
    href: "/our-work?cat=logos",
    wide: false,
    images: [pick("logos", 0), pick("logos", 1), pick("logos", 3), pick("logos", 8)],
  },
  {
    title: "Digital launch pack",
    sub: "A complete campaign-ready toolkit",
    href: "/our-work?cat=banners",
    wide: true,
    images: [pick("banners", 2), pick("twitch", 1), pick("banners", 3)],
  },
  {
    title: "Illustration library",
    sub: "Distinctive visual assets",
    href: "/our-work?cat=covers",
    wide: false,
    images: [pick("covers", 1), pick("twitch", 0), pick("covers", 2), pick("covers", 0)],
  },
];

function Collage({ images, wide, title }) {
  return (
    <div className="grid aspect-[4/3] grid-cols-2 grid-rows-2 gap-1 bg-[#0b0b0d] p-1">
      {images.map((img, i) => (
        <div
          key={img.id}
          className={`relative overflow-hidden rounded-xl ${wide && i === 0 ? "col-span-2" : ""}`}
          style={{ background: img.bg === "light" ? "#f1f1f1" : "#1a1a1e" }}
        >
          <Image
            src={img.src}
            alt={`${title} sample: ${img.title}`}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ))}
    </div>
  );
}

export default function Products() {
  return (
    <>
      <PageHero
        eyebrow="PRODUCTS & SOLUTIONS"
        lines={["Designed to make", "your next idea real."]}
        text="Thoughtful creative products and digital experiences built to help brands move forward."
      />

      <Section>
        <Eyebrow>EXPLORE PRODUCTS</Eyebrow>
        <Heading>Tools for ambitious brands</Heading>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {PRODUCT_CARDS.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/30"
            >
              <Collage images={p.images} wide={p.wide} title={p.title} />
              <div className="p-5">
                <h3 className="text-base font-semibold">{p.title}</h3>
                <p className="mt-1 text-xs text-white/50">{p.sub}</p>
                <p className="mt-4 text-xs font-semibold text-[#E4001B]">View samples →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section>
        <Eyebrow>NEED SOMETHING CUSTOM?</Eyebrow>
        <Heading>Your idea. Our craft.</Heading>
        <div className="mt-8">
          <Button href="/contact">Talk to our team →</Button>
        </div>
      </Section>
    </>
  );
}