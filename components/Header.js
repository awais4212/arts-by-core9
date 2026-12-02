"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV } from "@/lib/data";
import { LOCATIONS } from "@/lib/locations";
import SocialIcons from "./SocialIcons";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [locOpen, setLocOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef(null);

  // Scroll state + progress line
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href === "/services") return pathname.startsWith("/services") || pathname.startsWith("/products");
    return pathname.startsWith(href);
  };
  const locActive = pathname.startsWith("/locations");

  const closeAll = () => {
    setOpen(false);
    setLocOpen(false);
  };

  const dot =
    "absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#E4001B] shadow-[0_0_10px_2px_#E4001B]";
  const hoverPill =
    "absolute inset-0 scale-90 rounded-full bg-white/[0.07] opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100";

  return (
    <>
      {/* Scroll progress line */}
      <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70] h-[2px] w-full">
        <div
          ref={bar}
          className="h-full origin-left bg-gradient-to-r from-[#E4001B] via-[#ff4d63] to-[#E4001B] shadow-[0_0_12px_#E4001B]"
          style={{ transform: "scaleX(0)" }}
        />
      </div>

      <header
        className={`sticky top-0 z-50 transition-[padding] duration-500 ease-out ${
          scrolled ? "px-3 pt-3" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between px-4 transition-all duration-500 ease-out md:px-6 ${
            scrolled
              ? "h-[64px] max-w-[1120px] rounded-full border border-white/10 bg-[#0a0a0c]/70 shadow-[0_10px_40px_-15px_rgba(228,0,27,0.45)] backdrop-blur-xl"
              : `h-[88px] max-w-[1200px] rounded-none border-b bg-transparent ${
                  pathname === "/" ? "border-transparent" : "border-white/10"
                }`
          }`}
        >
          {/* Logo */}
          <Link href="/" aria-label="Arts by Core9 home" onClick={closeAll}>
            <Image
              src="/new_logo.webp"
              alt="Arts by Core9"
              width={170}
              height={54}
              priority
              className={`w-auto transition-all duration-500 hover:scale-105 ${
                scrolled ? "h-9" : "h-11"
              }`}
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = isActive(item.href);
              return (
                <Link key={item.href} href={item.href} className="group relative px-4 py-2 text-[13px]">
                  <span className={hoverPill} />
                  <span
                    className={`relative transition-colors ${
                      active ? "text-white" : "text-white/65 group-hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>
                  {active && <span className={dot} />}
                </Link>
              );
            })}

            {/* Locations dropdown */}
            <div className="group relative">
              <Link href="/locations" className="group relative flex items-center gap-1.5 px-4 py-2 text-[13px]">
                <span className={hoverPill} />
                <span
                  className={`relative flex items-center gap-1.5 transition-colors ${
                    locActive ? "text-white" : "text-white/65 group-hover:text-white"
                  }`}
                >
                  Locations
                  <span className="text-[8px] transition-transform duration-300 group-hover:rotate-180">▼</span>
                </span>
                {locActive && <span className={dot} />}
              </Link>

              <div className="invisible absolute left-1/2 top-full z-50 w-[360px] -translate-x-1/2 translate-y-2 pt-4 opacity-0 transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="rounded-2xl border border-white/10 bg-[#0b0b0d]/95 p-3 shadow-2xl backdrop-blur-xl">
                  <Link
                    href="/locations"
                    className="mb-1 block rounded-lg px-3 py-2 text-[13px] font-semibold text-[#E4001B] transition hover:bg-white/5"
                  >
                    All locations →
                  </Link>
                  <div className="grid grid-cols-2 gap-1">
                    {LOCATIONS.map((l) => (
                      <Link
                        key={l.slug}
                        href={`/locations/${l.slug}`}
                        className="group/item flex items-center gap-2 rounded-lg px-3 py-2 text-[13px] text-white/70 transition hover:bg-white/5 hover:text-white"
                      >
                        <span className="h-1 w-1 scale-0 rounded-full bg-[#E4001B] transition group-hover/item:scale-100" />
                        {l.name}
                        {l.hq && <span className="text-[9px] uppercase tracking-wider text-[#E4001B]">Studio</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="btn-shine group hidden items-center gap-2 rounded-full bg-[#E4001B] px-6 py-2.5 text-[13px] font-semibold text-white transition duration-300 hover:shadow-[0_10px_30px_-8px_#E4001B] sm:inline-flex"
            >
              Let&apos;s Talk
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>

            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition hover:border-[#E4001B] lg:hidden"
            >
              <span className={`absolute h-[2px] w-4 rounded bg-white transition duration-300 ${open ? "rotate-45" : "-translate-y-[5px]"}`} />
              <span className={`absolute h-[2px] w-4 rounded bg-white transition duration-300 ${open ? "opacity-0" : ""}`} />
              <span className={`absolute h-[2px] w-4 rounded bg-white transition duration-300 ${open ? "-rotate-45" : "translate-y-[5px]"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu (kept outside the header so it can cover the whole screen) */}
      <div
        className={`fixed inset-0 z-40 overflow-y-auto bg-[#050507]/95 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div aria-hidden className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[#E4001B]/25 blur-[110px]" />

        {open && (
          <div className="relative mx-auto flex min-h-full max-w-[1200px] flex-col px-6 pb-10 pt-28">
            <nav className="flex flex-col">
              {NAV.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeAll}
                  className="menu-in group flex items-baseline gap-4 border-b border-white/10 py-4"
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <span className="text-xs text-[#E4001B]">0{i + 1}</span>
                  <span
                    className={`text-3xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 ${
                      isActive(item.href) ? "text-white" : "text-white/70"
                    }`}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}

              <button
                onClick={() => setLocOpen(!locOpen)}
                className="menu-in flex items-baseline justify-between border-b border-white/10 py-4 text-left"
                style={{ animationDelay: `${NAV.length * 60}ms` }}
              >
                <span className="flex items-baseline gap-4">
                  <span className="text-xs text-[#E4001B]">0{NAV.length + 1}</span>
                  <span className={`text-3xl font-semibold tracking-tight ${locActive ? "text-white" : "text-white/70"}`}>
                    Locations
                  </span>
                </span>
                <span className="text-2xl text-[#E4001B]">{locOpen ? "−" : "+"}</span>
              </button>

              {locOpen && (
                <div className="menu-in flex flex-wrap gap-2 py-5">
                  <Link
                    href="/locations"
                    onClick={closeAll}
                    className="rounded-full border border-[#E4001B] px-4 py-2 text-sm font-semibold text-[#E4001B]"
                  >
                    All locations →
                  </Link>
                  {LOCATIONS.map((l) => (
                    <Link
                      key={l.slug}
                      href={`/locations/${l.slug}`}
                      onClick={closeAll}
                      className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-[#E4001B] hover:text-white"
                    >
                      {l.name}
                    </Link>
                  ))}
                </div>
              )}
            </nav>

            <div
              className="menu-in mt-10 flex flex-col gap-6"
              style={{ animationDelay: `${(NAV.length + 1) * 60}ms` }}
            >
              <Link
                href="/contact"
                onClick={closeAll}
                className="btn-shine rounded-full bg-[#E4001B] px-6 py-4 text-center text-sm font-semibold"
              >
                Let&apos;s Talk →
              </Link>
              <SocialIcons only={["Instagram", "Behance"]} />
            </div>
          </div>
        )}
      </div>
    </>
  );
}