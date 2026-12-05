"use client";

import { useEffect, useRef, useState } from "react";

// TODO: replace the PayPal and Wise placeholder links with your real ones
const METHODS = [
  { name: "PayPal", href: "https://paypal.me/your-username", mark: "P" },
  { name: "Stripe", href: "https://buy.stripe.com/4gMcN5bvaapqaI2g3heIw01", mark: "stripe" },
  { name: "Wise", href: "https://wise.com/pay/business/pulsecoretechnologies", mark: "7" },
  { name: "Payoneer", href: "https://link.payoneer.com/Token?t=6918887D808B40FDB07E3DE4A210DA86&src=pl", mark: "P" },
];

const FONT = "Arial, Helvetica, sans-serif";

// Simplified brand badges (64x36), drawn inline so no image files are needed
const LOGOS = {
  PayPal: (
    <svg viewBox="0 0 64 36" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="36" fill="#ffffff" />
      <text x="25" y="28" fontSize="26" fontWeight="900" fontStyle="italic" fill="#009cde" fontFamily={FONT}>
        P
      </text>
      <text x="20" y="26" fontSize="26" fontWeight="900" fontStyle="italic" fill="#003087" fontFamily={FONT}>
        P
      </text>
    </svg>
  ),
  Stripe: (
    <svg viewBox="0 0 64 36" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="36" fill="#635bff" />
      <text
        x="8"
        y="23"
        fontSize="15"
        fontWeight="700"
        fontStyle="italic"
        fill="#ffffff"
        fontFamily={FONT}
        textLength="48"
        lengthAdjust="spacingAndGlyphs"
      >
        stripe
      </text>
    </svg>
  ),
  Wise: (
    <svg viewBox="0 0 64 36" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="36" fill="#9fe870" />
      <text
        x="14"
        y="25"
        fontSize="19"
        fontWeight="800"
        fill="#163300"
        fontFamily={FONT}
        textLength="36"
        lengthAdjust="spacingAndGlyphs"
      >
        wise
      </text>
    </svg>
  ),
  Payoneer: (
    <svg viewBox="0 0 64 36" className="h-full w-full" aria-hidden="true">
      <rect width="64" height="36" fill="#ffffff" />
      <text
        x="6"
        y="22"
        fontSize="11"
        fontWeight="700"
        fill="#ff4800"
        fontFamily={FONT}
        textLength="52"
        lengthAdjust="spacingAndGlyphs"
      >
        payoneer
      </text>
    </svg>
  ),
};

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 4h6v6" />
    <path d="M20 4l-9 9" />
    <path d="M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5" />
  </svg>
);

const WalletIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="6" width="20" height="14" rx="3" />
    <path d="M2 10h20" />
    <circle cx="17" cy="15" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

function PayLogo({ method }) {
  const logo = LOGOS[method.name];

  if (!logo) {
    return <span className="grid h-9 w-16 place-items-center text-xl font-black italic">{method.mark}</span>;
  }

  return <span className="block h-9 w-16 shrink-0 overflow-hidden rounded-lg">{logo}</span>;
}

export default function PayNowButton() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const closeTimer = useRef(null);
  const lastPointer = useRef("mouse");

  const openMenu = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeMenu = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 250);
  };

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(closeTimer.current);
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div
      ref={ref}
      // pointer-events-none: the empty wrapper area must NOT react to the mouse.
      // Only the button and the open dropdown (pointer-events-auto) do.
      className="pay-wrap pointer-events-none fixed bottom-6 right-6 z-50 flex flex-col items-end"
      style={{ "--pay": "#e10613" }} // Core9 red
      onPointerEnter={(e) => e.pointerType === "mouse" && openMenu()}
      onPointerLeave={(e) => e.pointerType === "mouse" && closeMenu()}
    >
      <style>{`
        @keyframes pay-glow {
          0%, 100% { box-shadow: 0 0 22px rgba(225,6,19,.55), 0 0 0 0 rgba(225,6,19,.4); }
          50% { box-shadow: 0 0 40px rgba(225,6,19,.9), 0 0 0 8px rgba(225,6,19,0); }
        }

        /* Phones: smaller Pay Now button, closer to the corner */
        @media (max-width: 640px) {
          div.pay-wrap { bottom: 1rem; right: 1rem; }
          button.pay-btn { padding: 0.55rem 1rem; font-size: 0.875rem; gap: 0.5rem; }
          button.pay-btn svg { width: 1rem; height: 1rem; }
        }
      `}</style>

      {/* dropdown */}
      <div
        className={`mb-3 w-64 origin-bottom-right rounded-2xl border border-white/10 bg-black/90 p-2 backdrop-blur-xl transition duration-300 ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-3 scale-90 opacity-0"
        }`}
        style={{ boxShadow: "0 0 30px rgba(225,6,19,0.3)" }}
        role="menu"
        aria-hidden={!open}
      >
        {METHODS.map((m, i) => (
          <a
            key={m.name}
            href={m.href}
            target="_blank"
            rel="noopener noreferrer"
            role="menuitem"
            tabIndex={open ? 0 : -1}
            style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
            className={`group mb-2 flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white transition duration-300 last:mb-0 hover:border-[var(--pay)] hover:bg-[var(--pay)]/10 ${
              open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
            }`}
          >
            <PayLogo method={m} />
            <span className="flex-1 font-semibold">{m.name}</span>
            <span className="text-white/60 transition group-hover:text-[var(--pay)]">
              <ExternalIcon />
            </span>
          </a>
        ))}
      </div>

      {/* diamond pointer */}
      <span
        className={`pointer-events-none mb-2 mr-10 h-3 w-3 rotate-45 bg-[var(--pay)] transition duration-300 ${
          open ? "scale-100 opacity-100" : "scale-0 opacity-0"
        }`}
      />

      {/* button */}
      <button
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={() => {
          // mouse: hover already opens it, so click keeps it open; touch/keyboard: toggle
          if (lastPointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
          lastPointer.current = "keyboard";
        }}
        aria-expanded={open}
        aria-haspopup="menu"
        className="pay-btn pointer-events-auto flex items-center gap-3 rounded-full bg-[var(--pay)] px-7 py-4 text-lg font-bold text-white transition hover:scale-105"
        style={{ animation: "pay-glow 2.4s ease-in-out infinite" }}
      >
        <WalletIcon />
        Pay Now
        <svg
          viewBox="0 0 24 24"
          className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}