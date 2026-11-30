import Link from "next/link";
import { MAP_W, MAP_H, project, BASE_DOTS, US_DOTS, EU_DOTS } from "@/lib/world-dots";
import { LOCATIONS } from "@/lib/locations";
import { GEO } from "@/lib/location-geo";

// Australia and New Zealand are highlighted by picking their dots out of the base map
function dotsInBox(x0, x1, y0, y1) {
  let out = "";
  for (const m of BASE_DOTS.matchAll(/M([\d.]+) ([\d.]+)h0/g)) {
    const x = Number(m[1]);
    const y = Number(m[2]);
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) out += m[0];
  }
  return out;
}
const AU_DOTS = dotsInBox(790, 905, 266, 346);
const NZ_DOTS = dotsInBox(930, 975, 320, 375);

// Callouts for the footprint variant: label sits at `top` (%), line runs down to the region
const CALLOUTS = [
  { label: "United States", lon: -98, lat: 39, top: 2 },
  { label: "Europe · UK & Norway", lon: 5, lat: 56, top: 0 },
  { label: "Australia & New Zealand", lon: 134, lat: -25, top: 56 },
];

const at = (lon, lat) => {
  const [x, y] = project(lon, lat);
  return { x: (x / MAP_W) * 100, y: (y / MAP_H) * 100 };
};

// Where the label's box sits relative to its anchor point
const SIDE_X = { l: "-100%", r: "0%", c: "-50%" };

// One pin per location that has coordinates, plus one pin per city listed in `cities`
// (city coordinates live in GEO under "<country-slug>:<city-slug>"; they link to the country page)
const PINS = LOCATIONS.flatMap((l) => {
  const out = [];
  if (GEO[l.slug]) {
    out.push({ key: l.slug, href: `/locations/${l.slug}`, name: l.name, area: l.area, hq: l.hq, g: GEO[l.slug] });
  }
  for (const city of l.cities || []) {
    const key = `${l.slug}:${city.toLowerCase().replace(/\s+/g, "-")}`;
    if (GEO[key]) {
      out.push({ key, href: `/locations/${l.slug}`, name: city, area: l.name, g: GEO[key] });
    }
  }
  return out;
});

function Pin({ pin }) {
  const g = pin.g;
  const { x, y } = at(g.lon, g.lat);

  // label: [dx, dy, side] = offset (px) from the pin head to the label anchor.
  // side: "l" label sits left of the anchor, "r" right of it, "c" centred on it.
  const [dx, dy, side] = g.label || [0, -34, "c"];
  const len = Math.hypot(dx, dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const labelAbove = side === "c" && dy < 0; // then the hover card opens below the pin

  return (
    <Link
      href={pin.href}
      aria-label={`${pin.name} location`}
      className="group absolute z-10 outline-none hover:z-30 focus-visible:z-30"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(calc(-50% + ${g.nx || 0}px), calc(-100% + ${g.ny || 0}px))`,
      }}
    >
      <span className="map-ping absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4001B]/60 lg:h-4 lg:w-4" />
      <svg
        viewBox="0 0 20 28"
        aria-hidden="true"
        className="relative h-[26px] w-[19px] origin-bottom drop-shadow-[0_2px_6px_rgba(228,0,27,0.6)] transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125 lg:h-[34px] lg:w-6"
      >
        <path d="M10 0C4.5 0 0 4.4 0 9.9 0 17 10 28 10 28s10-11 10-18.1C20 4.4 15.5 0 10 0z" fill="#E4001B" />
        <circle cx="10" cy="10" r="3.6" fill="#fff" />
      </svg>

      {/* Permanent name label (large screens) with a thin line back to the pin */}
      <span className="absolute left-1/2 top-[36%] block h-0 w-0">
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 -z-10 hidden h-px origin-left bg-gradient-to-r from-[#E4001B] to-white/40 lg:block"
          style={{ width: len, transform: `rotate(${angle}deg)` }}
        />
        <span
          className={`absolute left-0 top-0 hidden whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-semibold leading-none shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-colors duration-200 lg:block xl:text-xs ${
            pin.hq
              ? "border-[#E4001B] bg-[#E4001B] text-white"
              : "border-white/15 bg-[#0b0b0d]/90 text-white group-hover:border-[#E4001B]"
          }`}
          style={{ transform: `translate(${SIDE_X[side]}, -50%) translate(${dx}px, ${dy}px)` }}
        >
          {pin.name}
        </span>
      </span>

      {/* Hover card */}
      <span
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#101012] px-3 py-2 text-left opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${
          labelAbove ? "top-full mt-2" : "bottom-full mb-2"
        }`}
      >
        <span className="block text-xs font-semibold text-white">{pin.name}</span>
        <span className="block text-[10px] text-white/55">{pin.area}</span>
        <span className="mt-1 block text-[10px] font-semibold text-[#E4001B]">View location →</span>
      </span>
    </Link>
  );
}

export default function WorldMap({ variant = "footprint", children }) {
  const home = variant === "home";

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        className="block w-full"
        role="img"
        aria-label="World map showing Arts by Core9 locations"
        fill="none"
        strokeLinecap="round"
        strokeWidth={home ? 5.4 : 4.8}
      >
        <path d={BASE_DOTS} stroke={home ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.16)"} />
        <g stroke="#E4001B" opacity={home ? 0.7 : 1}>
          <path d={US_DOTS} />
          <path d={EU_DOTS} />
          <path d={AU_DOTS} />
          <path d={NZ_DOTS} />
        </g>
      </svg>

      {home && PINS.map((p) => <Pin key={p.key} pin={p} />)}

      {!home &&
        CALLOUTS.map((c) => {
          const { x, y } = at(c.lon, c.lat);
          return (
            <div
              key={c.label}
              className="absolute flex -translate-x-1/2 flex-col items-center"
              style={{ left: `${x}%`, top: `${c.top}%`, height: `${y - c.top}%` }}
            >
              <span className="whitespace-nowrap text-[11px] font-semibold text-white sm:text-sm">
                {c.label}
              </span>
              <span className="mt-1 w-px flex-1 bg-gradient-to-b from-white/50 to-[#E4001B]" />
              <span className="h-2 w-2 rounded-full bg-[#E4001B] shadow-[0_0_10px_#E4001B]" />
            </div>
          );
        })}

      {children}

      <style>{`
        .map-ping { animation: map-ping 2.2s ease-out infinite; }
        @keyframes map-ping {
          0% { transform: translate(-50%, -50%) scale(0.6); opacity: 0.9; }
          100% { transform: translate(-50%, -50%) scale(3.2); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .map-ping { animation: none; } }
      `}</style>
    </div>
  );
}