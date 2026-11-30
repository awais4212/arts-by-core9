import Link from "next/link";
import { Section, Eyebrow, Button } from "@/components/ui";
import WorldMap from "@/components/WorldMap";
import Globe from "@/components/Globe";
import { getLocation } from "@/lib/locations";

export const metadata = {
  title: "Design Studio Locations | Arts by Core9",
  description:
    "Arts by Core9 creates custom logos, banners, Twitch panels and book covers for clients in San José, San Francisco, Los Angeles, New York City, Houston, Dallas, Austin, Chicago, Miami, Florida, Delaware, Norway, the United Kingdom, Australia (Sydney, Melbourne, Brisbane, Perth and more) and New Zealand (Auckland, Hamilton, Lower Hutt, Dunedin).",
  alternates: { canonical: "/locations" },
};

// "slugs" groups use one card per location.
// "country" groups use one card per city listed in that country's `cities`,
// each with its own photo (cityImages) and a link to the country page.
const GROUPS = [
  {
    title: "United States",
    slugs: [
      "san-francisco",
      "new-york",
      "houston",
      "miami",
      "dallas",
      "los-angeles",
      "austin",
      "chicago",
      "san-jose",
      "florida",
      "delaware",
    ],
  },
  { title: "Middle East", slugs: ["dubai", "saudi-arabia", "qatar", "bahrain"] },
  { title: "Europe", slugs: ["uk", "norway"] },
  { title: "Australia", country: "australia" },
  { title: "New Zealand", country: "new-zealand" },
];

// One location -> one card
const fromLocation = (loc) => ({
  key: loc.slug,
  name: loc.name,
  href: `/locations/${loc.slug}`,
  image: loc.image,
});

// One country -> one card per city
function fromCountry(slug) {
  const country = getLocation(slug);
  if (!country) return [];
  return (country.cities || []).map((city) => ({
    key: `${slug}-${city}`,
    name: city,
    href: `/locations/${slug}`,
    image: country.cityImages?.[city] || country.image,
  }));
}

function CityCard({ item }) {
  const photo = item.image ? `url("${item.image}"), ` : "";
  return (
    <li className="relative h-[104px]">
      <Link
        href={item.href}
        className="group absolute inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0b0b0b] transition duration-300 hover:z-20 hover:border-[#E4001B] hover:shadow-[0_14px_36px_rgba(228,0,27,0.28)]"
      >
        <span className="relative flex h-12 items-center justify-center bg-[#E4001B] transition-all duration-500 group-hover:h-32">
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.35), rgba(0,0,0,0) 60%), ${photo}linear-gradient(135deg, #1a0006, #5a0010)`,
            }}
          />
          <span className="relative z-10 px-2 text-center text-xl font-bold text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.55)]">
            {item.name}
          </span>
        </span>
        <span className="flex min-h-[56px] items-center justify-center px-3 text-center text-xs leading-snug text-white/75">
          Art &amp; Design Studio in {item.name}
        </span>
      </Link>
    </li>
  );
}

export default function Locations() {
  const groups = GROUPS.map((g) => ({
    title: g.title,
    items: g.country
      ? fromCountry(g.country)
      : g.slugs.map(getLocation).filter(Boolean).map(fromLocation),
  })).filter((g) => g.items.length);

  return (
    <>
      {/* Hero with interactive globe */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Eyebrow>WHERE WE WORK</Eyebrow>
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] sm:text-6xl">
              Design that travels,
              <br />
              <span className="text-[#E4001B]">wherever you are.</span>
            </h1>
            <p className="mt-6 max-w-[480px] text-sm leading-relaxed text-white/60">
              We are an online-first art and design studio, creating logos, banners, Twitch panels
              and book covers for clients around the world.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact">Start a project →</Button>
              <Button href="#locations" variant="outline">
                Find your city
              </Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[560px]">
            <Globe />
            <p className="mt-2 text-center text-xs text-white/40">
              Drag to rotate · click a pin to open a location
            </p>
          </div>
        </div>
      </Section>

      {/* Global footprint */}
      <Section>
        <div className="text-center">
          <h2 className="text-3xl font-bold sm:text-5xl">
            Our <span className="text-[#E4001B]">Global</span> Footprint
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/60">
            Arts by Core9 works with creators, authors and brands across the United States,
            Europe, Australia and New Zealand.
          </p>
        </div>
        <div className="mx-auto mt-14 max-w-5xl">
          <WorldMap variant="footprint" />
        </div>
      </Section>

      {/* Location groups */}
      <Section>
        <div id="locations" className="space-y-24">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="flex items-center gap-6">
                <span className="h-px flex-1 bg-white/15" />
                <h2 className="text-2xl font-bold sm:text-3xl">{g.title}</h2>
                <span className="h-px flex-1 bg-white/15" />
              </div>
              <ul className="mt-24 grid gap-x-6 gap-y-24 sm:grid-cols-2 lg:grid-cols-4">
                {g.items.map((item) => (
                  <CityCard key={item.key} item={item} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="!py-12">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <p className="text-lg text-white/70">Don&apos;t see your city? We work with clients everywhere.</p>
          <Button href="/contact">Start a project →</Button>
        </div>
      </Section>
    </>
  );
}