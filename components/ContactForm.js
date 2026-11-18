"use client";
import { useState } from "react";
import { SERVICES, EMAIL } from "@/lib/data";

const field =
  "w-full rounded-xl border border-white/10 bg-[#131316] px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#E4001B]";

const EMPTY = { name: "", email: "", service: "", message: "" };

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

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [sent, setSent] = useState(null); // holds the mail details after submit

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
      <select value={form.service} onChange={set("service")} className={`${field} appearance-none`}>
        <option value="">What do you need help with?</option>
        {SERVICES.map((s) => (
          <option key={s.n} value={s.title} className="bg-[#131316]">
            {s.title}
          </option>
        ))}
      </select>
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