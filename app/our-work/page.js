import { Suspense } from "react";
import Link from "next/link";
import { PageHero, Section, Eyebrow, Heading } from "@/components/ui";
import SafeImage from "@/components/SafeImage";
import LegacyWorkRedirect from "@/components/LegacyWorkRedirect";
import { WORK_CATEGORIES } from "@/lib/work";

export const metadata = {
  title: "Portfolio — Artworks, Animations, Comics, Website Design, Twitch & More | Arts by Core9",
  description:
    "Browse the Arts by Core9 portfolio by category: artworks, animations, comics, websites, Twitch stuff, video editing and social media.",
  alternates: { canonical: "/our-work" },
};

export default function Portfolio() {
  const wideLast = WORK_CATEGORIES.length % 3 === 1;

  return (
    <>
      {/* Sends old ?cat= links to the new category pages */}
      <Suspense fallback={null}>
        <LegacyWorkRedirect />
      </Suspense>

      <PageHero
        eyebrow="PORTFOLIO"
        lines={["Work that makes", "people look twice."]}
        text="Pick a category to see what we have made."
      />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>OUR WORK</Eyebrow>
            <Heading>Browse by category</Heading>
          </div>
          <p className="text-sm text-white/60">
            Love what you see?{" "}
            <Link href="/contact" className="font-semibold text-[#E4001B] underline-offset-4 hover:underline">
              Get yourself one!
            </Link>
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WORK_CATEGORIES.map((c, i) => {
            const wide = wideLast && i === WORK_CATEGORIES.length - 1;
            return (
              <Link
                key={c.slug}
                href={`/our-work/${c.slug}`}
                className={`group relative block aspect-[16/11] overflow-hidden rounded-3xl border border-white/10 bg-[#131316] transition hover:border-white/30 ${
                  wide ? "lg:col-span-3 lg:aspect-[21/7]" : ""
                }`}
              >
                <SafeImage
                  src={c.image}
                  alt={`${c.title} portfolio`}
                  className="transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/10 to-black/70" />

                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.1em] text-white/70">Category</p>
                    <h3 className="mt-1 text-3xl font-semibold tracking-tight md:text-4xl">{c.title}</h3>
                  </div>
                  <span className="ml-auto inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-black transition group-hover:bg-[#E4001B] group-hover:text-white">
                    Check it out
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>
    </>
  );
}