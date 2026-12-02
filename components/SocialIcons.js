const icon = "h-[18px] w-[18px] fill-current";

export const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/artsbycore9/",
    svg: (
      <svg viewBox="0 0 24 24" className={icon}>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5-3.4a1.1 1.1 0 1 1-1.1 1.1A1.1 1.1 0 0 1 17 6.1Z" />
      </svg>
    ),
  },
  {
    label: "Behance",
    href: "https://www.behance.net/artsbycore9/",
    svg: <span className="text-[13px] font-bold">Bē</span>,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/core9digital/home/",
    svg: (
      <svg viewBox="0 0 24 24" className={icon}>
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.05 3.78-2.05 4.04 0 4.86 2.66 4.86 6.12V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67s-1.88 1.27-1.88 2.59V21h-4V9.75Z" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/artsbycore9",
    svg: (
      <svg viewBox="0 0 24 24" className={icon}>
        <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" className={icon}>
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.77-1.77C18.25 5 12 5 12 5s-6.25 0-7.83.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.77 1.77C5.75 19 12 19 12 19s6.25 0 7.83-.43a2.5 2.5 0 0 0 1.77-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
      </svg>
    ),
  },
];

// only: optional list of labels to show, e.g. ["Instagram", "Behance"]
export default function SocialIcons({ className = "", only }) {
  const items = only ? SOCIALS.filter((s) => only.includes(s.label)) : SOCIALS;
  return (
    <div className={`flex gap-4 ${className}`}>
      {items.map((s) => {
        const external = s.href.startsWith("http");
        return (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition duration-300 hover:-translate-y-1 hover:border-[#E4001B] hover:bg-[#E4001B]/10 hover:text-[#E4001B] hover:shadow-[0_10px_25px_-10px_#E4001B]"
          >
            {s.svg}
          </a>
        );
      })}
    </div>
  );
}