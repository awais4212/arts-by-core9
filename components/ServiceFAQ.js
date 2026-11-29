"use client";

import { useState } from "react";

// Edit the questions and answers here.
const FAQS = [
  {
    q: "How do I get started?",
    a: "Send us a message through the contact form or build a package above. Tell us what you need and we reply with the next steps and a quote.",
  },
  {
    q: "Can I order a single piece, or only full packages?",
    a: "Both. You can order one logo, one banner or one book cover, or a full set such as a complete stream package.",
  },
  {
    q: "Do you offer revisions?",
    a: "Yes. We share drafts for your review and refine them with your feedback. The number of revisions is agreed in your quote.",
  },
  {
    q: "What files will I receive?",
    a: "Organised final files ready for web, print and social media, in the formats your project needs.",
  },
  {
    q: "Do you work with clients outside the United States?",
    a: "Yes. We work online with clients around the world, including the UK, Europe, Australia and New Zealand, across every time zone.",
  },
  {
    q: "How do I pay?",
    a: "Use the Pay Now button to pay with PayPal, Stripe, Wise or Payoneer.",
  },
];

export default function ServiceFAQ() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="mx-auto mt-10 max-w-3xl space-y-3">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <li
            key={f.q}
            className={`rounded-2xl border transition ${
              isOpen ? "border-[#E4001B]/60 bg-[#E4001B]/[0.05]" : "border-white/10 bg-[#131316]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-[15px] font-semibold">{f.q}</span>
              <span
                aria-hidden
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-lg transition duration-300 ${
                  isOpen ? "rotate-45 border-[#E4001B] bg-[#E4001B]" : "border-white/20"
                }`}
              >
                +
              </span>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-6 pb-5 text-sm leading-relaxed text-white/65">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}