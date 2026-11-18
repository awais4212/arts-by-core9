"use client";
import { useState } from "react";
import SafeImage from "./SafeImage";
import { Button } from "./ui";
import { SERVICE_LIST } from "@/lib/service-list";

export default function ServiceRows() {
  const [open, setOpen] = useState(null);

  return (
    <ul className="border-b border-white/15">
      {SERVICE_LIST.map((s, i) => {
        const isOpen = open === s.id;
        const single = s.images.length === 1;

        return (
          <li key={s.id} className="border-t border-white/15">
            <button
              onClick={() => setOpen(isOpen ? null : s.id)}
              aria-expanded={isOpen}
              aria-controls={`service-${s.id}`}
              className="group relative isolate flex w-full items-center gap-5 py-7 text-left md:gap-8 md:py-9"
            >
              {/* Soft highlight on hover */}
              <span
                aria-hidden
                className="absolute inset-y-0 -inset-x-4 -z-10 rounded-2xl bg-white/[0.03] opacity-0 transition duration-300 group-hover:opacity-100 md:-inset-x-6"
              />

              <span className="w-8 shrink-0 text-xs font-medium text-[#E4001B]">
                {String(i + 1).padStart(2, "0")}
              </span>

              <span
                className={`text-3xl font-semibold uppercase tracking-tight transition-all duration-300 md:text-5xl ${
                  isOpen ? "text-[#E4001B]" : "text-white group-hover:translate-x-2"
                }`}
              >
                {s.title}
              </span>

              <span className="ml-auto hidden max-w-[260px] text-sm text-white/45 lg:block">{s.tagline}</span>

              {/* Thumbnail that slides in on hover (desktop) */}
              <span
                aria-hidden
                className={`relative hidden h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#1a1a1e] transition duration-300 md:block ${
                  isOpen
                    ? "opacity-0"
                    : "translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                <SafeImage src={s.thumb} alt="" />
              </span>

              <span
                aria-hidden
                className={`ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-lg transition duration-300 lg:ml-0 ${
                  isOpen
                    ? "rotate-45 border-[#E4001B] bg-[#E4001B]"
                    : "border-white/20 group-hover:border-[#E4001B]"
                }`}
              >
                +
              </span>
            </button>

            {/* Expanding panel */}
            <div
              id={`service-${s.id}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-10 pb-12 pt-2 md:grid-cols-[1fr_1.3fr] md:pl-16">
                  <div>
                    <p className="max-w-[460px] text-sm leading-relaxed text-white/60">{s.desc}</p>
                    <ul className="mt-6 space-y-2.5">
                      {s.includes.map((line) => (
                        <li key={line} className="flex items-center gap-3 text-sm text-white/80">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E4001B]" />
                          {line}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Button href={s.href}>{s.cta} →</Button>
                      <Button href="/contact" variant="outline">
                        Get a quote
                      </Button>
                    </div>
                  </div>

                  {/* One large image, or a small grid when a service has 2-3 images */}
                  <div className={`grid gap-3 ${single ? "grid-cols-1" : "grid-cols-2"}`}>
                    {s.images.map((src, n) => (
                      <div
                        key={`${s.id}-${n}`}
                        className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#131316] ${
                          single ? "aspect-[16/10]" : "aspect-[4/3]"
                        }`}
                      >
                        <SafeImage src={src} alt={`${s.title} sample ${n + 1}`} fit="contain" className="p-2" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}