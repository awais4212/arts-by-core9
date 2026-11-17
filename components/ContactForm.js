"use client";
import { useState } from "react";
import { SERVICES, EMAIL } from "@/lib/data";

const field =
  "w-full rounded-xl border border-white/10 bg-[#131316] px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition focus:border-[#E4001B]";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend yet: opens the visitor's email app with the enquiry filled in.
  const submit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New enquiry${form.service ? ` — ${form.service}` : ""}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\n\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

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
        placeholder="Tell us about your project"
        value={form.message}
        onChange={set("message")}
        className={field}
      />
      <button
        type="submit"
        className="rounded-full bg-[#E4001B] px-7 py-3 text-sm font-semibold transition hover:bg-[#c40017]"
      >
        Send enquiry →
      </button>
    </form>
  );
}