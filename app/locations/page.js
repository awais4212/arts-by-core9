import Link from "next/link";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import { LOCATIONS } from "@/lib/locations";

export const metadata = {
  title: "Design Studio Locations | Arts by Core9",
  description:
    "Arts by Core9 creates custom logos, banners, Twitch panels and book covers for clients in Dallas, Austin, Florida, Los Angeles, San Francisco, Delaware, Saudi Arabia, Dubai and Norway.",
  alternates: { canonical: "/locations" },
};

export default function Locations() {
  return (
    <>
      <PageHero
        eyebrow="WHERE WE WORK"
        lines={["Design that travels,", "wherever you are."]}
        text="We are an online-first art and design studio, creating logos, banners, Twitch panels and book covers for clients around the world."
      />

      <Section>
        <Eyebrow>OUR LOCATIONS</Eyebrow>
        <Heading>Find your city</Heading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((l) => (
            <Link
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="group rounded-2xl border border-white/10 bg-[#131316] p-6 transition hover:border-white/30"
            >
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#E4001B]">{l.area}</p>
              <h3 className="mt-3 text-xl font-semibold">{l.name}</h3>
              <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/55">{l.intro}</p>
              <p className="mt-5 text-xs font-semibold text-[#E4001B]">
                Design services in {l.name} →
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-12">
          <Button href="/contact">Start a project →</Button>
        </div>
      </Section>
    </>
  );
}