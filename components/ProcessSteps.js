"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    n: "01",
    title: "Listen",
    text: "We start with your idea, your audience and what you want people to feel.",
    output: "A clear brief and reference board",
  },
  {
    n: "02",
    title: "Concept",
    text: "Sketches and directions that explore different looks before we commit.",
    output: "Sketches and style directions to choose from",
  },
  {
    n: "03",
    title: "Create",
    text: "We build the final artwork with close attention to colour, character and detail.",
    output: "Polished artwork with your feedback applied",
  },
  {
    n: "04",
    title: "Deliver",
    text: "You get organised files for web, print and every platform you need.",
    output: "Final files for web, print and social",
  },
];

const AUTO_MS = 3500;

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const ref = useRef(null);

  // Start the auto-play only while the section is on screen
  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused || reduceMotion) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STEPS.length), AUTO_MS);
    return () => clearInterval(t);
  }, [inView, paused, reduceMotion]);

  const pick = (i) => {
    setActive(i);
    setPaused(true);
  };

  const fill = (active / (STEPS.length - 1)) * 100;

  return (
    <div
      ref={ref}
      className="mt-12"
      onMouseLeave={() => setPaused(false)}
    >
      {/* Progress line (desktop): runs from the first circle to the last */}
      <div className="relative hidden md:block">
        <div className="absolute left-[12.5%] right-[12.5%] top-6 h-[3px] -translate-y-1/2 rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#E4001B] to-[#ff4d63] shadow-[0_0_14px_rgba(228,0,27,0.8)] transition-[width] duration-700 ease-out"
            style={{ width: `${fill}%` }}
          />
        </div>

        <ol className="relative grid grid-cols-4">
          {STEPS.map((s, i) => {
            const done = i < active;
            const current = i === active;
            return (
              <li key={s.n} className="flex justify-center">
                <button
                  type="button"
                  onClick={() => pick(i)}
                  onMouseEnter={() => pick(i)}
                  aria-label={`Step ${s.n}: ${s.title}`}
                  aria-current={current ? "step" : undefined}
                  className={`relative grid h-12 w-12 place-items-center rounded-full border-2 text-sm font-semibold transition duration-300 ${
                    done || current
                      ? "border-[#E4001B] bg-[#E4001B] text-white"
                      : "border-white/20 bg-[#0b0b0d] text-white/60 hover:border-white/50"
                  } ${current ? "scale-110 shadow-[0_0_24px_rgba(228,0,27,0.8)]" : ""}`}
                >
                  {current && (
                    <span aria-hidden className="process-ring absolute inset-0 rounded-full border-2 border-[#E4001B]" />
                  )}
                  {done ? <Check /> : s.n}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Step cards */}
      <ol className="mt-6 grid gap-4 md:mt-8 md:grid-cols-4">
        {STEPS.map((s, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <li key={s.n}>
              <button
                type="button"
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                aria-current={current ? "step" : undefined}
                className={`group relative block h-full w-full rounded-2xl border p-6 text-left transition duration-300 ${
                  current
                    ? "-translate-y-1 border-[#E4001B]/70 bg-[#E4001B]/[0.07] shadow-[0_18px_40px_-20px_rgba(228,0,27,0.7)]"
                    : "border-white/10 bg-[#131316] hover:border-white/25"
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Number badge (mobile only: desktop uses the circles above) */}
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full text-xs font-semibold md:hidden ${
                      done || current ? "bg-[#E4001B] text-white" : "bg-white/10 text-white/60"
                    }`}
                  >
                    {done ? <Check /> : s.n}
                  </span>
                  <span className="hidden text-xs font-medium text-[#E4001B] md:inline">{s.n}</span>
                  <span className="text-[11px] uppercase tracking-[0.2em] text-white/40">
                    Step {i + 1} of {STEPS.length}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.text}</p>

                {/* Extra detail slides open on the active card */}
                <div
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                    current ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/80">
                      <span className="mr-2 font-semibold text-[#E4001B]">You get:</span>
                      {s.output}
                    </p>
                  </div>
                </div>

                {/* Auto-play timer bar on the active card */}
                <span aria-hidden className="absolute inset-x-6 bottom-0 h-[2px] overflow-hidden rounded-full bg-transparent">
                  {current && !paused && inView && !reduceMotion && (
                    <span
                      key={`${active}-timer`}
                      className="process-timer block h-full bg-[#E4001B]"
                      style={{ animationDuration: `${AUTO_MS}ms` }}
                    />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <style>{`
        .process-ring { animation: process-ring 1.8s ease-out infinite; }
        @keyframes process-ring {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .process-timer { animation-name: process-timer; animation-timing-function: linear; animation-fill-mode: forwards; width: 0; }
        @keyframes process-timer { from { width: 0; } to { width: 100%; } }
        @media (prefers-reduced-motion: reduce) { .process-ring { animation: none; } }
      `}</style>
    </div>
  );
}