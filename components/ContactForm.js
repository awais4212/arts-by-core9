"use client";
import { useEffect, useRef, useState } from "react";
import { EMAIL } from "@/lib/data";

const field =
  "w-full rounded-xl border border-white/10 bg-[#131316] px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#E4001B]";

const EMPTY = { name: "", email: "", service: "", message: "" };

// Same groups as the Services page tabs and the package picker
const SERVICE_GROUPS = [
  { label: "Illustrations", items: ["Realistic", "Semi-Realistic", "Chibi", "Anime", "Furry"] },
  { label: "Animations", items: ["2D", "3D", "Logo", "Motion Graphics"] },
  { label: "Comics & Manga", items: ["Comics", "Manga"] },
  { label: "Twitch Stuff", items: ["Overlays", "Panels", "Static Emotes", "Animated Emotes", "Screens", "Animated Alerts", "Banners", "Frames"] },
  { label: "Video Editing", items: ["Highlights", "Reels / Shorts", "Captions", "Thumbnails"] },
  { label: "UI/UX", items: ["Website UI Design", "Mobile UI Design", "Wireframes & Prototypes", "Landing Page"] },
];

// Builds the subject + body from what the visitor typed
function buildMail(form) {
  const subject = `New enquiry${form.service ? ` — ${form.service}` : ""}`;
  const body = [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Service: ${form.service || "Not specified"}`,
    "",
    form.message,
  ].join("\n");
  return { subject, body };
}

const gmailUrl = ({ subject, body }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

const mailtoUrl = ({ subject, body }) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Custom dropdown: dark panel, grouped pill options, red accents
function ServicePicker({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pick = (v) => {
    onChange(v);
    setOpen(false);
  };

  return (
    <div ref={boxRef} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`${field} flex items-center justify-between gap-3 text-left ${
          open ? "border-[#E4001B]" : ""
        }`}
      >
        <span className={value ? "text-white" : "text-white/40"}>
          {value || "What do you need help with?"}
        </span>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className={`h-4 w-4 shrink-0 text-[#E4001B] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          className="cf-pop absolute left-0 right-0 z-30 mt-2 max-h-[22rem] overflow-y-auto rounded-2xl border border-white/10 bg-[#0e0e12] p-4 shadow-[0_24px_60px_-20px_rgba(228,0,27,0.45)]"
        >
          {/* red glow line on top */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#E4001B] to-transparent"
          />

          <button
            type="button"
            role="option"
            aria-selected={!value}
            onClick={() => pick("")}
            className="mb-3 w-full rounded-lg px-3 py-2 text-left text-xs text-white/50 transition hover:bg-white/5 hover:text-white"
          >
            Not sure yet
          </button>

          <div className="space-y-5">
            {SERVICE_GROUPS.map((g) => (
              <div key={g.label}>
                <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  <span className="h-1.5 w-1.5 bg-[#E4001B]" />
                  {g.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => {
                    const v = `${g.label} - ${item}`;
                    const on = value === v;
                    return (
                      <button
                        key={v}
                        type="button"
                        role="option"
                        aria-selected={on}
                        onClick={() => pick(v)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          on
                            ? "border-[#E4001B] bg-[#E4001B] text-white shadow-[0_8px_20px_-10px_rgba(228,0,27,0.9)]"
                            : "border-white/12 bg-white/[0.03] text-white/80 hover:border-[#E4001B]/70 hover:bg-[#E4001B]/10 hover:text-white"
                        }`}
                      >
                        {on && <span aria-hidden>✓</span>}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .cf-pop { animation: cf-pop .22s ease; transform-origin: top; scrollbar-width: thin; scrollbar-color: #E4001B #141414; }
        @keyframes cf-pop { from { opacity: 0; transform: translateY(-6px) scale(.98); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .cf-pop { animation: none; } }
      `}</style>
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(null); // holds the mail details after submit

  // Coming from "Get a quote" on the Services page: /contact?services=A, B, C
  useEffect(() => {
    const picked = new URLSearchParams(window.location.search).get("services");
    if (picked) {
      setForm((f) => (f.message ? f : { ...f, message: `Services I'm interested in: ${picked}\n\n` }));
    }
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const openGmail = (mail) => {
    const w = window.open(gmailUrl(mail), "_blank");
    if (w) {
      w.opener = null;
    } else {
      // Pop-up blocked: open Gmail in this tab instead
      window.location.href = gmailUrl(mail);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const mail = buildMail(form);
    openGmail(mail);
    setSent(mail);
    setForm(EMPTY);
  };

  // After submit: confirmation + backup options
  if (sent) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#131316] p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E4001B] text-xl">✓</div>
        <h3 className="mt-5 text-2xl font-semibold">Gmail is open</h3>
        <p className="mt-2 max-w-[440px] text-sm leading-relaxed text-white/60">
          Your message is filled in and ready. Press <b className="text-white">Send</b> in the Gmail tab to
          finish. Nothing reaches us until you do.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            onClick={() => openGmail(sent)}
            className="btn-shine rounded-full bg-[#E4001B] px-6 py-2.5 text-sm font-semibold transition hover:bg-[#c40017]"
          >
            Open Gmail again
          </button>
          <a
            href={mailtoUrl(sent)}
            className="rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold transition hover:border-[#E4001B]"
          >
            Use my mail app instead
          </a>
          <button
            onClick={() => setSent(null)}
            className="px-2 py-2.5 text-sm text-white/60 transition hover:text-white"
          >
            Write another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <input required placeholder="Your name" value={form.name} onChange={set("name")} className={field} />
      <input required type="email" placeholder="Email address" value={form.email} onChange={set("email")} className={field} />
      <ServicePicker value={form.service} onChange={(v) => setForm((f) => ({ ...f, service: v }))} />
      <textarea
        required
        rows={5}
        maxLength={1500}
        placeholder="Tell us about your project"
        value={form.message}
        onChange={set("message")}
        className={field}
      />
      <button
        type="submit"
        className="btn-shine rounded-full bg-[#E4001B] px-7 py-3 text-sm font-semibold transition hover:bg-[#c40017]"
      >
        Send enquiry →
      </button>
    </form>
  );
}