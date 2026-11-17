"use client";

export default function BackToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition duration-300 hover:-translate-y-1 hover:border-[#E4001B] hover:bg-[#E4001B]"
    >
      <span className="transition-transform duration-300 group-hover:-translate-y-0.5">↑</span>
    </button>
  );
}