import Reveal from "./Reveal";
import { Container, Eyebrow, Heading } from "../components/ui";
import { LOGOS } from "../lib/partner-icons";

// Edit this list to add, remove or rename partners.
// `icon` = key in lib/partner-icons.js, or omit it to show the text wordmark.
const PARTNERS = [
  { name: "Google", sub: "Business Profile", role: "Services Partner", icon: "google", tone: "blue" },
  { name: "shopify", role: "Design Agency", icon: "shopify", tone: "green" },
  { name: "Adobe", role: "Creative Partner", icon: "adobe", tone: "red" },
  { name: "Canva", role: "Design Partner", icon: "canva", tone: "teal" },
  { name: "Figma", role: "Design Partner", icon: "figma", tone: "orange" },
  { name: "Meta", role: "Marketing Partner", icon: "meta", tone: "blue" },
  { name: "WordPress", role: "Development Partner", icon: "wordpress", tone: "sky" },
  { name: "Webflow", role: "Design Partner", icon: "webflow", tone: "indigo" },
  { name: "Wix", role: "Design Partner", icon: "wix", tone: "violet" },
  { name: "Behance", role: "Creative Network", icon: "behance", tone: "blue" },
];

// Literal class strings so Tailwind keeps them
const TONES = {
  blue: "bg-sky-500/15 text-sky-300 ring-sky-400/25",
  green: "bg-emerald-500/15 text-emerald-300 ring-emerald-400/25",
  red: "bg-red-500/15 text-red-300 ring-red-400/25",
  teal: "bg-teal-500/15 text-teal-300 ring-teal-400/25",
  orange: "bg-orange-500/15 text-orange-300 ring-orange-400/25",
  sky: "bg-cyan-500/15 text-cyan-300 ring-cyan-400/25",
  indigo: "bg-indigo-500/15 text-indigo-300 ring-indigo-400/25",
  violet: "bg-violet-500/15 text-violet-300 ring-violet-400/25",
};

const CSS = `
.pp-card{transition:transform .35s ease,border-color .35s ease,box-shadow .35s ease}
.pp-card:hover{transform:translateY(-5px);border-color:rgba(228,0,27,.7);
  box-shadow:0 18px 40px -18px rgba(228,0,27,.6)}
.pp-card:hover .pp-logo{transform:scale(1.08)}
.pp-logo{transition:transform .35s ease}
@media (prefers-reduced-motion:reduce){
  .pp-card,.pp-logo{transition:none}
  .pp-card:hover,.pp-card:hover .pp-logo{transform:none}}
`;

function Logo({ p }) {
  const svg = LOGOS[p.icon];
  if (!svg) return <span className="text-lg font-semibold">{p.name}</span>;
  // Fixed box + "meet" scaling keeps wide logos (Adobe, Meta, Webflow) and square ones the same visual size
  return (
    <div
      role="img"
      aria-label={`${p.name} logo`}
      className="pp-logo h-12 w-24 [&>svg]:h-full [&>svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export default function PartnersPlatforms() {
  return (
    <section className="relative overflow-hidden border-t border-white/10">
      <style>{CSS}</style>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-64 w-[70%] -translate-x-1/2 rounded-full bg-[#E4001B]/10 blur-[120px]"
      />
      <Container className="py-14 md:py-20">
        <Reveal>
          <div className="mx-auto max-w-[720px] text-center">
            <Eyebrow>PARTNERS &amp; PLATFORMS</Eyebrow>
            <Heading>Our Partners &amp; Platforms</Heading>
            <p className="mx-auto mt-4 max-w-[600px] text-sm leading-relaxed text-white/60">
              Trusted platforms and industry leaders we work with to deliver creative, digital,
              and business growth solutions.
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {PARTNERS.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 5) * 70}>
                <div className="pp-card flex h-full flex-col items-center rounded-2xl border border-white/10 bg-[#0d0d10]/80 px-4 py-6 text-center backdrop-blur">
                  <div className="flex h-16 items-center justify-center">
                    <Logo p={p} />
                  </div>
                  <p className="mt-3 text-[15px] font-semibold">
                    {p.sub ? `${p.name} ${p.sub}` : p.name}
                  </p>
                  <span
                    className={`mt-3 rounded-full px-3 py-1 text-[11px] font-medium ring-1 ring-inset ${TONES[p.tone]}`}
                  >
                    {p.role}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}