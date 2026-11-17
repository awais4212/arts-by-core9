import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHero, Section, Eyebrow, Heading, Button } from "@/components/ui";
import { LOCATIONS, getLocation } from "@/lib/locations";
import { CATEGORIES, PORTFOLIO } from "@/lib/portfolio";
import { SITE_URL, SITE_NAME } from "@/lib/site";

export function generateStaticParams() {
  return LOCATIONS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) return {};

  const title = `Logo, Banner & Cover Design in ${loc.name} | ${SITE_NAME}`;
  const description = `Custom logos, banners, Twitch panels and book covers for ${loc.name} brands, creators and authors. Work with ${SITE_NAME} online and start today.`;

  return {
    title,
    description,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title,
      description,
      url: `/locations/${loc.slug}`,
      siteName: SITE_NAME,
      type: "website",
    },
  };
}

// The page itself only sets up the Suspense boundary
export default function LocationPage({ params }) {
  return (
    <Suspense fallback={<div className="min-h-[70vh]" />}>
      <LocationContent params={params} />
    </Suspense>
  );
}

async function LocationContent({ params }) {
  const { slug } = await params;
  const loc = getLocation(slug);
  if (!loc) notFound();

  const url = `${SITE_URL}/locations/${loc.slug}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_NAME} — design services in ${loc.name}`,
    url,
    areaServed: loc.name,
    serviceType: "Logo design, banner design, Twitch panel design, book cover design",
    parentOrganization: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
      { "@type": "ListItem", position: 3, name: loc.name, item: url },
    ],
  };

  return (
    <>
      {[serviceSchema, breadcrumbSchema].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <PageHero
        eyebrow={`DESIGN STUDIO · ${loc.name.toUpperCase()}`}
        lines={["Logo, banner & book", `cover design in ${loc.name}.`]}
        text={loc.intro}
      >
        <Button href="/contact">Get a free quote →</Button>
        <Button href="/our-work" variant="outline">
          See our work
        </Button>
      </PageHero>

      {/* Intro + audiences */}
      <Section>
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-white/50">
          <Link href="/" className="hover:text-white">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/locations" className="hover:text-white">Locations</Link>
          <span className="mx-2">/</span>
          <span className="text-white/80">{loc.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>CREATIVE STUDIO FOR {loc.name.toUpperCase()}</Eyebrow>
            <Heading>Artwork that helps {loc.name} brands get noticed.</Heading>
            <p className="mt-5 max-w-[520px] text-sm leading-relaxed text-white/60">{loc.angle}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#131316] p-7">
            <h3 className="text-lg font-semibold">Who we work with in {loc.name}</h3>
            <ul className="mt-5 space-y-3">
              {loc.audiences.map((a) => (
                <li key={a} className="flex items-center gap-3 text-sm text-white/75">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B]" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section>
        <Eyebrow>OUR SERVICES</Eyebrow>
        <Heading>What we can create for you in {loc.name}</Heading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((c) => {
            const img = PORTFOLIO.filter((p) => p.category === c.id)[c.preview[0]];
            return (
              <Link
                key={c.id}
                href={`/our-work?cat=${c.id}`}
                className="group block overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/30"
              >
                <div className="relative aspect-[4/3] bg-[#1a1a1e]">
                  <Image
                    src={img.src}
                    alt={`${c.label} for ${loc.name} clients`}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-semibold">{c.label}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/55">{c.desc}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* Other locations */}
      <Section>
        <Eyebrow>ALSO SERVING</Eyebrow>
        <Heading>More locations</Heading>
        <ul className="mt-8 flex flex-wrap gap-3">
          {LOCATIONS.filter((l) => l.slug !== loc.slug).map((l) => (
            <li key={l.slug}>
              <Link
                href={`/locations/${l.slug}`}
                className="inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/75 transition hover:border-[#E4001B] hover:text-white"
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* CTA */}
      <Section>
        <Eyebrow>LET&apos;S CREATE TOGETHER</Eyebrow>
        <Heading>Ready to start your project in {loc.name}?</Heading>
        <p className="mt-4 max-w-[520px] text-sm text-white/60">
          Tell us what you are imagining and we will help bring it to life.
        </p>
        <div className="mt-8">
          <Button href="/contact">Start a conversation →</Button>
        </div>
      </Section>
    </>
  );
}