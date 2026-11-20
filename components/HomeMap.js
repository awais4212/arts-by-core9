import Link from "next/link";
import { Section, Eyebrow, Heading, Button } from "@/components/ui";
import WorldMap from "@/components/WorldMap";
import { STATS } from "@/lib/data";
import { LOCATIONS } from "@/lib/locations";

const CARD_POS = [
  "left-[16%] top-[0%]",
  "right-[4%] top-[60%]",
  "left-[1%] bottom-[2%]",
];

const ICONS = [
  <path key="a" d="M16 11a4 4 0 1 0-8 0m-3 9a7 7 0 0 1 14 0" />,
  <path key="b" d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />,
  <path key="c" d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 3h6" />,
];

export default function HomeMap() {
  const stats = STATS.slice(0, 3);

  return (
    <Section>
      <div className="text-center">
        <Eyebrow>WHERE WE ARE</Eyebrow>
        <Heading>Based in San José. Working worldwide.</Heading>
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
          Arts by Core9 is headquartered in San José, California, with clients across the United
          States, the Middle East and Europe. We work in every time zone, so your project keeps
          moving wherever you are. Hover a pin to explore a location.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/locations">View our Locations →</Button>
          <Button href="/contact" variant="outline">
            Start a Project
          </Button>
        </div>
      </div>

      <div className="relative mt-14 lg:-mx-10 xl:-mx-16">
        <WorldMap variant="home">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`absolute ${CARD_POS[i]} hidden items-center gap-3 rounded-xl border border-white/10 bg-[#101012]/95 px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur sm:flex`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E4001B]">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[i]}
                </svg>
              </span>
              <span>
                <span className="block text-lg font-semibold leading-none">{s.value}</span>
                <span className="mt-1 block text-xs text-white/55">
                  {s.label.replace(/^./, (c) => c.toUpperCase())}
                </span>
              </span>
            </div>
          ))}
        </WorldMap>
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-3">
        {LOCATIONS.map((l) => (
          <li key={l.slug}>
            <Link
              href={`/locations/${l.slug}`}
              className={`inline-block rounded-full px-4 py-2 text-xs transition ${
                l.hq
                  ? "bg-[#E4001B] font-semibold text-white hover:bg-[#c40017]"
                  : "border border-white/15 text-white/75 hover:border-[#E4001B] hover:text-white"
              }`}
            >
              {l.name}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}