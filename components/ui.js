import Link from "next/link";
import SafeImage from "./SafeImage";

export const RED = "#E4001B";

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 ${className}`}>{children}</div>;
}

export function Section({ children, className = "" }) {
  return (
    <section className="border-t border-white/10">
      <Container className={`py-14 md:py-20 ${className}`}>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }) {
  return (
    <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.08em] text-[#E4001B]">
      {children}
    </p>
  );
}

export function Heading({ children, className = "" }) {
  return (
    <h2 className={`text-3xl font-semibold leading-tight tracking-tight md:text-[40px] ${className}`}>
      {children}
    </h2>
  );
}

export function Button({ href, children, variant = "primary", className = "" }) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition";
  const styles =
    variant === "primary"
      ? "bg-[#E4001B] text-white hover:bg-[#c40017]"
      : "border border-white/15 bg-transparent text-white hover:border-white/40";
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

export function CoreBadge() {
  return (
    <div className="mx-auto flex aspect-square w-full max-w-[340px] items-center justify-center rounded-full bg-[#E4001B] p-[12%]">
      <div className="flex h-full w-full items-center justify-center rounded-full border-[3px] border-white bg-[#050507]">
        <div className="flex h-[36%] w-[86%] items-center justify-center rounded-[30px] bg-[#1d1d21]">
          <span className="rounded-[26px] border border-white/10 bg-[#0d0d0f] px-6 py-7 text-xl font-semibold tracking-wide">
            CORE9
          </span>
        </div>
      </div>
    </div>
  );
}

export function PageHero({ eyebrow, lines, text, children, visual, large = false }) {
  const content = (
    <>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1
        className={`font-semibold leading-[1.1] tracking-tight ${
          large ? "text-4xl md:text-[56px]" : "text-4xl md:text-5xl"
        }`}
      >
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="mt-6 max-w-[460px] text-base leading-relaxed text-white/60">{text}</p>
      {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
    </>
  );

  // Custom visual (e.g. Core9 badge) keeps the two-column layout
  if (visual) {
    return (
      <section>
        <Container className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>{content}</div>
          <div>{visual}</div>
        </Container>
      </section>
    );
  }

  // Full-bleed image running to the right edge of the screen
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#3a0008] to-[#0b0b0d]" />
        <SafeImage
          src="/images/hero.png"
          alt="Arts by Core9 hero artwork"
          bright="brightness-125"
          className="lg:object-right"
        />
        {/* Lighter fade on the left so the artwork stays bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050507] via-[#050507]/10 to-transparent" />
        <div className="absolute inset-0 bg-[#050507]/50 lg:hidden" />
      </div>

      <Container
        className={`relative z-10 flex items-center py-12 ${
          large ? "min-h-[520px] md:min-h-[600px]" : "min-h-[380px] md:min-h-[440px]"
        }`}
      >
        <div className="max-w-[560px]">{content}</div>
      </Container>
    </section>
  );
}

// Card: full image visible (object-contain) in the top area, title strip underneath.
export function ImageCard({ title, sub, image, aspect = "aspect-[4/3]", titleClass = "text-sm", href }) {
  const inner = (
    <div
      className={`group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/30 ${aspect}`}
    >
      {/* Image area (leaves room for the title strip) */}
      <div className="absolute inset-x-0 top-0 bottom-[68px] bg-[#1a1a1e]">
        <SafeImage
          src={image}
          alt={title}
          fit="contain"
          className="p-2 transition duration-500 group-hover:scale-105"
        />
      </div>
      {/* Title strip */}
      <div className="absolute inset-x-0 bottom-0 flex h-[68px] flex-col justify-center border-t border-white/5 bg-[#131316] px-4">
        <h3 className={`font-semibold leading-snug ${titleClass}`}>{title}</h3>
        {sub && <p className="mt-0.5 text-[11px] text-white/55">{sub}</p>}
      </div>
    </div>
  );
  return href ? <Link href={href} className="block">{inner}</Link> : inner;
}

// Card with an image strip on top (About, Products)
export function MediaCard({ title, sub, image, imageClass = "h-28", href }) {
  const inner = (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131316] transition hover:border-white/25">
      <div className={`relative w-full bg-[#1e1e22] ${imageClass}`}>
        <SafeImage src={image} alt={title} />
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold">{title}</h3>
        <p className="mt-1 text-xs text-white/50">{sub}</p>
      </div>
    </div>
  );
  return href ? <Link href={href}>{inner}</Link> : inner;
}

export function Stat({ value, label }) {
  return (
    <div>
      <p className="text-5xl font-semibold text-[#E4001B] md:text-6xl">{value}</p>
      <p className="mt-2 text-sm text-white/55">{label}</p>
    </div>
  );
}