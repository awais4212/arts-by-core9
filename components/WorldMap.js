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
// New Zealand has only 8 dots in the base map, so a few extra ones are added on the same grid
// to fill out the North and South Islands. Delete NZ_EXTRA to go back to the original shape.
const NZ_EXTRA = "M963.3 331.9h0M963.3 343.4h0M946.7 349.2h0M950.0 355.0h0M946.7 360.7h0M943.3 366.5h0";
const NZ_DOTS = dotsInBox(930, 975, 320, 375) + NZ_EXTRA;

// The footprint variant shows the whole 1000x400 canvas.
// The home variant is cropped to where the dots really are (no empty margins).
const FULL_VIEW = { x: 0, y: 0, w: MAP_W, h: MAP_H };
const HOME_VIEW = { x: 8, y: 0, w: 968, h: 386 };

// Callouts for the footprint variant: label sits at `top` (%), line runs down to the region
const CALLOUTS = [
  { label: "United States", lon: -98, lat: 39, top: 2 },
  { label: "Europe · UK & Norway", lon: 5, lat: 56, top: 0 },
  { label: "Australia & New Zealand", lon: 134, lat: -25, top: 56 },
];

// Home variant: small country tags in the ocean under Oceania.
// `shift` moves the tag horizontally relative to its anchor (-50% = centred, -100% = ends at it).
const REGION_TAGS = [
  { label: "Australia", lon: 126, lat: -47.5, shift: "-50%" },
  { label: "New Zealand", lon: 177, lat: -49, shift: "-100%" },
];

// Position (in %) of a lon/lat inside a given view of the map
const at = (lon, lat, v = FULL_VIEW) => {
  const [x, y] = project(lon, lat);
  return { x: ((x - v.x) / v.w) * 100, y: ((y - v.y) / v.h) * 100 };
};

// One pin per location that has coordinates, plus one small-dot pin per city / nation:
//  - cities listed in a location's `cities` (Australia, New Zealand)
//  - any extra GEO key "<country-slug>:<name>" that has a `name` (England, Scotland, ...)
// All of these link to their country page.
const PINS = LOCATIONS.flatMap((l) => {
  const out = [];
  if (GEO[l.slug]) {
    out.push({ key: l.slug, href: `/locations/${l.slug}`, name: l.name, area: l.area, hq: l.hq, g: GEO[l.slug] });
  }
  for (const city of l.cities || []) {
    const key = `${l.slug}:${city.toLowerCase().replace(/\s+/g, "-")}`;
    if (GEO[key]) {
      out.push({ key, href: `/locations/${l.slug}`, name: city, area: l.name, g: GEO[key], city: true });
    }
  }
  return out;
});
{
  const used = new Set(PINS.map((p) => p.key));
  for (const [key, g] of Object.entries(GEO)) {
    if (!key.includes(":") || used.has(key) || !g.name) continue;
    const loc = LOCATIONS.find((l) => l.slug === key.split(":")[0]);
    if (loc) PINS.push({ key, href: `/locations/${loc.slug}`, name: g.name, area: loc.name, g, city: true });
  }
}

// Name tag position classes, per marker type.
// Sides: t = above the marker, b = below it, l = left of it, r = right of it.
const PLACE_PIN = {
  t: "bottom-full left-1/2 -translate-x-1/2 mb-1",
  b: "top-full left-1/2 -translate-x-1/2 mt-1",
  l: "right-full top-[40%] -translate-y-1/2 mr-1.5",
  r: "left-full top-[40%] -translate-y-1/2 ml-1.5",
};
const PLACE_DOT = {
  t: "bottom-full left-1/2 -translate-x-1/2 -mb-[3px]",
  b: "top-full left-1/2 -translate-x-1/2 -mt-[3px]",
  l: "right-full top-1/2 -translate-y-1/2 -mr-[3px]",
  r: "left-full top-1/2 -translate-y-1/2 -ml-[3px]",
};
// Big pins show names from lg up; the dense city dots only from 2xl, where there is room
const SHOW_PIN = "lg:block";
const SHOW_DOT = "min-[1536px]:block";

function NameTag({ pin, side, ox, oy, dot }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute hidden ${dot ? SHOW_DOT : SHOW_PIN} ${(dot ? PLACE_DOT : PLACE_PIN)[side]}`}
    >
      <span
        className={`block whitespace-nowrap rounded border px-1.5 py-[3px] text-[10px] font-semibold leading-none shadow-[0_3px_10px_rgba(0,0,0,0.45)] transition-colors duration-200 xl:text-[11px] ${
          pin.hq
            ? "border-[#E4001B] bg-[#E4001B] text-white"
            : "border-white/10 bg-[#0b0b0d]/80 text-white/90 group-hover:border-[#E4001B] group-hover:text-white"
        }`}
        style={ox || oy ? { transform: `translate(${ox || 0}px, ${oy || 0}px)` } : undefined}
      >
        {pin.name}
      </span>
    </span>
  );
}

function HoverCard({ pin, below }) {
  return (
    <span
      className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#101012] px-3 py-2 text-left opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${
        below ? "top-full mt-3" : "bottom-full mb-3"
      }`}
    >
      <span className="block text-xs font-semibold text-white">{pin.name}</span>
      <span className="block text-[10px] text-white/55">{pin.area}</span>
      <span className="mt-1 block text-[10px] font-semibold text-[#E4001B]">View location →</span>
    </span>
  );
}

function Pin({ pin }) {
  const g = pin.g;
  const { x, y } = at(g.lon, g.lat, HOME_VIEW);
  // label: [side, ox, oy]  side = "t" | "b" | "l" | "r"; ox / oy = optional extra pixel nudge
  const [side = "t", ox = 0, oy = 0] = g.label || [];

  // Small dot marker for city pins: keeps Australia, New Zealand and the UK readable
  if (pin.city) {
    return (
      <Link
        href={pin.href}
        aria-label={`${pin.name} location`}
        className="group absolute z-10 flex h-5 w-5 items-center justify-center outline-none hover:z-30 focus-visible:z-30"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          transform: `translate(calc(-50% + ${g.nx || 0}px), calc(-50% + ${g.ny || 0}px))`,
        }}
      >
        {g.small ? (
          // Tiny white dot with a thin red ring: leaves the land dots underneath visible (New Zealand)
          <span className="block h-[5px] w-[5px] rounded-full bg-white shadow-[0_0_0_1.5px_rgba(228,0,27,0.95)] transition-transform duration-200 group-hover:scale-[2] group-focus-visible:scale-[2] lg:h-[6px] lg:w-[6px]" />
        ) : (
          <span className="block h-[7px] w-[7px] rounded-full border border-white bg-[#E4001B] shadow-[0_0_6px_rgba(228,0,27,0.9)] transition-transform duration-200 group-hover:scale-[1.8] group-focus-visible:scale-[1.8] lg:h-[9px] lg:w-[9px]" />
        )}
        <NameTag pin={pin} side={side} ox={ox} oy={oy} dot />
        <HoverCard pin={pin} below={side === "t"} />
      </Link>
    );
  }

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
      <span className="map-ping absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4001B]/50 lg:h-3 lg:w-3" />
      <svg
        viewBox="0 0 20 28"
        aria-hidden="true"
        className="relative h-[20px] w-[14px] origin-bottom drop-shadow-[0_1px_4px_rgba(228,0,27,0.5)] transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125 lg:h-[26px] lg:w-[18px]"
      >
        <path d="M10 0C4.5 0 0 4.4 0 9.9 0 17 10 28 10 28s10-11 10-18.1C20 4.4 15.5 0 10 0z" fill="#E4001B" />
        <circle cx="10" cy="10" r="3.6" fill="#fff" />
      </svg>

      <NameTag pin={pin} side={side} ox={ox} oy={oy} />
      <HoverCard pin={pin} below={side === "t"} />
    </Link>
  );
}

export default function WorldMap({ variant = "footprint", children }) {
  const home = variant === "home";
  const v = home ? HOME_VIEW : FULL_VIEW;

  return (
    <div className="relative w-full">
      <svg
        viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`}
        className="block w-full"
        role="img"
        aria-label="World map showing Arts by Core9 locations"
        fill="none"
        strokeLinecap="round"
        strokeWidth={home ? 5.8 : 4.8}
      >
        <path d={BASE_DOTS} stroke={home ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.16)"} />
        <g stroke="#E4001B" opacity={home ? 0.95 : 1}>
          <path d={US_DOTS} />
          <path d={EU_DOTS} />
          <path d={AU_DOTS} />
          <path d={NZ_DOTS} />
        </g>
      </svg>

      {home && PINS.map((p) => <Pin key={p.key} pin={p} />)}

      {home &&
        REGION_TAGS.map((t) => {
          const { x, y } = at(t.lon, t.lat, HOME_VIEW);
          return (
            <span
              key={t.label}
              aria-hidden
              className="pointer-events-none absolute hidden whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-white/70 sm:block lg:text-xs"
              style={{ left: `${x}%`, top: `${y}%`, transform: `translateX(${t.shift})` }}
            >
              {t.label}
            </span>
          );
        })}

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
          0% { transform: translate(-50%, -50%) scale(0.6); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) { .map-ping { animation: none; } }
      `}</style>
    </div>
  );
}