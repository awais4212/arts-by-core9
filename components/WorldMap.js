import Link from "next/link";
import { MAP_W, MAP_H, project, BASE_DOTS, US_DOTS, ME_DOTS, EU_DOTS } from "@/lib/world-dots";
import { LOCATIONS } from "@/lib/locations";
import { GEO } from "@/lib/location-geo";

// Callouts for the footprint variant: label sits at `top` (%), line runs down to the region
const CALLOUTS = [
  { label: "United States", lon: -98, lat: 39, top: 2 },
  { label: "Europe · UK & Norway", lon: 5, lat: 56, top: 0 },
  { label: "Middle East", lon: 49, lat: 25, top: 14 },
];

const at = (lon, lat) => {
  const [x, y] = project(lon, lat);
  return { x: (x / MAP_W) * 100, y: (y / MAP_H) * 100 };
};

function Pin({ loc }) {
  const g = GEO[loc.slug];
  const { x, y } = at(g.lon, g.lat);
  return (
    <Link
      href={`/locations/${loc.slug}`}
      aria-label={`${loc.name} location`}
      className="group absolute z-10 outline-none hover:z-30 focus-visible:z-30"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(calc(-50% + ${g.nx || 0}px), calc(-100% + ${g.ny || 0}px))`,
      }}
    >
      <span className="map-ping absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E4001B]/60" />
      <svg
        viewBox="0 0 20 28"
        aria-hidden="true"
        className="relative h-[23px] w-4 origin-bottom drop-shadow-[0_2px_6px_rgba(228,0,27,0.6)] transition-transform duration-200 group-hover:scale-125 group-focus-visible:scale-125 lg:h-[31px] lg:w-[22px]"
      >
        <path d="M10 0C4.5 0 0 4.4 0 9.9 0 17 10 28 10 28s10-11 10-18.1C20 4.4 15.5 0 10 0z" fill="#E4001B" />
        <circle cx="10" cy="10" r="3.6" fill="#fff" />
      </svg>
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#101012] px-3 py-2 text-left opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="block text-xs font-semibold text-white">{loc.name}</span>
        <span className="block text-[10px] text-white/55">{loc.area}</span>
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
        strokeWidth="4.8"
      >
        <path d={BASE_DOTS} stroke="rgba(255,255,255,0.16)" />
        <g stroke="#E4001B" opacity={home ? 0.55 : 1}>
          <path d={US_DOTS} />
          <path d={ME_DOTS} />
          <path d={EU_DOTS} />
        </g>
      </svg>

      {home &&
        LOCATIONS.filter((l) => GEO[l.slug]).map((l) => <Pin key={l.slug} loc={l} />)}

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