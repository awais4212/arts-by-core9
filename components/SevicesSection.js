import Link from "next/link";
import SafeImage from "./SafeImage";
import Reveal from "./Reveal";
import { Container, Eyebrow } from "./ui";

const S = "/images/services";

// Each card opens the matching tab on the Services page (/services?tab=<id>#explore).
// Tab ids: artworks, animations, comics, websites, uiux, twitch, video, social
const SERVICES = [
  { title: "Branding & Identity", text: "Build a strong and memorable brand presence.", image: `${S}/branding-identity.webp`, href: "/services?tab=artworks#explore" },
  { title: "UI/UX Design", text: "Design intuitive and user-centric digital experiences.", image: `${S}/ui-ux-design.webp`, href: "/services?tab=uiux#explore" },
  { title: "Product Design", text: "Bring your ideas to life with functional and aesthetic design.", image: `${S}/product-design.webp`, href: "/services?tab=websites#explore" },
  { title: "Illustration", text: "Create custom illustrations that tell your story.", image: `${S}/illustration.webp`, href: "/services?tab=artworks#explore" },
  { title: "Comic & Graphic Novels", text: "Visual storytelling that engages and inspires.", image: `${S}/comic-graphic-novels.webp`, href: "/services?tab=comics#explore" },
  { title: "Book Cover Design", text: "Eye-catching covers that make your book stand out.", image: `${S}/book-cover-design.webp`, href: "/services?tab=artworks#explore" },
  { title: "Digital Graphics", text: "High-quality graphics for web, social media, and campaigns.", image: `${S}/digital-graphics.webp`, href: "/services?tab=social#explore" },
  { title: "Motion Design", text: "Engaging motion graphics and animations that bring ideas to life.", image: `${S}/motion-design.webp`, href: "/services?tab=animations#explore" },
];

const CSS = `
.sv-card{
  position:relative;overflow:hidden;
  background:linear-gradient(180deg,#0e0e12 0%,#050507 100%);
  transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease;
}
/* thin red glow along the top edge */
.sv-card::before{
  content:"";position:absolute;top:0;left:12%;right:12%;height:1px;
  background:linear-gradient(90deg,transparent,#E4001B,transparent);
  box-shadow:0 0 14px 1px rgba(228,0,27,.7);
  opacity:.7;transition:opacity .35s ease;
}
.sv-card:hover{
  transform:translateY(-5px);border-color:rgba(228,0,27,.65);
  box-shadow:0 22px 46px -22px rgba(228,0,27,.65);
}
.sv-card:hover::before{opacity:1}
.sv-card:hover .sv-img{transform:scale(1.05)}
.sv-img{transition:transform .6s ease}
.sv-card:hover .sv-arrow{transform:translateX(5px)}
.sv-arrow{transition:transform .3s ease}
@media (prefers-reduced-motion:reduce){
  .sv-card,.sv-img,.sv-arrow{transition:none}
  .sv-card:hover,.sv-card:hover .sv-img,.sv-card:hover .sv-arrow{transform:none}
}
`;

export default function ServicesSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/10">
      <style>{CSS}</style>
      {/* soft red corner glows, like the reference */}
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E4001B]/15 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#E4001B]/10 blur-[120px]" />

      <Container className="relative py-14 md:py-20">
        <Reveal>
          <Eyebrow>WHAT WE DO</Eyebrow>
          <h2 className="max-w-[820px] text-4xl font-semibold leading-[1.08] tracking-tight md:text-[52px]">
            End-to-end creative solutions for{" "}
            <span className="relative inline-block text-[#E4001B]">
              modern brands
              <svg
                aria-hidden
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full"
              >
                <path d="M2 8 C 70 2, 170 2, 298 6" fill="none" stroke="#E4001B" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-6 max-w-[620px] text-base leading-relaxed text-white/65">
            From bold branding to captivating illustrations, we turn ideas into impactful designs
            that help brands stand out, engage audiences, and grow.
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 4) * 80} className="h-full">
                <Link
                  href={s.href}
                  className="sv-card group flex h-full flex-col rounded-2xl border border-white/10"
                >
                  {/* Image area */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(228,0,27,0.28),transparent_70%)]"
                    />
                    <div className="sv-img absolute inset-0">
                      <SafeImage src={s.image} alt={s.title} />
                    </div>
                    <div aria-hidden className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#07070a] to-transparent" />
                  </div>

                  {/* Text */}
                  <div className="flex flex-1 flex-col px-5 pb-5 pt-2">
                    <h3 className="text-lg font-semibold leading-snug">{s.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{s.text}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-[#E4001B]">
                      Learn more <span className="sv-arrow inline-block">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}