// components/CrossedTapes.jsx
// Two tilted, crossing ticker tapes that scroll in opposite directions.
// Pure CSS animation, so it works in a Server Component (no "use client" needed).

const MESSAGE = "10% OFF ON ALL SERVICES";
const SUB = "LET'S TALK";

function Tape({ items, className, reverse = false }) {
  // Repeat content, then duplicate the whole row so translateX(-50%) loops seamlessly.
  const row = Array.from({ length: 6 }).flatMap((_, i) =>
    items.map((t, j) => (
      <span key={`${i}-${j}`} className="flex items-center gap-8 px-4">
        <span>{t}</span>
        <span aria-hidden="true">✦</span>
      </span>
    ))
  );

  return (
    <div
      className={`absolute left-[-10%] w-[120%] overflow-hidden whitespace-nowrap py-3 sm:py-4 ${className}`}
    >
      <div
        className={`tape-track flex w-max text-2xl font-extrabold uppercase tracking-wide sm:text-4xl ${
          reverse ? "tape-reverse" : ""
        }`}
      >
        <div className="flex">{row}</div>
        <div className="flex" aria-hidden="true">
          {row}
        </div>
      </div>
    </div>
  );
}

export default function CrossedTapes() {
  return (
    <section
      aria-label="Promotion: 10% off all services"
      className="relative h-[170px] overflow-hidden border-b border-white/10 bg-[#0a0a0a] sm:h-[240px]"
    >
      <style>{`
        @keyframes tape-left  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes tape-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        .tape-track          { animation: tape-left 30s linear infinite; }
        .tape-track.tape-reverse { animation-name: tape-right; }
        @media (prefers-reduced-motion: reduce) { .tape-track { animation: none; } }
      `}</style>

      {/* Tape 1: red, tilts down to the right, scrolls left */}
      <div className="absolute inset-0 flex items-center">
        <Tape
          items={[MESSAGE, SUB]}
          className="top-[22%] rotate-[3deg] bg-[#E4001B] text-white shadow-[0_10px_40px_rgba(228,0,27,0.35)]"
        />
        {/* Tape 2: white, tilts the other way, scrolls right */}
        <Tape
          items={[MESSAGE, SUB]}
          reverse
          className="top-[22%] rotate-[-3deg] bg-white text-black shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
        />
      </div>
    </section>
  );
}