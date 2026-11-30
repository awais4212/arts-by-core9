import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Section, Eyebrow, Button } from "@/components/ui";
import { LOCATIONS, getLocation } from "@/lib/locations";

// Pre-build every city page
export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

// Next.js 16: params is a Promise
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};
  return {
    title: `Art & Design Studio in ${loc.name} | Arts by Core9`,
    description: loc.intro,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: `Art & Design Studio in ${loc.name} | Arts by Core9`,
      description: loc.intro,
      images: loc.image ? [loc.image] : [],
    },
  };
}

function LocationSkeleton() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-4">
          <div className="h-4 w-40 animate-pulse rounded bg-white/10" />
          <div className="h-16 w-full max-w-[420px] animate-pulse rounded bg-white/10" />
          <div className="h-20 w-full max-w-[520px] animate-pulse rounded bg-white/10" />
        </div>
        <div className="aspect-[4/3] w-full animate-pulse rounded-2xl bg-white/10" />
      </div>
    </Section>
  );
}

// Page shell: no runtime data, so it prerenders instantly
export default function LocationPage({ params }) {
  return (
    <Suspense fallback={<LocationSkeleton />}>
      <LocationContent params={params} />
    </Suspense>
  );
}

// Reads params (runtime data), so it lives inside Suspense
async function LocationContent({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const others = LOCATIONS.filter((l) => l.slug !== loc.slug);

  return (
    <>
      {/* Hero */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>
              {loc.area.toUpperCase()}
              {loc.hq ? " · OUR STUDIO" : ""}
            </Eyebrow>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">
              Art &amp; Design Studio
              <br />
              in <span className="text-[#E4001B]">{loc.name}</span>
            </h1>
            <p className="mt-6 max-w-[520px] text-sm leading-relaxed text-white/60">{loc.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Start a project →</Button>
              <Button href="/our-work" variant="outline">
                See our work
              </Button>
            </div>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#1a0006] to-[#5a0010]">
            {loc.image && (
              <Image
                src={loc.image}
                alt={`Art and design studio in ${loc.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
            />
          </div>
        </div>
      </Section>

      {/* What we do here */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Design for <span className="text-[#E4001B]">{loc.name}</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-white/65">{loc.angle}</p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/15 bg-[#0b0b0b] p-6">
              <h3 className="text-lg font-semibold">Who we work with</h3>
              <ul className="mt-4 space-y-3">
                {loc.audiences.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-sm text-white/75">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B] shadow-[0_0_8px_#E4001B]" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Main cities (Australia, New Zealand) */}
            {loc.cities && (
              <div className="rounded-2xl border border-white/15 bg-[#0b0b0b] p-6">
                <h3 className="text-lg font-semibold">Cities we serve</h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  {loc.cities.map((city) => (
                    <li key={city} className="flex items-center gap-3 text-sm text-white/75">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B] shadow-[0_0_8px_#E4001B]" />
                      {city}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Other locations */}
      <Section>
        <h2 className="text-2xl font-bold sm:text-3xl">Other locations</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            href="/locations"
            className="rounded-full border border-[#E4001B] px-4 py-2 text-sm font-semibold text-[#E4001B]"
          >
            All locations →
          </Link>
          {others.map((l) => (
            <Link
              key={l.slug}
              href={`/locations/${l.slug}`}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-[#E4001B] hover:text-white"
            >
              {l.name}
            </Link>
          ))}
        </div>
      </Section>

      <Section className="!py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="text-lg text-white/70">
            Ready to start a project in {loc.name}? Tell us what you need.
          </p>
          <Button href="/contact">Start a project →</Button>
        </div>
      </Section>
    </>
  );
}