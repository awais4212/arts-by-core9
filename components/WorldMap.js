import Link from "next/link";
import { MAP_W, MAP_H, project, BASE_DOTS, US_DOTS, EU_DOTS } from "@/lib/world-dots";
import { LOCATIONS } from "@/lib/locations";
import { GEO } from "@/lib/location-geo";

// New Zealand has only 8 dots in the base map, so a few extra ones are added on the same grid
// to fill out the North and South Islands. Delete NZ_EXTRA to go back to the original shape.
const NZ_EXTRA = "M963.3 331.9h0M963.3 343.4h0M946.7 349.2h0M950.0 355.0h0M946.7 360.7h0M943.3 366.5h0";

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

// Name tag overrides, keyed by the place name shown on the map.
// Format: [side, extra x px, extra y px]  side = "t" above, "b" below, "l" left, "r" right.
// Used to stop neighbouring labels from overlapping (this wins over lib/location-geo.js).
const LABEL_OVERRIDES = {
  "Los Angeles": ["l", 0, 0],
  Austin: ["l", 0, 0],
};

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

// ---------- Dot helpers ----------
const DOT_RE = /M([\d.]+) ([\d.]+)h0/g;
const parseDots = (s) => [...s.matchAll(DOT_RE)].map((m) => [Number(m[1]), Number(m[2]), m[0]]);
const inUS = (lon, lat) => lon >= -125 && lon <= -66 && lat >= 24 && lat <= 50;

// Convert map coordinates back to lon/lat (inverse of project)
const SCALE = project(1, 0)[0] - project(0, 0)[0];
const unproject = (x, y) => [(x - project(0, 0)[0]) / SCALE, (project(0, 0)[1] - y) / SCALE];

function inPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

// ---------- Middle East: dots that were missing from the base map ----------
// The base data has no dots between Africa and India (Arabian Peninsula, Iraq, southern Iran).
// They are generated here on the same dot grid, from rough land outlines [longitude, latitude].
const ME_LAND = [
  // Arabian Peninsula + Jordan, Iraq, Kuwait, Yemen, Oman, UAE, Qatar
  [[32.5, 31.5], [48.5, 31.5], [47.5, 30.2], [48.5, 29.0], [50.0, 26.5], [51.2, 25.3], [51.6, 24.2], [54.0, 24.1], [56.0, 25.5], [56.8, 24.5], [58.5, 23.6], [59.8, 22.5], [58.3, 20.5], [57.5, 18.7], [55.5, 17.0], [52.5, 16.2], [49.5, 14.6], [46.0, 13.2], [43.5, 12.7], [42.8, 14.5], [42.5, 16.5], [41.0, 19.5], [39.0, 22.0], [37.5, 25.0], [35.5, 27.5], [34.9, 29.4], [34.3, 31.0]],
  // Southern Iran (down to the Gulf of Oman)
  [[48.5, 31.5], [62, 31.5], [62, 25.3], [60.6, 25.3], [57.8, 25.6], [56.3, 27.0], [54.5, 26.7], [52, 27.5], [50.8, 28.9], [49.5, 29.9], [48.5, 30.3]],
];
// Dot rows between 31N and 10N; they alternate between two horizontal offsets (hex grid)
const ME_ROWS = [147.1, 152.9, 158.7, 164.4, 170.2, 176.0, 181.8, 187.5, 193.3, 199.1, 204.8];
const ME_DOTS = (() => {
  const step = 20 / 3; // horizontal spacing between dots
  let out = "";
  ME_ROWS.forEach((y, i) => {
    const offset = i % 2 === 0 ? 0.5 : 0;
    for (let k = 80; k <= 100; k++) {
      const x = (k + offset) * step;
      const [lon, lat] = unproject(x, y);
      if (ME_LAND.some((poly) => inPoly(lon, lat, poly))) out += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
    }
  });
  return out;
})();

// ---------- United States: only the states where we work are red ----------
// Dots that fall inside one of these (rough) state outlines turn red.
// Each outline is a list of [longitude, latitude] points. Add or delete entries to change states.
const US_STATES = [
  {
    name: "California",
    poly: [[-124.4, 42], [-120, 42], [-120, 39], [-114.6, 35], [-114.7, 32.7], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.5], [-122.5, 37.5], [-124.1, 40.3]],
  },
  {
    name: "Texas",
    poly: [[-106.6, 32], [-103, 32], [-103, 36.5], [-100, 36.5], [-100, 34.5], [-97, 33.8], [-94.5, 33.6], [-94, 31], [-93.8, 29.7], [-97, 27.8], [-97.2, 25.9], [-99.5, 27.5], [-101.4, 29.8], [-104.5, 29.6], [-106.6, 31.8]],
  },
  {
    name: "Florida",
    poly: [[-87.6, 30.3], [-85, 30.7], [-81.5, 30.7], [-80, 27], [-80.4, 25.2], [-81.8, 26], [-82.8, 28], [-83.5, 29.7], [-85.3, 29.7]],
  },
  {
    name: "New York",
    poly: [[-79.8, 42], [-79, 43.3], [-76.3, 43.6], [-74.7, 45], [-73.4, 45], [-73.3, 42], [-73.7, 41], [-72, 41], [-74, 40.5], [-75, 41.9]],
  },
  {
    name: "Illinois",
    poly: [[-91.5, 40.2], [-90.2, 42.5], [-87.5, 42.5], [-87.5, 39.5], [-88, 37.5], [-89.2, 37]],
  },
  {
    name: "Delaware",
    poly: [[-75.8, 39.8], [-75.4, 39.8], [-75, 38.5], [-75.8, 38.5]],
  },
];

// ---------- Which dots are red ----------
// Everything outside the US: exactly ONE red dot per location pin (England, Scotland, Wales,
// Northern Ireland, Norway, each Australian state, each New Zealand city...). Every pin gets its
// own dot. A pin with no land dot within MAX_PIN_DOT_DIST map units (e.g. Hobart) gets none.
const MAX_PIN_DOT_DIST = 12;

const ALL_DOTS = [
  ...parseDots(BASE_DOTS),
  ...parseDots(US_DOTS),
  ...parseDots(EU_DOTS),
  ...parseDots(NZ_EXTRA),
  ...parseDots(ME_DOTS),
];

const RED = (() => {
  const red = new Set();
  const usDots = parseDots(US_DOTS);

  // US: every dot inside a listed state
  for (const d of usDots) {
    const [lon, lat] = unproject(d[0], d[1]);
    if (US_STATES.some((s) => inPoly(lon, lat, s.poly))) red.add(d[2]);
  }

  for (const p of PINS) {
    const { lon, lat } = p.g;
    const [px, py] = project(lon, lat);

    if (inUS(lon, lat)) {
      // US safety net: the dot under every US pin is red (tiny states like Delaware)
      let best = null;
      let bestD = Infinity;
      for (const d of usDots) {
        const dist = Math.hypot(d[0] - px, d[1] - py);
        if (dist < bestD) {
          bestD = dist;
          best = d;
        }
      }
      if (best) red.add(best[2]);
      continue;
    }

    // Rest of the world: nearest dot not already used by another pin
    let best = null;
    let bestD = Infinity;
    for (const d of ALL_DOTS) {
      if (red.has(d[2])) continue;
      const dist = Math.hypot(d[0] - px, d[1] - py);
      if (dist < bestD) {
        bestD = dist;
        best = d;
      }
    }
    if (best && bestD <= MAX_PIN_DOT_DIST) red.add(best[2]);
  }
  return red;
})();

// Grey = every dot in the world that is not red (de-duplicated so nothing is drawn twice)
const GREY_DOTS = [...new Set(ALL_DOTS.map((d) => d[2]))].filter((s) => !RED.has(s)).join("");
const RED_DOTS = [...RED].join("");

// Name tag position classes (all markers are small dots).
// Sides: t = above the marker, b = below it, l = left of it, r = right of it.
const PLACE_DOT = {
  t: "bottom-full left-1/2 -translate-x-1/2 -mb-[3px]",
  b: "top-full left-1/2 -translate-x-1/2 -mt-[3px]",
  l: "right-full top-1/2 -translate-y-1/2 -mr-[3px]",
  r: "left-full top-1/2 -translate-y-1/2 -ml-[3px]",
};
// Main locations (US, Norway...) show names from lg up; the dense city dots only from 2xl, where there is room
const SHOW_BIG = "lg:block";
const SHOW_SMALL = "min-[1536px]:block";

function NameTag({ pin, side, ox, oy }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute hidden ${pin.city ? SHOW_SMALL : SHOW_BIG} ${PLACE_DOT[side]}`}
    >
      <span
        className={`block whitespace-nowrap rounded-md border px-2 py-1 text-[12px] font-semibold leading-none tracking-[0.01em] shadow-[0_4px_14px_rgba(0,0,0,0.55)] transition-colors duration-200 xl:text-[13px] min-[1536px]:text-[14px] ${
          pin.hq
            ? "border-[#E4001B] bg-[#E4001B] text-white"
            : "border-white/20 bg-[#0b0b0d]/90 text-white group-hover:border-[#E4001B]"
        }`}
        style={ox || oy ? { transform: `translate(${ox || 0}px, ${oy || 0}px)` } : undefined}
      >
        {pin.name}
      </span>
    </span>
  );
}

// Hover card. Instead of always being centred on its pin (which pushed pins near the left or
// right edge of the map past the edge of the page and created a horizontal scrollbar), the
// card's horizontal position is clamped so it always stays inside the map (see .map-tip below).
// `x` = the pin's position in % of the map width, `nx` = the pin's extra pixel nudge.
function HoverCard({ pin, below, x, nx }) {
  return (
    <span
      className={`map-tip pointer-events-none absolute left-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#101012] px-3.5 py-2.5 text-left opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${
        below ? "top-full mt-3" : "bottom-full mb-3"
      }`}
      style={{ "--px": x, "--nx": nx || 0 }}
    >
      <span className="block text-sm font-semibold text-white">{pin.name}</span>
      <span className="block text-xs text-white/60">{pin.area}</span>
      <span className="mt-1 block text-xs font-semibold text-[#E4001B]">View location →</span>
    </span>
  );
}

// Every location (US, Norway, UK, Australia, New Zealand...) uses the same small dot marker
function Pin({ pin }) {
  const g = pin.g;
  const { x, y } = at(g.lon, g.lat, HOME_VIEW);
  // label: [side, ox, oy]  side = "t" | "b" | "l" | "r"; ox / oy = optional extra pixel nudge
  const [side = "t", ox = 0, oy = 0] = LABEL_OVERRIDES[pin.name] || g.label || [];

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
      {/* Soft pulse behind the headquarters dot */}
      {pin.hq && (
        <span className="map-ping absolute left-1/2 top-1/2 h-3 w-3 rounded-full bg-[#E4001B]/50 lg:h-4 lg:w-4" />
      )}
      {g.small ? (
        // Tiny white dot with a thin red ring: leaves the land dots underneath visible (New Zealand)
        <span className="relative block h-[5px] w-[5px] rounded-full bg-white shadow-[0_0_0_1.5px_rgba(228,0,27,0.95)] transition-transform duration-200 group-hover:scale-[2] group-focus-visible:scale-[2] lg:h-[6px] lg:w-[6px]" />
      ) : (
        <span className="relative block h-[7px] w-[7px] rounded-full border border-white bg-[#E4001B] shadow-[0_0_6px_rgba(228,0,27,0.9)] transition-transform duration-200 group-hover:scale-[1.8] group-focus-visible:scale-[1.8] lg:h-[9px] lg:w-[9px]" />
      )}
      <NameTag pin={pin} side={side} ox={ox} oy={oy} />
      <HoverCard pin={pin} below={side === "t"} x={x} nx={g.nx} />
    </Link>
  );
}

export default function WorldMap({ variant = "footprint", children }) {
  const home = variant === "home";
  const v = home ? HOME_VIEW : FULL_VIEW;

  return (
    <div className={`relative w-full ${home ? "map-root" : ""}`}>
      <svg
        viewBox={`${v.x} ${v.y} ${v.w} ${v.h}`}
        className="block w-full"
        role="img"
        aria-label="World map showing Arts by Core9 locations"
        fill="none"
        strokeLinecap="round"
        strokeWidth={home ? 5.8 : 4.8}
      >
        {/* Grey dots: the whole world, every country */}
        <path d={GREY_DOTS} stroke={home ? "rgba(255,255,255,0.34)" : "rgba(255,255,255,0.16)"} />
        {/* Red dots: US states we work in + one dot per location elsewhere */}
        <path d={RED_DOTS} stroke="#E4001B" opacity={home ? 0.95 : 1} />
      </svg>

      {home && PINS.map((p) => <Pin key={p.key} pin={p} />)}

      {home &&
        REGION_TAGS.map((t) => {
          const { x, y } = at(t.lon, t.lat, HOME_VIEW);
          return (
            <span
              key={t.label}
              aria-hidden
              className="pointer-events-none absolute hidden whitespace-nowrap text-[11px] font-semibold uppercase tracking-wider text-white/80 sm:block lg:text-sm"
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

        /* Home map is a size container, so 1cqw = 1% of the map width (used by .map-tip) */
        .map-root { container-type: inline-size; }

        /* Hover cards: centred on their pin, but clamped so they never leave the map.
           Fallback (very old browsers): plain centring, same as before. */
        .map-tip { transform: translateX(-50%); }
        @supports (width: 1cqw) {
          .map-tip {
            /* pin centre, measured from the left edge of the map */
            --cx: calc(var(--px, 50) * 1cqw + var(--nx, 0) * 1px);
            /* centred, but not past the right edge, and never past the left edge */
            transform: translateX(max(calc(-1 * var(--cx)), min(-50%, calc(100cqw - var(--cx) - 100%))));
          }
        }
        @media (prefers-reduced-motion: reduce) { .map-tip { transition: none; } }
      `}</style>
    </div>
  );
}