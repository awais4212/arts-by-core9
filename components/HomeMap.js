import { Section, Eyebrow, Heading, Button } from "@/components/ui";
import WorldMap from "@/components/WorldMap";
import { STATS } from "@/lib/data";

// Stat cards sit in the empty ocean along the bottom edge:
// South Pacific, South Atlantic and Indian Ocean. They never cover land or a pin.
const CARD_POS = [
  "left-[1.5%] bottom-[2%]",
  "left-[35%] bottom-[2%]",
  "left-[62%] bottom-[2%]",
];

const ICONS = [
  <path key="a" d="M16 11a4 4 0 1 0-8 0m-3 9a7 7 0 0 1 14 0" />,
  <path key="b" d="m12 3 2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z" />,
  <path key="c" d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 3h6" />,
];

export default function HomeMap() {
  const stats = STATS.slice(0, 3);

  return (
    <>
      {/* Heading block: no bottom padding so the map sits right under the buttons */}
      <Section className="!pb-0">
        <div className="text-center">
          <Eyebrow>WHERE WE ARE</Eyebrow>
          <Heading>Based in San José. Working worldwide.</Heading>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/60">
            Arts by Core9 is headquartered in San José, California, with clients across the United
            States, Europe, Australia and New Zealand. We work in every time zone, so your project
            keeps moving wherever you are. Hover a pin to explore a location.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/locations">View our Locations →</Button>
            <Button href="/contact" variant="outline">
              Start a Project
            </Button>
          </div>
        </div>
      </Section>

      {/* Map: full width (up to 1900px), tight spacing, no side or vertical dead space */}
      <div className="relative mx-auto mt-4 w-full max-w-[1900px] px-2 pb-4 sm:px-4 lg:mt-2 lg:px-6">
        <WorldMap variant="home">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`absolute ${CARD_POS[i]} hidden items-center gap-3 rounded-xl border border-white/10 bg-[#101012]/90 px-3 py-2.5 shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur sm:flex lg:gap-4 lg:px-5 lg:py-3.5`}
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4001B] lg:h-11 lg:w-11">
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-white lg:h-6 lg:w-6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[i]}
                </svg>
              </span>
              <span>
                <span className="block text-base font-semibold leading-none lg:text-2xl">{s.value}</span>
                <span className="mt-1 block text-[11px] text-white/55 lg:mt-1.5 lg:text-sm">
                  {s.label.replace(/^./, (c) => c.toUpperCase())}
                </span>
              </span>
            </div>
          ))}
        </WorldMap>
      </div>
    </>
  );
}